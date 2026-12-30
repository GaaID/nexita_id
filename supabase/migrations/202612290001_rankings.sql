begin;
alter table public.nexita_profiles add column ranked boolean not null default false;

create function public.nexita_rankings()
returns table(display_name text, username text, avatar text, xp bigint)
language sql stable security definer set search_path = ''
as $$
  select p.display_name, p.username,
         case when p.avatar in ('mars','bumi','saturnus','neptunus') then p.avatar end,
         case when g.progress->>'x' ~ '^[0-9]{1,15}$' then (g.progress->>'x')::bigint else 0 end as xp
  from public.nexita_profiles p
  left join public.nexita_progress g on g.user_id = p.user_id
  where p.ranked
  order by xp desc, lower(p.username)
  limit 100
$$;
revoke all on function public.nexita_rankings() from public;
grant execute on function public.nexita_rankings() to anon, authenticated;
commit;
