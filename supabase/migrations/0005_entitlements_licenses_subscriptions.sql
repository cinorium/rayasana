-- 0005_entitlements_licenses_subscriptions.sql
-- Independent subscriptions, entitlements, commercial licenses, authorized domains,
-- separate hosting/maintenance service records, and renewal history.

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  organization_id uuid references public.organizations(id) on delete set null,
  product_id uuid not null references public.products(id) on delete restrict,
  order_id uuid references public.orders(id) on delete set null,
  billing_cycle text not null
    check (billing_cycle in ('monthly', 'quarterly', 'annual', 'custom')),
  status text not null default 'active'
    check (status in ('active', 'past_due', 'paused', 'expired', 'cancelled')),
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  auto_renew_intent boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (user_id is not null or organization_id is not null),
  check (ends_at is null or ends_at > starts_at)
);

create index idx_subscriptions_user on public.subscriptions(user_id);
create index idx_subscriptions_org on public.subscriptions(organization_id);
create index idx_subscriptions_expiry on public.subscriptions(status, ends_at);

create trigger trg_subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function public.set_updated_at();

create table public.licenses (
  id uuid primary key default gen_random_uuid(),
  license_key text not null unique,
  product_id uuid not null references public.products(id) on delete restrict,
  user_id uuid references public.profiles(id) on delete set null,
  organization_id uuid references public.organizations(id) on delete set null,
  order_id uuid references public.orders(id) on delete set null,
  deployment_type text not null default 'hosted'
    check (deployment_type in ('hosted', 'self_hosted')),
  config_json jsonb not null default '{}'::jsonb,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'suspended', 'expired', 'revoked')),
  activated_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (user_id is not null or organization_id is not null)
);

create index idx_licenses_user on public.licenses(user_id);
create index idx_licenses_org on public.licenses(organization_id);
create index idx_licenses_status_expiry on public.licenses(status, expires_at);

create trigger trg_licenses_updated_at
  before update on public.licenses
  for each row execute function public.set_updated_at();

create table public.authorized_domains (
  id uuid primary key default gen_random_uuid(),
  license_id uuid not null references public.licenses(id) on delete cascade,
  domain text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (license_id, domain)
);

create index idx_authorized_domains_domain on public.authorized_domains(lower(domain));

-- Hosting & maintenance tracked separately from the software license
create table public.service_records (
  id uuid primary key default gen_random_uuid(),
  license_id uuid references public.licenses(id) on delete set null,
  user_id uuid references public.profiles(id) on delete set null,
  organization_id uuid references public.organizations(id) on delete set null,
  service_type text not null
    check (service_type in ('hosting', 'maintenance', 'managed_bundle')),
  billing_cycle text not null
    check (billing_cycle in ('monthly', 'quarterly', 'annual', 'custom')),
  amount_cents integer not null default 0 check (amount_cents >= 0),
  currency text not null default 'USD' check (char_length(currency) = 3),
  status text not null default 'active'
    check (status in ('active', 'past_due', 'paused', 'expired', 'cancelled')),
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (user_id is not null or organization_id is not null),
  check (ends_at is null or ends_at > starts_at)
);

create index idx_service_records_license on public.service_records(license_id);
create index idx_service_records_expiry on public.service_records(status, ends_at);

create trigger trg_service_records_updated_at
  before update on public.service_records
  for each row execute function public.set_updated_at();

create table public.entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  organization_id uuid references public.organizations(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  entitlement_key text not null,
  source_type text not null
    check (source_type in ('order', 'subscription', 'license', 'admin_grant')),
  source_id uuid,
  usage_limit integer check (usage_limit is null or usage_limit >= 0),
  is_active boolean not null default true,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (user_id is not null or organization_id is not null)
);

create index idx_entitlements_user on public.entitlements(user_id);
create index idx_entitlements_org on public.entitlements(organization_id);
create index idx_entitlements_key on public.entitlements(entitlement_key, is_active);

create trigger trg_entitlements_updated_at
  before update on public.entitlements
  for each row execute function public.set_updated_at();

create table public.renewal_history (
  id uuid primary key default gen_random_uuid(),
  target_type text not null
    check (target_type in ('subscription', 'service_record', 'license')),
  target_id uuid not null,
  previous_end_date timestamptz,
  new_end_date timestamptz,
  payment_status text not null default 'unpaid'
    check (payment_status in ('unpaid', 'pending', 'paid', 'waived')),
  order_id uuid references public.orders(id) on delete set null,
  notes text,
  changed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index idx_renewal_history_target on public.renewal_history(target_type, target_id);
