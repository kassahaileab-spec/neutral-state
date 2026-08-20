-- ============================================================
-- Neutral State — Supabase schema
-- Run this in the Supabase SQL editor to set up the production
-- tables used by the storefront API routes.
-- ============================================================

-- Newsletter subscribers --------------------------------------
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;

create policy "Anyone can subscribe"
  on public.newsletter_subscribers for insert
  with check (true);

create policy "Admins read subscribers"
  on public.newsletter_subscribers for select
  using (auth.role() = 'authenticated');

-- Contact messages ---------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

create policy "Anyone can send a message"
  on public.contact_messages for insert
  with check (true);

create policy "Admins read messages"
  on public.contact_messages for select
  using (auth.role() = 'authenticated');

-- Orders ---------------------------------------------------------
create table if not exists public.orders (
  id text primary key,
  customer_email text not null,
  shipping_name text not null,
  shipping_address text not null,
  shipping_city text not null,
  shipping_postcode text,
  shipping_country text not null,
  items jsonb not null default '[]'::jsonb,
  shipping_method text not null default 'standard',
  discount numeric(10, 2) not null default 0,
  total numeric(10, 2) not null,
  status text not null default 'pending',
  payment_method text not null default 'stripe',
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Users read own orders"
  on public.orders for select
  using (auth.uid()::text = customer_email);

create policy "Anyone can create an order"
  on public.orders for insert
  with check (true);

create policy "Admins manage orders"
  on public.orders for all
  using (auth.role() = 'authenticated');

create index if not exists orders_customer_email_idx on public.orders (customer_email);
create index if not exists orders_created_at_idx on public.orders (created_at desc);

-- Users / profiles ----------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  first_name text,
  last_name text,
  phone text,
  reward_points integer not null default 250,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users manage own profile"
  on public.profiles for all
  using (auth.uid() = id);

-- Address book ----------------------------------------------------
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  label text,
  first_name text not null,
  last_name text not null,
  address1 text not null,
  address2 text,
  city text not null,
  postcode text,
  country text not null,
  phone text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.addresses enable row level security;

create policy "Users manage own addresses"
  on public.addresses for all
  using (auth.uid() = user_id);

create index if not exists addresses_user_id_idx on public.addresses (user_id);

-- Bonus: auto-create profile on signup ----------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, reward_points)
  values (new.id, 250)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();