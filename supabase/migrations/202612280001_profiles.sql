begin;
create table public.nexita_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 20),
  username text not null check (username ~ '^[A-Za-z0-9_]{3,20}$'),
  bio text not null default '' check (char_length(bio)<=160),
  interests text[] not null default '{}' check (cardinality(interests)<=6 and interests <@ array['Planet','Bintang','Galaksi','Misi antariksa','Bulan','Lubang hitam']),
  favorite text check (favorite in ('Merkurius','Venus','Bumi','Mars','Jupiter','Saturnus','Uranus','Neptunus')),
  avatar text not null check (avatar in ('google','bumi','mars','saturnus','neptunus') or avatar ~ '^[a-f0-9-]{36}[.]jpg$')
);
create unique index nexita_username_unique on public.nexita_profiles (lower(username));
alter table public.nexita_profiles enable row level security;
revoke all on public.nexita_profiles from public, anon, authenticated;
grant select, insert, update on public.nexita_profiles to authenticated;
create policy own_profile on public.nexita_profiles for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('nexita-avatars','nexita-avatars',false,524288,array['image/jpeg']);
create policy own_nexita_avatar on storage.objects for all to authenticated
  using (bucket_id='nexita-avatars' and split_part(name,'/',1)=(select auth.uid())::text)
  with check (bucket_id='nexita-avatars' and split_part(name,'/',1)=(select auth.uid())::text);
commit;
