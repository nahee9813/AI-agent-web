-- ==========================================================
-- EGAT Label No.5 x Click Camp 17 - Supabase Schema
-- Run this in Supabase Dashboard > SQL Editor
-- ==========================================================

-- 1) Chat sessions (groups messages per visitor)
create table if not exists public.ai_chat_sessions (
  id uuid primary key default gen_random_uuid(),
  visitor_session_id text not null unique,
  mode text not null default 'normal' check (mode in ('normal', 'kid')),
  created_at timestamptz not null default now(),
  last_active_at timestamptz not null default now()
);

-- 2) Chat messages (user + Gemini AI replies)
create table if not exists public.ai_chat_messages (
  id bigint generated always as identity primary key,
  session_id uuid not null references public.ai_chat_sessions(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  mode text not null default 'normal' check (mode in ('normal', 'kid')),
  model text,
  latency_ms integer,
  topic text,
  created_at timestamptz not null default now()
);

-- 3) Calculator usage logs (what appliances people calculate)
create table if not exists public.calculator_logs (
  id bigint generated always as identity primary key,
  visitor_session_id text,
  appliance_type text not null,
  old_watt numeric not null,
  new_watt numeric not null,
  hours_per_day numeric not null,
  electricity_rate numeric not null,
  saved_baht_per_year numeric not null,
  saved_co2_kg_per_year numeric not null,
  created_at timestamptz not null default now()
);

-- 4) Search logs (what users search on the header bar)
create table if not exists public.search_logs (
  id bigint generated always as identity primary key,
  visitor_session_id text,
  query text not null,
  results_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 5) Feedback ratings on AI answers (thumbs up / down)
create table if not exists public.ai_feedback (
  id bigint generated always as identity primary key,
  message_id bigint references public.ai_chat_messages(id) on delete cascade,
  rating smallint not null check (rating in (-1, 1)),
  comment text,
  created_at timestamptz not null default now()
);

-- 6) Certified EGAT Label No.5 Products (used by catalog & Gemini AI RAG)
create table if not exists public.products (
  id bigint generated always as identity primary key,
  name text not null unique,
  category text not null,
  brand text not null,
  stars smallint not null check (stars between 1 and 5),
  annual_cost integer not null check (annual_cost >= 0),
  created_at timestamptz not null default now()
);

-- Indexes for fast querying / analytics
create index if not exists idx_ai_chat_messages_session_created
  on public.ai_chat_messages (session_id, created_at desc);

create index if not exists idx_ai_chat_messages_mode
  on public.ai_chat_messages (mode);

create index if not exists idx_calculator_logs_appliance
  on public.calculator_logs (appliance_type, created_at desc);

create index if not exists idx_search_logs_created
  on public.search_logs (created_at desc);

create index if not exists idx_products_category_stars
  on public.products (category, stars desc);

-- ==========================================================
-- Row Level Security (RLS)
-- Backend uses SUPABASE_SERVICE_ROLE_KEY (server-side only).
-- Public anon/authenticated roles cannot read other users' chats.
-- ==========================================================
alter table public.ai_chat_sessions enable row level security;
alter table public.ai_chat_messages enable row level security;
alter table public.calculator_logs enable row level security;
alter table public.search_logs enable row level security;
alter table public.ai_feedback enable row level security;
alter table public.products enable row level security;

-- Lock down direct public table reads; allow only inserts for feedback/events if needed
-- (server.js uses service_role key which safely bypasses RLS on the backend)
create policy "Allow anon insert feedback"
  on public.ai_feedback
  for insert
  to anon
  with check (rating in (-1, 1));

-- Products catalog is public read-only
create policy "Allow public read products"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- Seed sample products
insert into public.products (name, category, brand, stars, annual_cost) values
  ('CoolPro Inverter 12,000 BTU', 'เครื่องปรับอากาศ', 'CoolPro', 5, 4250),
  ('GreenAir EcoSmart 18,000 BTU', 'เครื่องปรับอากาศ', 'GreenAir', 5, 6180),
  ('EcoHome CoolMax 2 ประตู 14Q', 'ตู้เย็น', 'EcoHome', 5, 1180),
  ('ThaiVolt WashPro 10 kg', 'เครื่องซักผ้า', 'ThaiVolt', 4, 690),
  ('EcoHome VisionLED 55"', 'ทีวี', 'EcoHome', 5, 420),
  ('ThaiVolt Breeze 16"', 'พัดลม', 'ThaiVolt', 5, 185),
  ('CoolPro FrostSave 9Q', 'ตู้เย็น', 'CoolPro', 4, 1020),
  ('GreenAir SilentWash 8 kg', 'เครื่องซักผ้า', 'GreenAir', 5, 540),
  ('ThaiVolt SmartAir 12,000 BTU', 'เครื่องปรับอากาศ', 'ThaiVolt', 3, 5890)
on conflict (name) do nothing;
