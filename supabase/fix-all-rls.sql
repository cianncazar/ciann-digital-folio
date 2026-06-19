-- ============================================
-- Fix All RLS Write Policies
-- Run this in: Supabase Dashboard → SQL Editor
--
-- Why: auth.role() = 'authenticated' is unreliable in
-- current Supabase versions and silently blocks writes.
-- auth.uid() is not null is the correct modern check.
-- ============================================

-- PROFILES
drop policy if exists "Authenticated can manage own profile" on profiles;
drop policy if exists "Authenticated can manage profiles" on profiles;
create policy "Authenticated can manage profiles"
  on profiles for all
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

-- CATEGORIES
drop policy if exists "Authenticated can manage categories" on categories;
create policy "Authenticated can manage categories"
  on categories for all
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

-- PROJECTS
drop policy if exists "Authenticated can manage all projects" on projects;
create policy "Authenticated can manage all projects"
  on projects for all
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

-- PROJECT IMAGES
drop policy if exists "Authenticated can manage project images" on project_images;
create policy "Authenticated can manage project images"
  on project_images for all
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

-- SKILLS
drop policy if exists "Authenticated can manage skills" on skills;
create policy "Authenticated can manage skills"
  on skills for all
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

-- SOCIAL LINKS
drop policy if exists "Authenticated can manage social links" on social_links;
create policy "Authenticated can manage social links"
  on social_links for all
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

-- CONTACT MESSAGES
drop policy if exists "Authenticated can read and update messages" on contact_messages;
create policy "Authenticated can read and update messages"
  on contact_messages for all
  using (auth.uid() is not null)
  with check (auth.uid() is not null);
