-- Migration: Create profiles table for User Authentication & Role Management (PROJ-1)
-- This table stores user profile data linked to Supabase auth.users.

-- 1. Create profiles table
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('admin', 'accountant', 'client')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Index on role for filtered queries (e.g. list all accountants)
create index idx_profiles_role on public.profiles (role);

-- 3. Enable Row Level Security
alter table public.profiles enable row level security;

-- 4. RLS Policies

-- Admins can read all profiles
create policy "Admins can select all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Users can read their own profile (for useAuth hook)
create policy "Users can select own profile"
  on public.profiles for select
  using (id = auth.uid());

-- Admins can insert profiles
create policy "Admins can insert profiles"
  on public.profiles for insert
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Admins can update any profile
create policy "Admins can update profiles"
  on public.profiles for update
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- No DELETE policy: users are deactivated (is_active = false), never deleted from profiles.

-- 5. Trigger: auto-create a profile row when a new auth user is created
--    Default role is 'accountant'. Admins can change it afterward.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'role', 'accountant')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
