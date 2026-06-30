-- ============================================
-- Ciann Digital Portfolio — Supabase Storage
-- Run this in Supabase SQL Editor AFTER schema.sql
-- ============================================

-- Create the public bucket (idempotent)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-public',
  'portfolio-public',
  true,
  20971520,  -- 20 MB limit (raster images are compressed client-side before upload; GIFs/SVGs bypass compression)
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
on conflict (id) do update
  set public = true,
      file_size_limit = 20971520,
      allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];

-- RLS: anyone can read files in the public bucket
create policy "Public read portfolio-public"
  on storage.objects for select
  using (bucket_id = 'portfolio-public');

-- RLS: only authenticated users can upload
create policy "Auth upload portfolio-public"
  on storage.objects for insert
  with check (
    bucket_id = 'portfolio-public'
    and auth.role() = 'authenticated'
  );

-- RLS: only authenticated users can overwrite (upsert)
create policy "Auth update portfolio-public"
  on storage.objects for update
  using (
    bucket_id = 'portfolio-public'
    and auth.role() = 'authenticated'
  );

-- RLS: only authenticated users can delete
create policy "Auth delete portfolio-public"
  on storage.objects for delete
  using (
    bucket_id = 'portfolio-public'
    and auth.role() = 'authenticated'
  );
