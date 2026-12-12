-- NOVA PARFUM Supabase schema. Run in SQL Editor.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 role text not null check (role in ('admin','partner')),
 full_name text,
 partner_code text unique,
 created_at timestamptz not null default now()
);
create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 customer_name text not null,
 customer_phone text not null,
 address text,
 items jsonb not null,
 total_amount numeric(10,2) not null,
 partner_code text,
 partner_id uuid references public.profiles(id),
 status text not null default 'pending' check(status in ('pending','approved','preparing','sent','completed','cancelled')),
 commission_amount numeric(10,2) not null default 0,
 created_at timestamptz not null default now()
);
create table if not exists public.partner_wallets (
 partner_id uuid primary key references public.profiles(id) on delete cascade,
 balance numeric(10,2) not null default 0,
 lifetime_earned numeric(10,2) not null default 0,
 updated_at timestamptz not null default now()
);
create table if not exists public.withdrawals (
 id uuid primary key default gen_random_uuid(),
 partner_id uuid not null references public.profiles(id),
 amount numeric(10,2) not null check(amount >= 10),
 status text not null default 'requested' check(status in ('requested','paid','rejected')),
 payment_note text,
 created_at timestamptz not null default now(),
 paid_at timestamptz
);
alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.partner_wallets enable row level security;
alter table public.withdrawals enable row level security;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role='admin');
$$;
create policy "profile self or admin read" on public.profiles for select using (id=auth.uid() or public.is_admin());
create policy "admin profile manage" on public.profiles for all using (public.is_admin()) with check (public.is_admin());
create policy "public create order" on public.orders for insert with check (status='pending' and commission_amount=0);
create policy "admin all orders" on public.orders for all using (public.is_admin()) with check (public.is_admin());
create policy "partner own orders" on public.orders for select using (partner_id=auth.uid());
create policy "wallet owner read" on public.partner_wallets for select using (partner_id=auth.uid() or public.is_admin());
create policy "withdraw own read" on public.withdrawals for select using (partner_id=auth.uid() or public.is_admin());
create policy "partner request withdrawal" on public.withdrawals for insert with check (partner_id=auth.uid() and status='requested' and amount>=10);
create policy "admin update withdrawals" on public.withdrawals for update using (public.is_admin()) with check (public.is_admin());
create or replace function public.admin_approve_order(order_id uuid)
returns void language plpgsql security definer set search_path=public as $$
declare o public.orders; pid uuid; units integer; commission numeric;
begin
 if not public.is_admin() then raise exception 'Not authorized'; end if;
 select * into o from public.orders where id=order_id for update;
 if not found or o.status <> 'pending' then raise exception 'Order not pending'; end if;
 pid := null;
 if o.partner_code is not null then select id into pid from public.profiles where partner_code=o.partner_code and role='partner'; end if;
 select coalesce(sum((x->>'qty')::int),0) into units from jsonb_array_elements(o.items) x;
 commission := units * 2;
 update public.orders set status='approved',partner_id=pid,commission_amount=case when pid is null then 0 else commission end where id=order_id;
 if pid is not null then
  insert into public.partner_wallets(partner_id,balance,lifetime_earned) values(pid,commission,commission)
  on conflict(partner_id) do update set balance=partner_wallets.balance+commission,lifetime_earned=partner_wallets.lifetime_earned+commission,updated_at=now();
 end if;
end $$;
grant execute on function public.admin_approve_order(uuid) to authenticated;
-- Admin: create user in Authentication > Users, then add matching profile row with role='admin'.
-- Partner: create auth user, then profile row role='partner' and unique partner_code.
