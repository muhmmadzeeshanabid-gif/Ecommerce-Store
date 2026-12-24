create table public.nova_media (
 section text primary key check (section in ('hero','looks')),
 entries jsonb not null check(jsonb_typeof(entries)='array' and jsonb_array_length(entries)<=30),
 revision uuid not null default gen_random_uuid()
);
alter table public.nova_media enable row level security;
revoke all on public.nova_media from public,anon,authenticated;
grant select on public.nova_media to anon,authenticated;
grant insert,update on public.nova_media to authenticated;
create policy published_media on public.nova_media for select to anon,authenticated using(true);
create policy manage_media on public.nova_media for all to authenticated
 using(exists(select 1 from public.nova_admins where user_id=(select auth.uid())))
 with check(exists(select 1 from public.nova_admins where user_id=(select auth.uid())));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values ('nova-media','nova-media',true,52428800,array['image/jpeg','image/webp','image/png','video/mp4','video/webm']);
create policy nova_media_insert on storage.objects for insert to authenticated
 with check(bucket_id='nova-media' and exists(select 1 from public.nova_admins where user_id=(select auth.uid())));
