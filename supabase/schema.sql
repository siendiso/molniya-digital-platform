-- Molniya Digital Platform: initial Supabase schema
-- Apply this file in Supabase SQL Editor after creating a project.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now()
);
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  starts_at date,
  location text,
  status text not null default 'draft' check (status in ('draft', 'published', 'finished')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  unique (event_id, user_id)
);
create table if not exists public.volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  email text not null,
  message text,
  status text not null default 'new' check (status in ('new', 'reviewing', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);
create table if not exists public.partner_requests (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text not null,
  email text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewing', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.events enable row level security;
alter table public.registrations enable row level security;
alter table public.volunteer_applications enable row level security;
alter table public.partner_requests enable row level security;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

drop policy if exists "Own profile read" on public.profiles;
create policy "Own profile read" on public.profiles
for select to authenticated using (id = auth.uid());

drop policy if exists "Published events are public" on public.events;
create policy "Published events are public" on public.events
for select using (status = 'published' or exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
));
drop policy if exists "Admins manage events" on public.events;
create policy "Admins manage events" on public.events
for all to authenticated using (exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
)) with check (exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
));

drop policy if exists "Members create own registrations" on public.registrations;
create policy "Members create own registrations" on public.registrations
for insert to authenticated with check (
  user_id = auth.uid()
  and exists (
    select 1 from public.events e
    where e.id = event_id and e.status = 'published'
  )
);
drop policy if exists "Members view own registrations" on public.registrations;
create policy "Members view own registrations" on public.registrations
for select to authenticated using (user_id = auth.uid() or exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
));
drop policy if exists "Admins manage registrations" on public.registrations;
create policy "Admins manage registrations" on public.registrations
for all to authenticated using (exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
)) with check (exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
));

drop policy if exists "Public can submit volunteer applications" on public.volunteer_applications;
create policy "Public can submit volunteer applications" on public.volunteer_applications
for insert to anon, authenticated with check (true);
drop policy if exists "Admins manage volunteer applications" on public.volunteer_applications;
create policy "Admins manage volunteer applications" on public.volunteer_applications
for all to authenticated using (exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
)) with check (exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
));

drop policy if exists "Public can submit partner requests" on public.partner_requests;
create policy "Public can submit partner requests" on public.partner_requests
for insert to anon, authenticated with check (true);
drop policy if exists "Admins manage partner requests" on public.partner_requests;
create policy "Admins manage partner requests" on public.partner_requests
for all to authenticated using (exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
)) with check (exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
));

-- After signing up, promote the first administrator manually:
-- update public.profiles set role = 'admin' where id = 'AUTH_USER_UUID';
