
-- Roles enum + table
create type public.app_role as enum ('user', 'owner', 'admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

-- Venues
create table public.venues (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  name text not null,
  slug text unique not null,
  location text not null,
  category text not null,
  price integer not null,
  capacity integer not null,
  rating numeric(2,1) not null default 4.5,
  reviews integer not null default 0,
  image text not null,
  badge text,
  pills text[] not null default '{}',
  description text not null,
  created_at timestamptz not null default now()
);

-- Bookings
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  venue_id uuid not null references public.venues(id) on delete cascade,
  event_date date not null,
  start_time text not null,
  end_time text not null,
  guests integer not null,
  total_price integer not null,
  status text not null default 'Pending',
  notes text,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.venues enable row level security;
alter table public.bookings enable row level security;

-- Profiles policies
create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- user_roles policies
create policy "Users view own roles" on public.user_roles for select using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "Admins manage roles" on public.user_roles for all using (public.has_role(auth.uid(), 'admin'));

-- Venues policies
create policy "Anyone can view venues" on public.venues for select using (true);
create policy "Owners insert their venues" on public.venues for insert with check (auth.uid() = owner_id and (public.has_role(auth.uid(), 'owner') or public.has_role(auth.uid(), 'admin')));
create policy "Owners update their venues" on public.venues for update using (auth.uid() = owner_id or public.has_role(auth.uid(), 'admin'));
create policy "Owners delete their venues" on public.venues for delete using (auth.uid() = owner_id or public.has_role(auth.uid(), 'admin'));

-- Bookings policies
create policy "Users view own bookings" on public.bookings for select using (
  auth.uid() = user_id
  or public.has_role(auth.uid(), 'admin')
  or exists (select 1 from public.venues v where v.id = bookings.venue_id and v.owner_id = auth.uid())
);
create policy "Users create own bookings" on public.bookings for insert with check (auth.uid() = user_id);
create policy "Users update own bookings or owner/admin" on public.bookings for update using (
  auth.uid() = user_id
  or public.has_role(auth.uid(), 'admin')
  or exists (select 1 from public.venues v where v.id = bookings.venue_id and v.owner_id = auth.uid())
);

-- Trigger: create profile + default role on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)));
  insert into public.user_roles (user_id, role)
  values (new.id, coalesce((new.raw_user_meta_data->>'role')::app_role, 'user'));
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();
