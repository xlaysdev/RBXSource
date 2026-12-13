-- RBXSource: require a logged-in Supabase account to publish
-- Run this in Supabase SQL Editor before deploying the updated frontend.
alter table public.scripts
  add column if not exists user_id uuid references auth.users(id) on delete set null;

drop policy if exists "Public can submit scripts" on public.scripts;
drop policy if exists "Logged-in users can submit scripts" on public.scripts;

create policy "Logged-in users can submit scripts"
on public.scripts
for insert
to authenticated
with check (status = 'pending' and user_id = auth.uid());
