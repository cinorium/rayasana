-- supabase/seed.sql
-- Initial seed data preserving EXACT current Rayasana products, prices, and bundle tiers.
-- Safe to re-run (uses ON CONFLICT upserts).

-- 1. Configurable Platform Settings (keeps unresolved business decisions DB-controlled)
insert into public.platform_settings (key, value, description)
values
  (
    'discount_stacking_policy',
    '{"mode": "stack_with_cap", "max_total_discount_percent": 30}'::jsonb,
    'Controls whether bundle, customer, and coupon discounts stack (with optional cap) or best-discount-only applies.'
  ),
  (
    'default_currency',
    '"USD"'::jsonb,
    'Default platform billing currency.'
  )
on conflict (key) do nothing;

-- 2. Categories & Home Services Trade Subcategories
insert into public.product_categories (slug, name, description, sort_order)
values
  ('finance', 'Finance & FinTech', 'Client-ready financial modeling & lending calculators.', 1),
  ('property', 'Property & PropTech', 'Underwriting & yield analysis tools for real estate teams.', 2),
  ('legal', 'Legal & LegalTech', 'Transparent fee estimation & intake tools for modern firms.', 3),
  ('home-services', 'Home Services & Trades', 'Estimating and operational tools for trade businesses.', 4)
on conflict (slug) do nothing;

insert into public.product_categories (slug, name, description, parent_id, sort_order)
select sub.slug, sub.name, sub.description, parent.id, sub.sort_order
from (values
  ('hvac', 'HVAC', 'Tools for heating, ventilation, and air conditioning teams.', 1),
  ('electrical', 'Electrical', 'Tools for electrical contractors and estimators.', 2),
  ('plumbing', 'Plumbing', 'Tools for plumbing service businesses.', 3)
) as sub(slug, name, description, sort_order)
join public.product_categories parent on parent.slug = 'home-services'
on conflict (slug) do nothing;

-- 3. Existing Flagship Products (exact existing catalog items)
insert into public.products (
  slug, title, short_name, category_id, product_type, tagline, summary,
  demo_enabled, subscription_eligible, commercial_license_eligible, status, sort_order
)
select
  p.slug, p.title, p.short_name, c.id, p.product_type, p.tagline, p.summary,
  p.demo_enabled, p.subscription_eligible, p.commercial_license_eligible, p.status, p.sort_order
from (values
  (
    'mortgage-calculator',
    'US Mortgage Calculator',
    'Mortgage Calculator',
    'finance',
    'calculator',
    'PITI, PMI, HOA, amortization & side-by-side loan scenario comparisons.',
    'A configurable US residential mortgage suite supporting down payment dollar/percentage sync, automatic LTV-based PMI logic, escrow breakdown, full amortization schedules, and branded PDF reports.',
    true, false, true, 'published', 1
  ),
  (
    'property-investment-calculator',
    'Property Investment Calculator',
    'Property Investment Calculator',
    'property',
    'calculator',
    'NOI, cap rate, cash-on-cash return, and cash flow underwriting.',
    'Built for US real estate brokerages and PropTech platforms to analyze rental yield, vacancy, operating expenses, debt service, and optional non-guaranteed appreciation projections.',
    true, false, true, 'published', 2
  ),
  (
    'legal-fee-calculator',
    'Legal Fee Calculator',
    'Legal Fee Calculator',
    'legal',
    'calculator',
    'Hourly, fixed, and hybrid matter fee estimation with retainer tracking.',
    'A professional fee transparency utility for US law firms supporting attorney/staff hourly rates, flat-fee service presets, itemized expenses, retainer reconciliation, and printable client summaries.',
    true, false, true, 'published', 3
  )
) as p(
  slug, title, short_name, cat_slug, product_type, tagline, summary,
  demo_enabled, subscription_eligible, commercial_license_eligible, status, sort_order
)
join public.product_categories c on c.slug = p.cat_slug
on conflict (slug) do nothing;

-- 4. Exact Initial Product Prices (in integer cents)
insert into public.product_prices (
  product_id, code, label, billing_model, amount_cents, currency, is_default, is_active
)
select pr.id, v.code, v.label, 'one_time', v.amount_cents, 'USD', true, true
from (values
  ('mortgage-calculator', 'base-license', 'Commercial License', 100000),              -- $1,000
  ('property-investment-calculator', 'base-license', 'Commercial License', 115000),   -- $1,150
  ('legal-fee-calculator', 'base-license', 'Commercial License', 95000)               -- $950
) as v(slug, code, label, amount_cents)
join public.products pr on pr.slug = v.slug
on conflict (product_id, code) do nothing;

-- 5. Complementary Service Products & Exact Pricing Tiers
insert into public.products (
  slug, title, short_name, product_type, tagline, summary,
  demo_enabled, subscription_eligible, commercial_license_eligible, status, sort_order
)
values
  (
    'standard-setup',
    'Standard Setup',
    'Standard Setup',
    'service',
    'Fast deployment with logo, brand colors, and standard CTA configuration.',
    'Single product commercial setup with brand token styling, embed snippet, and printable report branding.',
    false, false, false, 'published', 10
  ),
  (
    'professional-customization',
    'Professional Customization',
    'Professional Customization',
    'service',
    'Tailored defaults, module toggling, disclaimers, and CTA routing.',
    'Isolated client configuration preset with custom field visibility, results layout, and lead-capture wiring.',
    false, false, false, 'published', 11
  ),
  (
    'advanced-custom-implementation',
    'Advanced Custom Implementation',
    'Advanced Custom',
    'service',
    'Dedicated instance, bespoke calculation rules, or API integration.',
    'Custom calculation modules, standalone deployment package, analytics/CRM hooks, and dedicated QA.',
    false, false, false, 'published', 12
  ),
  (
    'ongoing-maintenance',
    'Ongoing Maintenance',
    'Maintenance',
    'service',
    'Managed hosting, security updates, compatibility checks, and assumption updates.',
    'Monthly recurring managed hosting, SSL, security patches, quarterly updates, and priority email support.',
    false, true, false, 'published', 13
  )
on conflict (slug) do nothing;

insert into public.product_prices (
  product_id, code, label, price_range_label, billing_model, amount_cents, currency, is_default, is_active
)
select pr.id, v.code, v.label, v.range_label, v.billing_model, v.amount_cents, 'USD', true, true
from (values
  ('standard-setup', 'starting', 'Standard Setup', '$499–$799', 'one_time', 49900),
  ('professional-customization', 'starting', 'Professional Customization', '$900–$1,500', 'one_time', 90000),
  ('advanced-custom-implementation', 'starting', 'Advanced Custom Implementation', '$1,800–$3,500+', 'one_time', 180000),
  ('ongoing-maintenance', 'starting', 'Ongoing Maintenance', '$49–$149/month', 'monthly', 4900)
) as v(slug, code, label, range_label, billing_model, amount_cents)
join public.products pr on pr.slug = v.slug
on conflict (product_id, code) do nothing;

-- 6. Existing Bundle Discount Tiers (cross-category)
insert into public.bundle_discount_tiers (min_quantity, max_quantity, discount_type, discount_value, label, is_active)
select v.min_qty, v.max_qty, 'percent', v.pct, v.label, true
from (values
  (2, 2, 5, '2-Product Bundle (5% Off)'),
  (3, null, 10, '3+ Product Bundle (10% Off)')
) as v(min_qty, max_qty, pct, label)
where not exists (
  select 1 from public.bundle_discount_tiers existing
  where existing.min_quantity = v.min_qty
);

-- 7. Complementary Product Relations
insert into public.product_relations (source_product_id, related_product_id, relation_type, priority)
select src.id, rel.id, 'complementary', 1
from (values
  ('mortgage-calculator', 'property-investment-calculator'),
  ('property-investment-calculator', 'mortgage-calculator'),
  ('legal-fee-calculator', 'property-investment-calculator')
) as pairs(src_slug, rel_slug)
join public.products src on src.slug = pairs.src_slug
join public.products rel on rel.slug = pairs.rel_slug
on conflict (source_product_id, related_product_id, relation_type) do nothing;

-- 8. Default Notification Reminder Schedules (admin-configurable; never auto-renews)
insert into public.notification_schedules (target_type, billing_cycle, days_before_expiry, notify_admin, notify_customer, is_active)
values
  ('subscription', 'annual', 30, true, true, true),
  ('subscription', 'annual', 7, true, true, true),
  ('subscription', 'annual', 0, true, true, true),
  ('subscription', 'monthly', 7, true, true, true),
  ('subscription', 'monthly', 0, true, true, true),
  ('maintenance', 'monthly', 7, true, true, true),
  ('maintenance', 'annual', 30, true, true, true),
  ('hosting', 'annual', 30, true, true, true),
  ('license', 'annual', 30, true, true, true),
  ('license', 'annual', 7, true, true, true)
on conflict (target_type, billing_cycle, days_before_expiry) do nothing;
