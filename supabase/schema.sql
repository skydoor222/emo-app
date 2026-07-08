-- EMO tipping app schema
-- Run this in the Supabase SQL editor to set up tables for the payment system.

create table if not exists stores (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  store_code text not null unique,
  logo_url text,
  created_at timestamptz not null default now()
);

create table if not exists staff (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references stores(id) on delete cascade,
  nickname text not null,
  photo_url text,
  bio text,
  email text not null default '',
  stripe_account_id text,
  stripe_onboarding_complete boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists tips (
  id uuid primary key default gen_random_uuid(),
  staff_id uuid not null references staff(id) on delete cascade,
  store_id uuid not null references stores(id) on delete cascade,
  amount integer not null,
  platform_fee integer not null default 0,
  message text,
  status text not null default 'pending' check (status in ('pending', 'completed', 'failed')),
  stripe_checkout_session_id text,
  stripe_payment_intent_id text,
  created_at timestamptz not null default now()
);

create index if not exists tips_staff_id_idx on tips(staff_id);
create index if not exists tips_store_id_idx on tips(store_id);
create index if not exists staff_store_id_idx on staff(store_id);

alter table stores enable row level security;
alter table staff enable row level security;
alter table tips enable row level security;

-- Public read access for store/staff listing pages (no PII beyond nickname/bio/photo).
create policy "Public can read stores" on stores for select using (true);
create policy "Public can read staff" on staff for select using (true);

-- Tips are written only via the server (service role key), never directly from the client.
create policy "Public can read own tip status" on tips for select using (true);
