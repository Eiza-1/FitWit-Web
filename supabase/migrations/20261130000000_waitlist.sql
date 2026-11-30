-- Marketing waitlist. Lives in its own Supabase project, separate from the FitWit mobile database.

create table public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) between 3 and 254),
  normalized_email text not null check (normalized_email = lower(normalized_email)),
  first_name text check (char_length(first_name) <= 80),
  preferred_platform text check (preferred_platform in ('ios', 'android', 'both')),
  country text check (char_length(country) <= 80),
  source text check (char_length(source) <= 40),
  referral_code text check (char_length(referral_code) <= 40),
  consent_version text not null,
  consent_timestamp timestamptz not null,
  marketing_consent boolean not null default false,
  status text not null default 'waiting' check (status in ('waiting', 'invited', 'joined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint waitlist_signups_normalized_email_key unique (normalized_email)
);

create index waitlist_signups_created_at_idx on public.waitlist_signups (created_at);

create function public.set_updated_at() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger waitlist_signups_updated_at
before update on public.waitlist_signups
for each row execute function public.set_updated_at();

-- Shared rate-limit counters. Keys are HMAC hashes; no raw IP address or email is stored.
create table public.rate_limits (
  key text primary key check (char_length(key) <= 200),
  window_started_at timestamptz not null default now(),
  hits integer not null default 1
);

create function public.consume_rate_limit(p_key text, p_limit integer, p_window_seconds integer)
returns boolean
language sql
set search_path = ''
as $$
  insert into public.rate_limits as r (key)
  values (p_key)
  on conflict (key) do update set
    hits = case
      when r.window_started_at < now() - make_interval(secs => p_window_seconds) then 1
      else r.hits + 1
    end,
    window_started_at = case
      when r.window_started_at < now() - make_interval(secs => p_window_seconds) then now()
      else r.window_started_at
    end
  returning hits <= p_limit;
$$;

-- Retention: registrations that never became accounts go after 24 months, counters after two days.
-- Schedule with pg_cron once the owner approves the retention period (see README).
create function public.purge_expired_records()
returns void
language sql
set search_path = ''
as $$
  delete from public.waitlist_signups
  where created_at < now() - interval '24 months' and status <> 'joined';
  delete from public.rate_limits where window_started_at < now() - interval '2 days';
$$;

-- Private by default: RLS on with no policies, and no grants to browser-facing roles.
alter table public.waitlist_signups enable row level security;
alter table public.rate_limits enable row level security;

revoke all on public.waitlist_signups, public.rate_limits from public, anon, authenticated;
revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.consume_rate_limit(text, integer, integer) from public, anon, authenticated;
revoke all on function public.purge_expired_records() from public, anon, authenticated;

grant select, insert, update, delete on public.waitlist_signups, public.rate_limits to service_role;
grant execute on function public.consume_rate_limit(text, integer, integer) to service_role;
grant execute on function public.purge_expired_records() to service_role;
