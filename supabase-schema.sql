-- Run this in Supabase SQL Editor before connecting the website.
create extension if not exists pgcrypto;

create table if not exists public.lost_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  item_type text not null,
  lost_location text not null,
  lost_at text,
  contact_name text not null,
  contact_identifier text not null,
  contact_phone text not null,
  status text not null default 'pending' check (status in ('pending','reviewing','found','returned','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.found_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  item_name text not null,
  found_location text not null,
  finder_name text not null,
  finder_contact text not null,
  status text not null default 'pending' check (status in ('pending','reviewing','claimed','returned','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.claims (
  id uuid primary key default gen_random_uuid(),
  report_id uuid,
  user_id uuid references auth.users(id) on delete set null,
  claimant_name text not null,
  student_id text not null,
  contact text not null,
  identifying_details text not null,
  status text not null default 'pending' check (status in ('pending','reviewing','approved','rejected','completed')),
  created_at timestamptz not null default now()
);

alter table public.lost_reports enable row level security;
alter table public.found_reports enable row level security;
alter table public.claims enable row level security;

create policy "anyone can create lost reports" on public.lost_reports for insert with check (true);
create policy "anyone can create found reports" on public.found_reports for insert with check (true);
create policy "anyone can create claims" on public.claims for insert with check (true);
create policy "users can view their lost reports" on public.lost_reports for select using (auth.uid() = user_id);
create policy "users can view their found reports" on public.found_reports for select using (auth.uid() = user_id);
create policy "users can view their claims" on public.claims for select using (auth.uid() = user_id);
