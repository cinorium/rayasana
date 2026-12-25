-- 0003_discounts_and_coupons.sql
-- Configurable bundle tiers, customer/returning/product/order discount rules, and coupons.

create table public.bundle_discount_tiers (
  id uuid primary key default gen_random_uuid(),
  min_quantity integer not null check (min_quantity >= 1),
  max_quantity integer check (max_quantity is null or max_quantity >= min_quantity),
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value integer not null check (discount_value >= 0),
  label text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (discount_type <> 'percent' or discount_value <= 100)
);

create index idx_bundle_tiers_active on public.bundle_discount_tiers(is_active, min_quantity);

create trigger trg_bundle_tiers_updated_at
  before update on public.bundle_discount_tiers
  for each row execute function public.set_updated_at();

-- Admin-controlled discounts: customer-specific, returning customer, product-specific, order-specific
create table public.discount_rules (
  id uuid primary key default gen_random_uuid(),
  scope text not null
    check (scope in ('customer', 'returning_customer', 'product', 'order')),
  label text not null,
  user_id uuid references public.profiles(id) on delete cascade,
  organization_id uuid references public.organizations(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value integer not null check (discount_value >= 0),
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  reason text,
  approved_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (discount_type <> 'percent' or discount_value <= 100),
  check (ends_at is null or starts_at is null or ends_at > starts_at)
);

create index idx_discount_rules_scope_active on public.discount_rules(scope, is_active);
create index idx_discount_rules_user on public.discount_rules(user_id);
create index idx_discount_rules_org on public.discount_rules(organization_id);
create index idx_discount_rules_product on public.discount_rules(product_id);

create trigger trg_discount_rules_updated_at
  before update on public.discount_rules
  for each row execute function public.set_updated_at();

-- Server-validated promotional codes
create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  description text,
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value integer not null check (discount_value >= 0),
  applies_to text not null default 'all'
    check (applies_to in ('all', 'product', 'category', 'bundle')),
  target_product_ids uuid[] not null default '{}'::uuid[],
  target_category_ids uuid[] not null default '{}'::uuid[],
  min_subtotal_cents integer not null default 0 check (min_subtotal_cents >= 0),
  max_redemptions integer check (max_redemptions is null or max_redemptions > 0),
  max_per_customer integer check (max_per_customer is null or max_per_customer > 0),
  eligible_user_ids uuid[] default null,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (discount_type <> 'percent' or discount_value <= 100),
  check (ends_at is null or starts_at is null or ends_at > starts_at)
);

create unique index idx_coupons_code_upper on public.coupons(upper(code));
create index idx_coupons_active_dates on public.coupons(is_active, starts_at, ends_at);

create trigger trg_coupons_updated_at
  before update on public.coupons
  for each row execute function public.set_updated_at();
