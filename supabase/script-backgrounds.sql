-- RBXSource minimal script submission form + optional background image
alter table public.scripts add column if not exists background_image text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('script-backgrounds', 'script-backgrounds', true, 5242880, array['image/png','image/jpeg','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/png','image/jpeg','image/webp','image/gif'];

drop policy if exists "Logged-in users upload script backgrounds" on storage.objects;
create policy "Logged-in users upload script backgrounds"
on storage.objects for insert to authenticated
with check (bucket_id = 'script-backgrounds' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Public can view script backgrounds" on storage.objects;
create policy "Public can view script backgrounds"
on storage.objects for select to anon, authenticated
using (bucket_id = 'script-backgrounds');
