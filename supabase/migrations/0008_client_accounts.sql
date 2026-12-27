-- 0008: paying client accounts and payments. Safe to run on its own in the
-- Supabase SQL Editor, and safe to run again.
create extension if not exists "pgcrypto";

create table if not exists public.client_accounts (
  id text primary key,
  company text not null,
  contact_name text not null default '',
  contact_email text not null,
  phone text not null default '',
  tool_slug text not null,
  plan text not null default 'monthly' check (plan in ('monthly', 'annual', 'lifetime')),
  price numeric(10, 2) not null default 0,
  domains text[] not null default '{}',
  lead_email text not null,
  brand_color text not null default '',
  pricing jsonb not null default '{}'::jsonb,
  paid_until date,
  suspended boolean not null default false,
  last_reminder text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.client_payments (
  id uuid primary key default gen_random_uuid(),
  client_id text not null references public.client_accounts(id) on delete restrict,
  amount numeric(10, 2) not null check (amount >= 0),
  method text not null,
  reference text not null default '',
  covers_until date not null,
  created_at timestamptz not null default now()
);

-- Website inquiries and tool leads (compatible with the table in 0006).
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  name text not null,
  email text not null,
  whatsapp_optional text,
  company text,
  category_or_product text,
  description text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Row Level Security with no policies: only the server's secret key can read or write.
alter table public.client_accounts enable row level security;
alter table public.client_payments enable row level security;
alter table public.inquiries enable row level security;
