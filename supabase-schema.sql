-- NOVA PARFUM: Supabase SQL Editor-də bütöv şəkildə icra et.
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 category text not null default 'Uniseks',
 size text not null default '50 ml',
 price numeric(10,2) not null check (price >= 0),
 active boolean not null default true,
 created_at timestamptz not null default now()
);
create table if not exists public.visitors (
 session_id text primary key,
 last_seen timestamptz not null default now()
);
alter table public.products enable row level security;
alter table public.visitors enable row level security;
-- Sayt hamı üçün aktiv məhsulları oxuya bilər.
create policy "Public can read active products" on public.products
 for select to anon, authenticated using (active = true);
-- Admin (authenticated) məhsulları idarə edə bilər.
create policy "Admins manage products" on public.products
 for all to authenticated using (true) with check (true);
-- Ziyarətçi sessiyasını sayt anonim yaza və yeniləyə bilər.
create policy "Visitors can register session" on public.visitors
 for insert to anon, authenticated with check (true);
create policy "Visitors can update session" on public.visitors
 for update to anon, authenticated using (true) with check (true);
-- Yalnız admin statistikaya baxa bilər.
create policy "Admins read visitor stats" on public.visitors
 for select to authenticated using (true);
