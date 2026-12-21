-- Run this script in Supabase Dashboard > SQL Editor.

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  guest_name text not null
    check (char_length(trim(guest_name)) between 2 and 120),

  email text not null
    check (char_length(trim(email)) between 5 and 254),

  attendance text not null
    check (attendance in ('Joyfully accepts', 'Regretfully declines')),

  guest_count integer not null
    check (guest_count between 1 and 4),

  message text
    check (message is null or char_length(message) <= 1000)
);

alter table public.rsvps enable row level security;

revoke all on table public.rsvps from anon, authenticated;
grant insert on table public.rsvps to anon, authenticated;

drop policy if exists "Guests can submit an RSVP" on public.rsvps;

create policy "Guests can submit an RSVP"
on public.rsvps
for insert
to anon, authenticated
with check (
  char_length(trim(guest_name)) between 2 and 120
  and char_length(trim(email)) between 5 and 254
  and attendance in ('Joyfully accepts', 'Regretfully declines')
  and guest_count between 1 and 4
  and (message is null or char_length(message) <= 1000)
);
