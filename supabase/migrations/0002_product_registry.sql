-- 0002_product_registry.sql
-- Scalable product-agnostic registry supporting categories, subcategories,
-- products, pricing records, and complementary product relations.

create table public.product_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  parent_id uuid references public.product_categories(id) on delete set null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_product_categories_parent on public.product_categories(parent_id);

create trigger trg_product_categories_updated_at
  before update on public.product_categories
  for each row execute function public.set_updated_at();

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_name text not null,
  category_id uuid references public.product_categories(id) on delete set null,
  product_type text not null default 'calculator'
    check (product_type in ('calculator', 'software', 'web_app', 'integration', 'service')),
  tagline text,
  summary text,
  description text,
  features jsonb not null default '[]'::jsonb,
  entitlement_keys text[] not null default '{}'::text[],
  demo_enabled boolean not null default true,
  subscription_eligible boolean not null default false,
  commercial_license_eligible boolean not null default true,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_products_category on public.products(category_id);
create index idx_products_status on public.products(status);

create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- Product & service pricing (integer cents to avoid floating-point drift)
create table public.product_prices (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  code text not null,
  label text not null,
  price_range_label text,
  billing_model text not null default 'one_time'
    check (billing_model in ('one_time', 'monthly', 'quarterly', 'annual', 'custom')),
  amount_cents integer not null check (amount_cents >= 0),
  currency text not null default 'USD' check (char_length(currency) = 3),
  is_default boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (product_id, code)
);

create index idx_product_prices_product on public.product_prices(product_id);
create index idx_product_prices_active on public.product_prices(is_active);

create trigger trg_product_prices_updated_at
  before update on public.product_prices
  for each row execute function public.set_updated_at();

-- Complementary / recommended product relationships
create table public.product_relations (
  id uuid primary key default gen_random_uuid(),
  source_product_id uuid not null references public.products(id) on delete cascade,
  related_product_id uuid not null references public.products(id) on delete cascade,
  relation_type text not null default 'complementary'
    check (relation_type in ('complementary', 'upgrade', 'bundle_partner')),
  priority integer not null default 0,
  created_at timestamptz not null default now(),
  check (source_product_id <> related_product_id),
  unique (source_product_id, related_product_id, relation_type)
);

create index idx_product_relations_source on public.product_relations(source_product_id);
