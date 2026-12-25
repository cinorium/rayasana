-- 0004_orders_and_manual_payments.sql
-- Server-authoritative orders, itemized lines, applied discount snapshots,
-- configurable manual payment methods, payment proofs, and coupon redemptions.

create table public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('bank_transfer', 'gateway')),
  display_name text not null,
  instructions jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_payment_methods_updated_at
  before update on public.payment_methods
  for each row execute function public.set_updated_at();

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  organization_id uuid references public.organizations(id) on delete set null,
  contact_email text not null,
  whatsapp_optional text,
  currency text not null default 'USD' check (char_length(currency) = 3),
  subtotal_cents integer not null check (subtotal_cents >= 0),
  bundle_discount_cents integer not null default 0 check (bundle_discount_cents >= 0),
  customer_discount_cents integer not null default 0 check (customer_discount_cents >= 0),
  coupon_discount_cents integer not null default 0 check (coupon_discount_cents >= 0),
  total_cents integer not null check (total_cents >= 0),
  coupon_id uuid references public.coupons(id) on delete set null,
  payment_method_id uuid references public.payment_methods(id) on delete set null,
  status text not null default 'pending_payment'
    check (status in (
      'pending_payment',
      'payment_submitted',
      'under_verification',
      'paid',
      'approved',
      'rejected',
      'cancelled',
      'refunded'
    )),
  customer_note text,
  admin_note text,
  approved_by uuid references public.profiles(id) on delete set null,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_orders_user on public.orders(user_id);
create index idx_orders_org on public.orders(organization_id);
create index idx_orders_status on public.orders(status, created_at desc);

create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  product_id uuid references public.products(id) on delete set null,
  product_price_id uuid references public.product_prices(id) on delete set null,
  item_snapshot_title text not null,
  unit_price_cents integer not null check (unit_price_cents >= 0),
  quantity integer not null check (quantity > 0),
  customization_tier text,
  customization_price_cents integer not null default 0 check (customization_price_cents >= 0),
  line_total_cents integer not null check (line_total_cents >= 0),
  created_at timestamptz not null default now()
);

create index idx_order_items_order on public.order_items(order_id);

create table public.order_discounts (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  source_type text not null
    check (source_type in ('bundle', 'customer', 'product', 'order', 'coupon', 'manual_admin')),
  label text not null,
  amount_cents integer not null check (amount_cents >= 0),
  rule_ref_id uuid,
  created_at timestamptz not null default now()
);

create index idx_order_discounts_order on public.order_discounts(order_id);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  payment_method_id uuid references public.payment_methods(id) on delete set null,
  amount_cents integer not null check (amount_cents >= 0),
  currency text not null default 'USD' check (char_length(currency) = 3),
  reference_number text,
  proof_storage_path text,
  status text not null default 'submitted'
    check (status in ('submitted', 'verified', 'rejected', 'refunded')),
  submitted_at timestamptz not null default now(),
  verified_at timestamptz,
  verified_by uuid references public.profiles(id) on delete set null,
  notes text
);

create index idx_payments_order on public.payments(order_id);
create index idx_payments_status on public.payments(status);

create table public.coupon_redemptions (
  id uuid primary key default gen_random_uuid(),
  coupon_id uuid not null references public.coupons(id) on delete cascade,
  order_id uuid not null references public.orders(id) on delete restrict,
  user_id uuid references public.profiles(id) on delete set null,
  redeemed_at timestamptz not null default now(),
  unique (coupon_id, order_id)
);

create index idx_coupon_redemptions_coupon on public.coupon_redemptions(coupon_id);
create index idx_coupon_redemptions_user on public.coupon_redemptions(user_id);
