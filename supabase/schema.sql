-- ============================================
-- Ciann Digital Portfolio — Supabase Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable UUID extension
create extension if not exists "pgcrypto";

-- ============================================
-- PROFILES
-- ============================================
create table profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  display_name text not null,
  headline text,
  short_bio text,
  full_bio text,
  profile_image_url text,
  avatar_image_url text,
  resume_url text,
  email text,
  phone text,
  location text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table profiles enable row level security;

create policy "Public can read profiles"
  on profiles for select using (true);

create policy "Authenticated can manage own profile"
  on profiles for all using (auth.uid() = user_id);

-- ============================================
-- CATEGORIES
-- ============================================
create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  sort_order int default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table categories enable row level security;

create policy "Public can read active categories"
  on categories for select using (is_active = true);

create policy "Authenticated can manage categories"
  on categories for all using (auth.role() = 'authenticated');

-- Seed default categories
insert into categories (name, slug, sort_order) values
  ('UI/UX Design', 'ui-ux-design', 1),
  ('Graphic Design', 'graphic-design', 2),
  ('Game Development', 'game-development', 3),
  ('Web Development', 'web-development', 4),
  ('Others', 'others', 5);

-- ============================================
-- PROJECTS
-- ============================================
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category_id uuid references categories(id) on delete set null,
  short_description text,
  content text,
  role text,
  tools text[],
  client_name text,
  project_year text,
  cover_image_url text,
  live_url text,
  github_url text,
  figma_url text,
  video_url text,
  is_featured boolean default false,
  is_published boolean default false,
  sort_order int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table projects enable row level security;

create policy "Public can read published projects"
  on projects for select using (is_published = true);

create policy "Authenticated can manage all projects"
  on projects for all using (auth.role() = 'authenticated');

-- ============================================
-- PROJECT IMAGES
-- ============================================
create table project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  image_url text not null,
  alt_text text,
  caption text,
  sort_order int default 0,
  created_at timestamptz default now()
);

alter table project_images enable row level security;

create policy "Public can read images for published projects"
  on project_images for select
  using (
    exists (
      select 1 from projects p
      where p.id = project_id and p.is_published = true
    )
  );

create policy "Authenticated can manage project images"
  on project_images for all using (auth.role() = 'authenticated');

-- ============================================
-- SKILLS
-- ============================================
create table skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null default 'tool',
  icon_url text,
  color_hex text,
  sort_order int default 0,
  is_visible boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table skills enable row level security;

create policy "Public can read visible skills"
  on skills for select using (is_visible = true);

create policy "Authenticated can manage skills"
  on skills for all using (auth.role() = 'authenticated');

-- ============================================
-- SOCIAL LINKS
-- ============================================
create table social_links (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  icon_name text,
  sort_order int default 0,
  is_visible boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table social_links enable row level security;

create policy "Public can read visible social links"
  on social_links for select using (is_visible = true);

create policy "Authenticated can manage social links"
  on social_links for all using (auth.role() = 'authenticated');

-- ============================================
-- CONTACT MESSAGES
-- ============================================
create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

alter table contact_messages enable row level security;

create policy "Anyone can insert contact messages"
  on contact_messages for insert with check (true);

create policy "Authenticated can read and update messages"
  on contact_messages for all using (auth.role() = 'authenticated');
