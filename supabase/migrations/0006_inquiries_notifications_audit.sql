-- 0006_inquiries_notifications_audit.sql
-- Custom tool/project inquiries, notification preferences & logs, and audit logs.

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  name text not null,
  email text not null,
  whatsapp_optional text,
  company text,
  category_or_product text,
  description text not null,
  additional_requirements text,
  preferred_contact text not null default 'email'
    check (preferred_contact in ('email', 'whatsapp', 'video_call')),
  meet_link text,
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'scheduled', 'quoted', 'closed')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_inquiries_status on public.inquiries(status, created_at desc);
create index idx_inquiries_user on public.inquiries(user_id);

create trigger trg_inquiries_updated_at
  before update on public.inquiries
  for each row execute function public.set_updated_at();

create table public.notification_schedules (
  id uuid primary key default gen_random_uuid(),
  target_type text not null
    check (target_type in ('subscription', 'hosting', 'maintenance', 'license')),
  billing_cycle text not null
    check (billing_cycle in ('monthly', 'quarterly', 'annual', 'custom')),
  days_before_expiry integer not null check (days_before_expiry >= 0),
  notify_admin boolean not null default true,
  notify_customer boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (target_type, billing_cycle, days_before_expiry)
);

create table public.notification_logs (
  id uuid primary key default gen_random_uuid(),
  dedupe_key text not null unique,
  recipient_email text not null,
  channel text not null default 'email' check (channel in ('email')),
  template_key text not null,
  target_type text,
  target_id uuid,
  status text not null check (status in ('sent', 'failed')),
  error_message text,
  sent_at timestamptz not null default now()
);

create index idx_notification_logs_target on public.notification_logs(target_type, target_id);

-- Append-only admin audit log
create table public.admin_activity_log (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  before_json jsonb,
  after_json jsonb,
  created_at timestamptz not null default now()
);

create index idx_admin_activity_created on public.admin_activity_log(created_at desc);
create index idx_admin_activity_entity on public.admin_activity_log(entity_type, entity_id);

-- Customer activity history
create table public.customer_activity_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  organization_id uuid references public.organizations(id) on delete set null,
  event_type text not null,
  metadata_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_customer_activity_user on public.customer_activity_log(user_id, created_at desc);
create index idx_customer_activity_org on public.customer_activity_log(organization_id, created_at desc);
