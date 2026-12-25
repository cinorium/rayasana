-- 0007_rls_policies.sql
-- Strict Row Level Security policies across all tables.
-- Security model:
--   - Public visitors: read-only access ONLY to published catalog/pricing/categories/relations/bundle tiers.
--   - Authenticated customers: access ONLY their own records.
--   - Organization members: access ONLY records belonging to organizations they belong to.
--   - Admins: checked server-side via public.is_admin() (and privileged writes use service role server-side).
--   - No permissive public access to private customer, order, payment, license, or audit data.

-- Helper functions (SECURITY DEFINER with pinned search_path)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and platform_role = 'admin'
  );
$$;

create or replace function public.is_org_member(target_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select target_org_id is not null and exists (
    select 1
    from public.organization_members
    where organization_id = target_org_id
      and user_id = auth.uid()
  );
$$;

create or replace function public.has_org_role(target_org_id uuid, allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select target_org_id is not null and exists (
    select 1
    from public.organization_members
    where organization_id = target_org_id
      and user_id = auth.uid()
      and role = any(allowed_roles)
  );
$$;

create or replace function public.current_platform_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select p.platform_role
  from public.profiles p
  where p.id = auth.uid();
$$;

-- Restrict SECURITY DEFINER helper execution to authenticated & service_role only
revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.is_org_member(uuid) from public, anon;
revoke execute on function public.has_org_role(uuid, text[]) from public, anon;
revoke execute on function public.current_platform_role() from public, anon;

grant execute on function public.is_admin() to authenticated, service_role;
grant execute on function public.is_org_member(uuid) to authenticated, service_role;
grant execute on function public.has_org_role(uuid, text[]) to authenticated, service_role;
grant execute on function public.current_platform_role() to authenticated, service_role;

-- Prevent removing or demoting the last remaining owner of an organization.
-- Allows deletion only when the parent organization itself is being deleted.
create or replace function public.prevent_last_owner_removal()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  remaining_owners integer;
begin
  if old.role <> 'owner' then
    return case when tg_op = 'DELETE' then old else new end;
  end if;

  if tg_op = 'UPDATE' and new.role = 'owner' and new.organization_id = old.organization_id then
    return new;
  end if;

  -- Lock the parent organization row to serialize concurrent owner mutations without deadlocking
  perform 1
  from public.organizations
  where id = old.organization_id
  for update;

  -- Allow cascading deletes when the parent organization row no longer exists
  if tg_op = 'DELETE' and not found then
    return old;
  end if;

  select count(*) into remaining_owners
  from public.organization_members
  where organization_id = old.organization_id
    and role = 'owner'
    and id <> old.id;

  if remaining_owners < 1 then
    raise exception 'Cannot remove or demote the last owner of organization %', old.organization_id;
  end if;

  return case when tg_op = 'DELETE' then old else new end;
end;
$$;

revoke execute on function public.prevent_last_owner_removal() from public, anon, authenticated;

create trigger trg_prevent_last_owner_removal
  before update or delete on public.organization_members
  for each row execute function public.prevent_last_owner_removal();

-- Enable RLS on every table
alter table public.platform_settings enable row level security;
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.product_prices enable row level security;
alter table public.product_relations enable row level security;
alter table public.bundle_discount_tiers enable row level security;
alter table public.discount_rules enable row level security;
alter table public.coupons enable row level security;
alter table public.payment_methods enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_discounts enable row level security;
alter table public.payments enable row level security;
alter table public.coupon_redemptions enable row level security;
alter table public.subscriptions enable row level security;
alter table public.licenses enable row level security;
alter table public.authorized_domains enable row level security;
alter table public.service_records enable row level security;
alter table public.entitlements enable row level security;
alter table public.renewal_history enable row level security;
alter table public.inquiries enable row level security;
alter table public.notification_schedules enable row level security;
alter table public.notification_logs enable row level security;
alter table public.admin_activity_log enable row level security;
alter table public.customer_activity_log enable row level security;

-- platform_settings: admin only
create policy "platform_settings_admin_all"
  on public.platform_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- profiles: self read/update (cannot escalate platform_role), admin full access
create policy "profiles_self_select"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin());

create policy "profiles_self_update"
  on public.profiles for update
  using (id = auth.uid())
  with check (
    id = auth.uid()
    and platform_role = public.current_platform_role()
  );

create policy "profiles_admin_all"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

-- organizations: members can read, owner/admin can update, admin full access
create policy "organizations_member_select"
  on public.organizations for select
  using (public.is_org_member(id) or public.is_admin());

create policy "organizations_owner_update"
  on public.organizations for update
  using (public.has_org_role(id, array['owner', 'admin']) or public.is_admin())
  with check (public.has_org_role(id, array['owner', 'admin']) or public.is_admin());

-- organization_members: members can see teammates; strict owner vs admin management
create policy "org_members_select"
  on public.organization_members for select
  using (public.is_org_member(organization_id) or public.is_admin());

create policy "org_members_insert"
  on public.organization_members for insert
  with check (
    public.is_admin()
    or public.has_org_role(organization_id, array['owner'])
    or (
      public.has_org_role(organization_id, array['admin'])
      and role in ('admin', 'member', 'viewer')
    )
  );

create policy "org_members_update"
  on public.organization_members for update
  using (
    public.is_admin()
    or public.has_org_role(organization_id, array['owner'])
    or (
      public.has_org_role(organization_id, array['admin'])
      and role <> 'owner'
    )
  )
  with check (
    public.is_admin()
    or public.has_org_role(organization_id, array['owner'])
    or (
      public.has_org_role(organization_id, array['admin'])
      and role in ('admin', 'member', 'viewer')
    )
  );

create policy "org_members_delete"
  on public.organization_members for delete
  using (
    public.is_admin()
    or public.has_org_role(organization_id, array['owner'])
    or (
      public.has_org_role(organization_id, array['admin'])
      and role <> 'owner'
    )
  );

-- Public catalog tables: public read for active/published only; admin manages
create policy "categories_public_read"
  on public.product_categories for select
  using (is_active = true or public.is_admin());

create policy "categories_admin_manage"
  on public.product_categories for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "products_public_read"
  on public.products for select
  using (status = 'published' or public.is_admin());

create policy "products_admin_manage"
  on public.products for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "product_prices_public_read"
  on public.product_prices for select
  using (
    (
      is_active = true
      and exists (
        select 1 from public.products p
        where p.id = product_id and p.status = 'published'
      )
    )
    or public.is_admin()
  );

create policy "product_prices_admin_manage"
  on public.product_prices for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "product_relations_public_read"
  on public.product_relations for select
  using (
    (
      exists (select 1 from public.products p where p.id = source_product_id and p.status = 'published')
      and exists (select 1 from public.products p where p.id = related_product_id and p.status = 'published')
    )
    or public.is_admin()
  );

create policy "product_relations_admin_manage"
  on public.product_relations for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "bundle_tiers_public_read"
  on public.bundle_discount_tiers for select
  using (is_active = true or public.is_admin());

create policy "bundle_tiers_admin_manage"
  on public.bundle_discount_tiers for all
  using (public.is_admin())
  with check (public.is_admin());

-- discount_rules & coupons: private (server evaluates); admin manages
create policy "discount_rules_admin_all"
  on public.discount_rules for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "coupons_admin_all"
  on public.coupons for all
  using (public.is_admin())
  with check (public.is_admin());

-- payment_methods: active methods readable by authenticated users (for checkout instructions), admin manages
create policy "payment_methods_auth_read"
  on public.payment_methods for select
  using ((is_active = true and auth.uid() is not null) or public.is_admin());

create policy "payment_methods_admin_manage"
  on public.payment_methods for all
  using (public.is_admin())
  with check (public.is_admin());

-- orders & children: owner / org member read; writes go through server API; admin manages
create policy "orders_owner_or_org_select"
  on public.orders for select
  using (user_id = auth.uid() or public.is_org_member(organization_id) or public.is_admin());

create policy "orders_admin_manage"
  on public.orders for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "order_items_owner_or_org_select"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and (o.user_id = auth.uid() or public.is_org_member(o.organization_id))
    )
    or public.is_admin()
  );

create policy "order_items_admin_manage"
  on public.order_items for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "order_discounts_owner_or_org_select"
  on public.order_discounts for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and (o.user_id = auth.uid() or public.is_org_member(o.organization_id))
    )
    or public.is_admin()
  );

create policy "order_discounts_admin_manage"
  on public.order_discounts for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "payments_owner_or_org_select"
  on public.payments for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and (o.user_id = auth.uid() or public.is_org_member(o.organization_id))
    )
    or public.is_admin()
  );

create policy "payments_admin_manage"
  on public.payments for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "coupon_redemptions_admin_all"
  on public.coupon_redemptions for all
  using (public.is_admin())
  with check (public.is_admin());

-- subscriptions, licenses, domains, services, entitlements, renewal_history
create policy "subscriptions_owner_or_org_select"
  on public.subscriptions for select
  using (user_id = auth.uid() or public.is_org_member(organization_id) or public.is_admin());

create policy "subscriptions_admin_manage"
  on public.subscriptions for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "licenses_owner_or_org_select"
  on public.licenses for select
  using (user_id = auth.uid() or public.is_org_member(organization_id) or public.is_admin());

create policy "licenses_admin_manage"
  on public.licenses for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "authorized_domains_owner_or_org_select"
  on public.authorized_domains for select
  using (
    exists (
      select 1 from public.licenses l
      where l.id = license_id
        and (l.user_id = auth.uid() or public.is_org_member(l.organization_id))
    )
    or public.is_admin()
  );

create policy "authorized_domains_admin_manage"
  on public.authorized_domains for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "service_records_owner_or_org_select"
  on public.service_records for select
  using (user_id = auth.uid() or public.is_org_member(organization_id) or public.is_admin());

create policy "service_records_admin_manage"
  on public.service_records for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "entitlements_owner_or_org_select"
  on public.entitlements for select
  using (user_id = auth.uid() or public.is_org_member(organization_id) or public.is_admin());

create policy "entitlements_admin_manage"
  on public.entitlements for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "renewal_history_admin_all"
  on public.renewal_history for all
  using (public.is_admin())
  with check (public.is_admin());

-- inquiries: authenticated submitter can read own; admin manages all (public inserts go through server API)
create policy "inquiries_owner_select"
  on public.inquiries for select
  using (user_id = auth.uid() or public.is_admin());

create policy "inquiries_admin_manage"
  on public.inquiries for all
  using (public.is_admin())
  with check (public.is_admin());

-- notifications & audit logs: admin only
create policy "notification_schedules_admin_all"
  on public.notification_schedules for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "notification_logs_admin_all"
  on public.notification_logs for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "admin_activity_log_admin_select"
  on public.admin_activity_log for select
  using (public.is_admin());

create policy "admin_activity_log_admin_insert"
  on public.admin_activity_log for insert
  with check (public.is_admin());

create policy "customer_activity_owner_or_org_select"
  on public.customer_activity_log for select
  using (user_id = auth.uid() or public.is_org_member(organization_id) or public.is_admin());

create policy "customer_activity_admin_insert"
  on public.customer_activity_log for insert
  with check (public.is_admin());
