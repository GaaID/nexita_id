create table public.nexita_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null check (jsonb_typeof(progress) = 'object' and octet_length(progress::text) <= 65536),
  revision bigint not null default 1 check (revision > 0)
);
alter table public.nexita_progress enable row level security;
revoke all on public.nexita_progress from anon, authenticated, public;
grant select, insert, update(progress, revision) on public.nexita_progress to authenticated;
create policy own_progress on public.nexita_progress for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
