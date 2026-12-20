-- Cross-device public booking & email-matched student linking RPCs
-- Enables concurrent bookings from any phone/browser and linking by registered email.

create or replace function public.submit_public_booking_request(
  p_program_slug text,
  p_full_name text,
  p_email text,
  p_phone text,
  p_requested_date date,
  p_requested_time time,
  p_requested_timezone text default 'Africa/Casablanca',
  p_reference text default null
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_program_id uuid;
  v_clean_name text;
  v_clean_email text;
  v_clean_phone text;
  v_clean_tz text;
  v_ref text;
begin
  v_clean_name := left(trim(coalesce(p_full_name, '')), 120);
  v_clean_email := left(lower(trim(coalesce(p_email, ''))), 254);
  v_clean_phone := left(trim(coalesce(p_phone, '')), 32);
  v_clean_tz := coalesce(nullif(left(trim(coalesce(p_requested_timezone, '')), 80), ''), 'Africa/Casablanca');

  if char_length(v_clean_name) < 2 then
    raise exception 'Full name must be at least 2 characters.';
  end if;
  if v_clean_email !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' then
    raise exception 'Enter a valid email address.';
  end if;
  if char_length(v_clean_phone) < 5 then
    raise exception 'Enter a valid phone or WhatsApp number.';
  end if;
  if p_requested_date is null or p_requested_date < current_date then
    raise exception 'Choose today or a future date.';
  end if;
  if p_requested_time is null then
    raise exception 'Choose a valid preferred time.';
  end if;

  select id into v_program_id
  from public.programs
  where slug = lower(trim(coalesce(p_program_slug, '')))
    and active = true
  limit 1;

  if v_program_id is null then
    select id into v_program_id
    from public.programs
    where active = true
    order by case when slug = 'speaking-classes' then 0 when slug = 'day-to-day-english' then 1 else 2 end
    limit 1;
  end if;

  if v_program_id is null then
    raise exception 'No active program found.';
  end if;

  v_ref := nullif(upper(trim(coalesce(p_reference, ''))), '');
  if v_ref is null then
    v_ref := 'BR-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
  end if;

  insert into public.booking_requests (
    reference,
    program_id,
    full_name,
    email,
    phone,
    requested_date,
    requested_time,
    requested_timezone,
    status
  )
  values (
    v_ref,
    v_program_id,
    v_clean_name,
    v_clean_email,
    v_clean_phone,
    p_requested_date,
    p_requested_time,
    v_clean_tz,
    'new'
  )
  on conflict (reference) do update
    set reference = 'BR-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12))
  returning reference into v_ref;

  return v_ref;
end;
$$;

revoke all on function public.submit_public_booking_request(text, text, text, text, date, time, text, text) from public;
grant execute on function public.submit_public_booking_request(text, text, text, text, date, time, text, text) to anon, authenticated;

create or replace function public.get_my_booking_requests()
returns table (
  reference text,
  full_name text,
  email text,
  phone text,
  program_name text,
  requested_date date,
  requested_time time,
  requested_timezone text,
  status public.application_status,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_email text;
begin
  v_email := lower(trim(coalesce(auth.jwt() ->> 'email', '')));
  if v_email = '' then
    return;
  end if;

  return query
  select
    br.reference,
    br.full_name,
    br.email,
    br.phone,
    p.name as program_name,
    br.requested_date,
    br.requested_time,
    br.requested_timezone,
    br.status,
    br.created_at
  from public.booking_requests br
  join public.programs p on p.id = br.program_id
  where lower(trim(br.email)) = v_email
  order by br.created_at desc
  limit 50;
end;
$$;

revoke all on function public.get_my_booking_requests() from public, anon;
grant execute on function public.get_my_booking_requests() to authenticated;

create or replace function public.link_booking_reference(p_reference text)
returns table (
  reference text,
  program_name text,
  requested_date date,
  requested_time time,
  status public.application_status
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_email text;
  v_ref text;
  v_found_email text;
begin
  v_email := lower(trim(coalesce(auth.jwt() ->> 'email', '')));
  v_ref := upper(trim(coalesce(p_reference, '')));
  if v_email = '' then
    raise exception 'Sign in with your student account first.';
  end if;
  if v_ref = '' then
    raise exception 'Enter a booking reference.';
  end if;

  select lower(trim(br.email)) into v_found_email
  from public.booking_requests br
  where upper(trim(br.reference)) = v_ref
  limit 1;

  if v_found_email is null then
    raise exception 'Booking reference not found.';
  end if;
  if v_found_email <> v_email then
    raise exception 'This booking reference belongs to a different email address. Use the same email you registered with.';
  end if;

  return query
  select
    br.reference,
    p.name as program_name,
    br.requested_date,
    br.requested_time,
    br.status
  from public.booking_requests br
  join public.programs p on p.id = br.program_id
  where upper(trim(br.reference)) = v_ref
  limit 1;
end;
$$;

revoke all on function public.link_booking_reference(text) from public, anon;
grant execute on function public.link_booking_reference(text) to authenticated;
