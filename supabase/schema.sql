-- Al-Buradi Law — appointment booking schema.
-- Run this once in the Supabase SQL editor (Project → SQL Editor → New query).
-- All access happens server-side via the service-role key (Next.js Server
-- Actions), so RLS is enabled with zero policies: default-deny for anon/authenticated,
-- and the service role bypasses RLS entirely. This is defense-in-depth in case a
-- browser-side Supabase client is ever introduced later.

create extension if not exists "pgcrypto";

-- One row per bookable service. Mirrors Sanity `service` documents by slug —
-- kept as a loose cross-system reference (not a foreign key) since Sanity and
-- Postgres are separate systems.
create table services_lookup (
  id uuid primary key default gen_random_uuid(),
  sanity_service_id text,
  slug text unique not null,
  duration_minutes int not null default 30,
  is_active boolean not null default true
);

alter table services_lookup enable row level security;

-- Weekly recurring availability. One row per day of week (0 = Sunday, matching
-- the Saudi work week), is_closed = true for weekend days.
create table business_hours (
  id uuid primary key default gen_random_uuid(),
  day_of_week smallint not null check (day_of_week between 0 and 6),
  start_time time not null,
  end_time time not null,
  is_closed boolean not null default false,
  unique (day_of_week)
);

alter table business_hours enable row level security;

-- One-off closures (holidays, staff leave) that override business_hours for a
-- specific date.
create table blocked_dates (
  id uuid primary key default gen_random_uuid(),
  date date not null unique,
  reason text
);

alter table blocked_dates enable row level security;

-- Confirmed appointments. The unique constraint on (appointment_date, start_time)
-- is the actual double-booking gatekeeper: two concurrent booking attempts for
-- the same slot will race at the database level, and exactly one insert wins.
create table appointments (
  id uuid primary key default gen_random_uuid(),
  service_slug text not null references services_lookup(slug),
  appointment_date date not null,
  start_time time not null,
  end_time time not null,
  client_name text not null,
  client_phone text not null,
  client_email text,
  notes text,
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  constraint appointments_slot_unique unique (appointment_date, start_time)
);

alter table appointments enable row level security;

create index appointments_date_idx on appointments (appointment_date);

-- ─── Seed data ──────────────────────────────────────────────────────────────
-- Business hours: Sunday–Thursday 09:00–17:00, Friday/Saturday closed
-- (standard Saudi work week). Adjust to the firm's real hours before launch.
insert into business_hours (day_of_week, start_time, end_time, is_closed) values
  (0, '09:00', '17:00', false), -- Sunday
  (1, '09:00', '17:00', false), -- Monday
  (2, '09:00', '17:00', false), -- Tuesday
  (3, '09:00', '17:00', false), -- Wednesday
  (4, '09:00', '17:00', false), -- Thursday
  (5, '09:00', '17:00', true),  -- Friday (closed)
  (6, '09:00', '17:00', true);  -- Saturday (closed)

-- Services: mirrors the 6 services seeded in Sanity (src/sanity/schemaTypes/service.ts
-- slugs). 30-minute default consultation slots — adjust per service if needed.
insert into services_lookup (slug, duration_minutes) values
  ('commercial-law', 30),
  ('personal-status', 30),
  ('real-estate', 30),
  ('litigation', 30),
  ('labor-law', 30),
  ('intellectual-property', 30);
