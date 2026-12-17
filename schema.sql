-- CodeCraft Academy — Supabase schema
-- Run in Supabase SQL Editor
create extension if not exists "pgcrypto";
create table if not exists courses (
  id text primary key,
  slug text unique not null,
  title text not null,
  description text not null,
  price_usd numeric not null default 12,
  difficulty text not null,
  skills text[] default '{}',
  created_at timestamptz default now()
);
create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text,
  created_at timestamptz default now()
);
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id),
  course_id text references courses(id),
  reference text unique not null,
  currency text not null,
  amount_minor integer not null,
  amount_usd numeric not null default 12,
  status text not null default 'pending',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id),
  reference text unique not null,
  provider text default 'paystack',
  status text not null default 'pending',
  currency text not null,
  amount_minor integer not null,
  paystack_response jsonb,
  verified_at timestamptz,
  created_at timestamptz default now()
);
create table if not exists enrollments (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id),
  course_id text references courses(id),
  order_id uuid references orders(id),
  access_granted boolean default false,
  progress integer default 0,
  created_at timestamptz default now(),
  unique(customer_id, course_id)
);
-- Seed courses
insert into courses (id, slug, title, description, price_usd, difficulty, skills) values
('html-css','html-css-fundamentals','HTML & CSS Fundamentals','Learn website structure, HTML elements and CSS styling. Build your first responsive webpage.',12,'Beginner', ARRAY['HTML5','CSS3','Responsive Layout','Flexbox','Grid']),
('js','javascript-for-beginners','JavaScript for Beginners','Learn programming fundamentals: variables, functions, conditions and events. Add interactive features to websites.',12,'Beginner', ARRAY['JavaScript','DOM','Events','Logic']),
('complete','complete-website-development','Complete Website Development','Combine HTML, CSS and JavaScript. Build responsive websites from scratch and finish a practical portfolio project.',12,'Beginner to Intermediate', ARRAY['HTML','CSS','JavaScript','Portfolio Project'])
on conflict (id) do nothing;
-- RLS: keep tables locked down. Only service_role (server) writes. Enable RLS:
alter table courses enable row level security;
alter table customers enable row level security;
alter table orders enable row level security;
alter table payments enable row level security;
alter table enrollments enable row level security;
-- Public read for courses only:
create policy "public read courses" on courses for select using (true);
-- All other tables: no public policy = only service_role via server routes can access.
