-- Trips table
create table if not exists trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  flight_number text,
  flight_date date,
  origin_iata text not null,
  dest_iata text not null,
  origin_tz text not null,
  dest_tz text not null,
  origin_lat double precision not null,
  origin_lon double precision not null,
  dest_lat double precision not null,
  dest_lon double precision not null,
  departure_utc timestamptz not null,
  arrival_utc timestamptz not null,
  habitual_bed_local text not null,
  habitual_wake_local text not null,
  chronotype_offset_minutes integer not null default 0,
  plan_cache jsonb
);

alter table trips enable row level security;

create policy "Users can only see their own trips"
  on trips for select
  using (auth.uid() = user_id);

create policy "Users can insert their own trips"
  on trips for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own trips"
  on trips for update
  using (auth.uid() = user_id);

create policy "Users can delete their own trips"
  on trips for delete
  using (auth.uid() = user_id);
