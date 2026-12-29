create table if not exists public.tracker_profiles (
  user_id uuid not null references auth.users(id) on delete cascade,
  profile_key text not null check (profile_key in ('p1', 'p2', 'p3', 'p4')),
  name text not null check (char_length(name) between 1 and 20),
  pin_hash text,
  updated_at timestamptz not null default now(),
  primary key (user_id, profile_key)
);

create table if not exists public.tracker_account_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  scope text not null check (scope in ('global', 'p1', 'p2', 'p3', 'p4')),
  entry_id text not null,
  value jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, scope, entry_id)
);

create table if not exists public.tracker_activity (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  profile_key text not null check (profile_key in ('p1', 'p2', 'p3', 'p4')),
  entry_id text not null,
  completed boolean not null,
  changed_at timestamptz not null default now()
);

create index if not exists tracker_activity_user_profile_time
  on public.tracker_activity (user_id, profile_key, changed_at desc);

create table if not exists public.tracker_pin_attempts (
  user_id uuid not null references auth.users(id) on delete cascade,
  profile_key text not null check (profile_key in ('p1', 'p2', 'p3', 'p4')),
  failed_count integer not null default 0,
  blocked_until timestamptz,
  primary key (user_id, profile_key)
);

alter table public.tracker_profiles enable row level security;
alter table public.tracker_account_state enable row level security;
alter table public.tracker_activity enable row level security;
alter table public.tracker_pin_attempts enable row level security;

revoke all on public.tracker_profiles, public.tracker_account_state,
  public.tracker_activity, public.tracker_pin_attempts from anon, authenticated;
grant all on public.tracker_profiles, public.tracker_account_state,
  public.tracker_activity, public.tracker_pin_attempts to service_role;
grant usage, select on sequence public.tracker_activity_id_seq to service_role;

create or replace function public.register_tracker_pin_failure(
  p_user_id uuid,
  p_profile_key text
)
returns void
language sql
security definer
set search_path = public
as $$
  insert into public.tracker_pin_attempts (user_id, profile_key, failed_count, blocked_until)
  values (p_user_id, p_profile_key, 1, null)
  on conflict (user_id, profile_key) do update
  set failed_count = case
        when tracker_pin_attempts.blocked_until is not null
          and tracker_pin_attempts.blocked_until <= now() then 1
        else tracker_pin_attempts.failed_count + 1
      end,
      blocked_until = case
        when (case
          when tracker_pin_attempts.blocked_until is not null
            and tracker_pin_attempts.blocked_until <= now() then 1
          else tracker_pin_attempts.failed_count + 1
        end) >= 5 then now() + interval '15 minutes'
        else null
      end;
$$;

revoke all on function public.register_tracker_pin_failure(uuid, text) from public, anon, authenticated;
grant execute on function public.register_tracker_pin_failure(uuid, text) to service_role;

create or replace function public.save_tracker_entry(
  p_user_id uuid,
  p_scope text,
  p_entry_id text,
  p_value jsonb,
  p_profile_key text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  previous_value jsonb;
begin
  perform pg_advisory_xact_lock(hashtextextended(
    concat_ws(':', p_user_id::text, p_scope, p_entry_id), 0
  ));

  select value into previous_value
  from public.tracker_account_state
  where user_id = p_user_id and scope = p_scope and entry_id = p_entry_id
  for update;

  insert into public.tracker_account_state (user_id, scope, entry_id, value)
  values (p_user_id, p_scope, p_entry_id, p_value)
  on conflict (user_id, scope, entry_id) do update
  set value = excluded.value, updated_at = now();

  if p_scope <> 'global'
    and p_value ? 'done'
    and (previous_value->>'done') is distinct from (p_value->>'done') then
    insert into public.tracker_activity (user_id, profile_key, entry_id, completed)
    values (p_user_id, p_profile_key, p_entry_id, (p_value->>'done')::boolean);
  end if;
end;
$$;

revoke all on function public.save_tracker_entry(uuid, text, text, jsonb, text) from public, anon, authenticated;
grant execute on function public.save_tracker_entry(uuid, text, text, jsonb, text) to service_role;
