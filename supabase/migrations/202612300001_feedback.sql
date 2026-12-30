begin;

create table if not exists public.nexita_feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  category text not null check (category in ('idea','bug','critique','praise')),
  message text not null check (char_length(message) between 1 and 1000 and message ~ '[^[:space:]]')
);
create index if not exists nexita_feedback_recent on public.nexita_feedback(created_at desc);

-- Keep the temporary browser identifier separate from anonymous feedback.
create table if not exists public.nexita_feedback_limits (
  sender text primary key,
  expires_at timestamptz not null
);
create index if not exists nexita_feedback_expiry on public.nexita_feedback_limits(expires_at);
alter table public.nexita_feedback enable row level security;
alter table public.nexita_feedback_limits enable row level security;
revoke all on public.nexita_feedback, public.nexita_feedback_limits from public, anon, authenticated;

create or replace function public.submit_nexita_feedback(p_category text, p_message text, p_guest uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  sender_key text;
begin
  if (uid is null) <> (p_guest is not null) then return 'session_changed'; end if;
  if p_category is null or p_category not in ('idea','bug','critique','praise')
     or p_message is null or char_length(p_message) not between 1 and 1000
     or p_message !~ '[^[:space:]]' then return 'invalid'; end if;

  sender_key := case when uid is null then 'guest-' || p_guest else 'user-' || uid end;
  delete from public.nexita_feedback_limits where expires_at <= now();
  insert into public.nexita_feedback_limits(sender,expires_at)
    values(sender_key,now()+interval '60 seconds') on conflict do nothing;
  if not found then return 'limited'; end if;

  insert into public.nexita_feedback(user_id,category,message)
    values(uid,p_category,btrim(p_message));
  return 'sent';
end;
$$;
revoke all on function public.submit_nexita_feedback(text,text,uuid) from public, anon, authenticated;
grant execute on function public.submit_nexita_feedback(text,text,uuid) to anon, authenticated;

commit;
