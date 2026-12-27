-- PRISMATIC GAMES - discounts. Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Percentage taken off the price; 0 = no discount. Nothing already saved changes.
alter table public.inventory
  add column if not exists discount smallint not null default 0 check (discount between 0 and 90);
notify pgrst, 'reload schema';
