# Rayasana — Phase 1 Core Architecture Foundation

## Overview

Phase 1 establishes the database schema, Row Level Security (RLS) model, Supabase client utilities, and server-safe pricing/discount engine for Rayasana (`rayasana.cinorium.com`) **without** altering existing calculator engines, public pages, navigation, pricing, or pre-launch indexing protection.

## Database Structure (`supabase/migrations/`)

Ordered SQL migrations:

| File | Responsibility |
|---|---|
| `0001_identity_and_orgs.sql` | `platform_settings`, `profiles` (1:1 with `auth.users`, auto-provision trigger), `organizations`, `organization_members` |
| `0002_product_registry.sql` | `product_categories` (hierarchical for Trade subcategories), `products` (`calculator`, `software`, `web_app`, `integration`, `service`), `product_prices` (integer cents), `product_relations` |
| `0003_discounts_and_coupons.sql` | `bundle_discount_tiers`, `discount_rules` (`customer`, `returning_customer`, `product`, `order`), `coupons` |
| `0004_orders_and_manual_payments.sql` | `payment_methods`, `orders`, `order_items`, `order_discounts`, `payments`, `coupon_redemptions` |
| `0005_entitlements_licenses_subscriptions.sql` | `subscriptions`, `licenses`, `authorized_domains`, `service_records` (hosting/maintenance tracked separately), `entitlements`, `renewal_history` |
| `0006_inquiries_notifications_audit.sql` | `inquiries` (with optional WhatsApp & admin-managed Google Meet link), `notification_schedules`, `notification_logs` (deduplicated via `dedupe_key`), `admin_activity_log`, `customer_activity_log` |
| `0007_rls_policies.sql` | RLS enabled on all 28 tables with least-privilege policies + `is_admin()`, `is_org_member()`, `has_org_role()` helpers |

### Seed Data (`supabase/seed.sql`)

Seeds **exact current prices** (in integer cents) and rules:
- Categories: `finance`, `property`, `legal`, `home-services` (+ subcategories `hvac`, `electrical`, `plumbing`)
- Flagship products:
  - US Mortgage Calculator: `$1,000` (`100000`) one-time
  - Property Investment Calculator: `$1,150` (`115000`) one-time
  - Legal Fee Calculator: `$950` (`95000`) one-time
- Service tiers: Standard Setup (`$499–$799`), Professional Customization (`$900–$1,500`), Advanced Custom Implementation (`$1,800–$3,500+`), Ongoing Maintenance (`$49–$149/month`)
- Bundle tiers: `2` products = `5%`, `3+` products = `10%`
- Default `platform_settings` row for `discount_stacking_policy` (configurable, not hardcoded)

## Environment Variables (`.env.example`)

- `SITE_LAUNCH_MODE=prelaunch` — fail-closed pre-launch crawler protection (keep as `prelaunch` until launch approval).
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — public anon key (subject to RLS).
- `SUPABASE_SERVICE_ROLE_KEY` — **server-only** secret key; never prefix with `NEXT_PUBLIC_`.

## Supabase Setup & Running Migrations

1. Create a Supabase project (when ready).
2. Copy `.env.example` to `.env.local` (ignored by Git) and fill in Supabase keys.
3. Run migrations in order (`0001` → `0007`) via the Supabase CLI (`supabase db push`) or SQL Editor.
4. Run `supabase/seed.sql` to populate initial categories, products, prices, bundle tiers, and reminder schedules.
5. Promote your initial admin account explicitly via SQL:
   ```sql
   update public.profiles set platform_role = 'admin' where email = 'you@example.com';
   ```

## Security & RLS Model

- **Public visitors**: Read-only access ONLY to active/published catalog tables (`product_categories`, `products`, `product_prices`, `product_relations`, `bundle_discount_tiers`).
- **Authenticated customers**: Read-only access to their own orders, items, discounts, payments, subscriptions, licenses, authorized domains, service records, entitlements, inquiries, and activity. Profile updates cannot self-escalate `platform_role`.
- **Organization members**: Scoped strictly by `organization_members` membership (`owner`/`admin` manage org profile and members).
- **Admins**: Verified server-side via `public.is_admin()` and `createAdminClient()` (guarded by `import "server-only"`).
- **Private tables**: `platform_settings`, `discount_rules`, `coupons`, `coupon_redemptions`, `renewal_history`, `notification_schedules`, `notification_logs`, and `admin_activity_log` are never publicly readable.

## Pricing & Discount Engine (`src/lib/pricing/calculate-quote.ts`)

Pure TypeScript module operating on **integer cents** with zero React/browser dependencies:
- Evaluates cross-category bundle tiers, customer/returning-customer/product/order rules, and date/scope-validated coupons.
- Supports configurable stacking policies: `stack_with_cap` (with `maxTotalDiscountPercent`) or `best_discount_only`.
- Designed to be invoked exclusively on the server during future checkout/order creation so browser-submitted prices or discounts are never trusted.

## Decisions Requiring Approval Before Phase 2

1. Final discount stacking policy (`stack_with_cap` cap % vs `best_discount_only`).
2. Whether `4+` products should have a separate bundle discount tier beyond `3+ = 10%`.
3. Email provider selection for notifications (Resend, Postmark, or SMTP).
4. Initial admin email account and MFA policy.
5. Supabase project creation timing.

## Future Implementation Phases

- **Phase 2**: Auth flows (`/login`, `/signup`, `/auth/callback`), `(site)` route group to isolate `/embed/[slug]`, server-side order quote & manual payment submission API.
- **Phase 3**: Checkout UI, customer portal (`/account`), related product recommendations wired to DB.
- **Phase 4**: Private admin dashboard (`/admin`) for orders, products/pricing, discounts, coupons, licenses, subscriptions, inquiries, and audit logs.
- **Phase 5**: Renewal reminder cron job, saved calculations, team workspaces, Home Services & Trades tools (HVAC, Electrical, Plumbing).
