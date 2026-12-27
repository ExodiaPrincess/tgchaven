-- ==========================================================================
-- PRISMATIC GAMES - stock and prices
-- Run once in Supabase: SQL Editor -> New query -> paste everything -> Run.
-- It is safe to run again: nothing already saved is lost.
--
-- BEFORE running: create your own login in Authentication -> Users -> Add user,
-- then put that same email in the last line of this file.
-- ==========================================================================

-- What the stock page can change. Names, pictures and descriptions stay in js/data.js.
create table if not exists public.inventory (
  id          text primary key check (id ~ '^[a-z0-9-]{1,60}$'),   -- same id as in js/data.js
  price       numeric(8,2) not null check (price > 0),
  stock       integer not null check (stock between 0 and 99999),
  visible     boolean not null default true,
  updated_at  timestamptz not null default now()
);
-- Percentage taken off the price; 0 = no discount.
alter table public.inventory
  add column if not exists discount smallint not null default 0 check (discount between 0 and 90);

-- Who may change it. Having a login is not enough: the person must be on this list.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create or replace function public.touch_inventory() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists touch_inventory on public.inventory;
create trigger touch_inventory before insert or update on public.inventory
  for each row execute function public.touch_inventory();

-- Start from nothing, then allow only what is needed.
alter table public.inventory enable row level security;
alter table public.admins    enable row level security;
revoke all on public.inventory, public.admins from anon, authenticated;
revoke execute on function public.touch_inventory() from public, anon, authenticated;
grant usage  on schema public to anon, authenticated;
grant select on public.inventory to anon, authenticated;
grant insert, update on public.inventory to authenticated;
grant select on public.admins to authenticated;

drop policy if exists "everyone reads stock"   on public.inventory;
drop policy if exists "admins add stock"       on public.inventory;
drop policy if exists "admins change stock"    on public.inventory;
drop policy if exists "people see own admin row" on public.admins;

create policy "everyone reads stock" on public.inventory
  for select to anon, authenticated using (true);
create policy "people see own admin row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));
create policy "admins add stock" on public.inventory
  for insert to authenticated
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admins change stock" on public.inventory
  for update to authenticated
  using      (exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

-- Put YOUR email here (the one you used in Authentication -> Users).
-- The answer must show 1 row. If it shows none, the email doesn't match.
insert into public.admins (user_id)
select id from auth.users where lower(email) = lower('O-TEU-EMAIL@exemplo.pt')
on conflict (user_id) do update set user_id = excluded.user_id
returning user_id;
