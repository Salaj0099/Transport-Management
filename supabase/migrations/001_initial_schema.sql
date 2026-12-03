-- Enable uuid extension if not already enabled
create extension if not exists "uuid-ossp";

-- Companies table
create table "companies" (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  type text not null check (type in ('construction', 'petrol_station', 'other')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Vehicles table
create table "vehicles" (
  id uuid primary key default uuid_generate_v4(),
  registration_no text not null,
  company_id uuid references companies(id) on delete cascade,
  make text not null,
  model text not null,
  year integer not null,
  chassis_no text not null,
  engine_no text not null,
  status text default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Bluebooks table
create table "bluebooks" (
  id uuid primary key default uuid_generate_v4(),
  vehicle_id uuid references vehicles(id) on delete cascade,
  registration_no text not null,
  issue_date date not null,
  expiry_date date not null,
  document_url text not null,
  current_owner text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Insurances table
create table "insurances" (
  id uuid primary key default uuid_generate_v4(),
  vehicle_id uuid references vehicles(id) on delete cascade,
  provider text not null,
  policy_no text not null,
  coverage_type text not null check (coverage_type in ('third_party', 'comprehensive')),
  start_date date not null,
  end_date date not null,
  document_url text not null,
  status text default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Guarantees table
create table "guarantees" (
  id uuid primary key default uuid_generate_v4(),
  vehicle_id uuid references vehicles(id) on delete cascade,
  provider text not null,
  type text not null check (type in ('standard', 'extended')),
  start_date date not null,
  end_date date not null,
  document_url text not null,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Reminders table
create table "reminders" (
  id uuid primary key default uuid_generate_v4(),
  vehicle_id uuid references vehicles(id) on delete cascade,
  type text not null check (type in ('bluebook_renewal', 'insurance_expiry', 'guarantee_expiry')),
  due_date date not null,
  notified boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Indexes for performance
create index idx_vehicles_company_id on vehicles(company_id);
create index idx_bluebooks_vehicle_id on bluebooks(vehicle_id);
create index idx_insurances_vehicle_id on insurances(vehicle_id);
create index idx_guarantees_vehicle_id on guarantees(vehicle_id);
create index idx_reminders_vehicle_id on reminders(vehicle_id);
create index idx_reminders_due_date on reminders(due_date);

-- RLS policies
alter table companies enable row level security;
alter table vehicles enable row level security;
alter table bluebooks enable row level security;
alter table insurances enable row level security;
alter table guarantees enable row level security;
alter table reminders enable row level security;

-- Policies for authenticated users
create policy "Users can view all companies" on companies
  for select using (auth.role() = 'authenticated');

create policy "Users can view all vehicles" on vehicles
  for select using (auth.role() = 'authenticated');

create policy "Users can view all bluebooks" on bluebooks
  for select using (auth.role() = 'authenticated');

create policy "Users can view all insurances" on insurances
  for select using (auth.role() = 'authenticated');

create policy "Users can view all guarantees" on guarantees
  for select using (auth.role() = 'authenticated');

create policy "Users can view all reminders" on reminders
  for select using (auth.role() = 'authenticated');