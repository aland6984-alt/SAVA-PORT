-- SAVA Technical Institute Portal — Step 1: core auth + roles foundation
-- Run this in the Supabase SQL editor (or `supabase db push`) on a fresh project.

-- ---------------------------------------------------------------------------
-- Roles
-- ---------------------------------------------------------------------------
-- Role is intentionally NOT a column on profiles. Keeping it in its own
-- table with its own RLS policies means a user can never grant themselves
-- a higher role by updating their own profile row.
create type public.app_role as enum ('super_admin', 'admin', 'teacher', 'student');

create table public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role public.app_role not null default 'student',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  department text,
  year text check (year in ('1', '2')),
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Helper functions (security definer so RLS policies can call them without
-- recursing into the tables they protect)
-- ---------------------------------------------------------------------------
create function public.has_role(check_user_id uuid, check_role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = check_user_id and role = check_role
  );
$$;

create function public.current_role()
returns public.app_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.user_roles where user_id = auth.uid();
$$;

create function public.is_admin_or_above(check_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = check_user_id and role in ('admin', 'super_admin')
  );
$$;

-- ---------------------------------------------------------------------------
-- New-user bootstrap: every signup gets a profile row + a role row.
-- Public signup can only become 'student' or 'teacher' — 'admin' and
-- 'super_admin' must be granted later by an existing admin.
-- ---------------------------------------------------------------------------
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text := new.raw_user_meta_data ->> 'role';
  safe_role public.app_role;
begin
  if requested_role in ('teacher', 'student') then
    safe_role := requested_role::public.app_role;
  else
    safe_role := 'student';
  end if;

  insert into public.profiles (id, full_name, department, year)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'department',
    new.raw_user_meta_data ->> 'year'
  );

  insert into public.user_roles (user_id, role)
  values (new.id, safe_role);

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- keep updated_at fresh
create function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger user_roles_set_updated_at
  before update on public.user_roles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;

-- profiles: everyone can read their own row; admins/super_admins can read all
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin_or_above(auth.uid()));

-- profiles: users can update their own row (role lives elsewhere, so this
-- can't be used to self-promote). Admins/super_admins can update anyone.
create policy "profiles_update_own_or_admin"
  on public.profiles for update
  using (id = auth.uid() or public.is_admin_or_above(auth.uid()));

-- profiles: admins/super_admins can create profiles directly (e.g. creating
-- a teacher account from the admin dashboard instead of public signup)
create policy "profiles_insert_admin"
  on public.profiles for insert
  with check (public.is_admin_or_above(auth.uid()));

-- user_roles: everyone can read their own role; admins/super_admins read all
create policy "user_roles_select_own_or_admin"
  on public.user_roles for select
  using (user_id = auth.uid() or public.is_admin_or_above(auth.uid()));

-- user_roles: super_admins can change any role. Admins may only manage
-- student/teacher rows, and can only assign student/teacher roles — they
-- can never create or modify an admin/super_admin.
create policy "user_roles_update_role_managers"
  on public.user_roles for update
  using (
    public.has_role(auth.uid(), 'super_admin')
    or (public.has_role(auth.uid(), 'admin') and role in ('student', 'teacher'))
  )
  with check (
    public.has_role(auth.uid(), 'super_admin')
    or (public.has_role(auth.uid(), 'admin') and role in ('student', 'teacher'))
  );

create policy "user_roles_insert_role_managers"
  on public.user_roles for insert
  with check (
    public.has_role(auth.uid(), 'super_admin')
    or (public.has_role(auth.uid(), 'admin') and role in ('student', 'teacher'))
  );

create policy "user_roles_delete_role_managers"
  on public.user_roles for delete
  using (
    public.has_role(auth.uid(), 'super_admin')
    or (public.has_role(auth.uid(), 'admin') and role in ('student', 'teacher'))
  );
