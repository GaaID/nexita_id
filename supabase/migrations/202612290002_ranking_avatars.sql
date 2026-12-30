begin;

create or replace function public.nexita_rankings()
returns table(display_name text, username text, avatar text, xp bigint)
language sql stable security definer set search_path = ''
as $$
  select p.display_name, p.username,
         case
           when p.avatar ~ '^[a-f0-9-]{36}[.]jpg$' then p.user_id::text || '/' || p.avatar
           when p.avatar in ('mars','bumi','saturnus','neptunus') then p.avatar
           else 'bumi'
         end,
         case when g.progress->>'x' ~ '^[0-9]{1,15}$' then (g.progress->>'x')::bigint else 0 end as xp
  from public.nexita_profiles p
  left join public.nexita_progress g on g.user_id = p.user_id
  where p.ranked
  order by xp desc, lower(p.username)
  limit 100
$$;

-- Only the current photo of a listed participant is readable by other users.
drop policy if exists read_ranked_avatars on storage.objects;
create policy read_ranked_avatars on storage.objects for select to anon, authenticated
  using (
    bucket_id = 'nexita-avatars'
    and name like '%/%.jpg'
    and name in (select r.avatar from public.nexita_rankings() r)
  );

commit;
