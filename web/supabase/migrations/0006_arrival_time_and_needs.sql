-- 1. Weekend groups say what time they will arrive.
-- 2. A list of items people can donate (Soup Kitchen and STEP), kept up to date by staff.
-- Run this in the Supabase SQL editor BEFORE the matching code goes live.
-- It is safe to run while the older code is still live.

-- ---------- 1. Arrival time ----------

alter table weekend_dates add column if not exists arrival_time time;

drop function if exists submit_volunteer(text, text, text, text, text, text, text[], text[], text, text, date, text, integer);

create or replace function submit_volunteer(
  p_email text,
  p_first_name text,
  p_last_name text,
  p_phone text,
  p_address text,
  p_age_group text,
  p_availability text[],
  p_skills text[],
  p_notes text,
  p_program text,
  p_weekend_date date,
  p_group_name text,
  p_group_size integer,
  -- default null: the older site code (which doesn't send it) keeps working until the new code is live
  p_arrival_time time default null
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_person_id uuid;
begin
  if p_program = 'weekend_group' then
    perform 1 from weekend_dates
      where day = p_weekend_date
        and booked_person_id is null
        and day > (now() at time zone 'America/New_York')::date
      for update;
    if not found then
      raise exception 'date_taken';
    end if;
  end if;

  v_person_id := upsert_person(p_email, p_first_name, p_last_name, p_phone, p_address, null, p_age_group);

  insert into volunteers (person_id, availability, skills, notes, program)
  values (v_person_id, coalesce(p_availability, '{}'), coalesce(p_skills, '{}'), nullif(trim(p_notes), ''), p_program)
  on conflict (person_id) do update set
    availability = excluded.availability,
    skills = excluded.skills,
    notes = coalesce(excluded.notes, volunteers.notes),
    program = excluded.program,
    active = true,
    updated_at = now();

  if p_program = 'weekend_group' then
    update weekend_dates
      set booked_person_id = v_person_id,
          group_name = nullif(trim(p_group_name), ''),
          group_size = p_group_size,
          arrival_time = p_arrival_time,
          booked_at = now()
      where day = p_weekend_date;
  end if;

  return v_person_id;
end;
$$;

revoke execute on function submit_volunteer(text, text, text, text, text, text, text[], text[], text, text, date, text, integer, time) from public, anon, authenticated;
grant execute on function submit_volunteer(text, text, text, text, text, text, text[], text[], text, text, date, text, integer, time) to service_role;

-- ---------- 2. Items we need ----------

create table if not exists current_needs (
  id uuid primary key default gen_random_uuid(),
  program text not null check (program in ('kitchen', 'step')),
  item text not null check (length(trim(item)) between 1 and 200),
  -- Shown first, with a "Most needed" tag
  urgent boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists current_needs_program_idx on current_needs (program, urgent desc, created_at);

-- Only the server (secret key) reads and changes this list
alter table current_needs enable row level security;
revoke all on current_needs from anon, authenticated;
