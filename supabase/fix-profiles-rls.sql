-- Fix: profiles UPDATE was silently blocked because the old policy required
-- auth.uid() = user_id, which fails when user_id is null or mismatched.
-- This aligns profiles with all other tables (role-based, not user-id-based).

drop policy if exists "Authenticated can manage own profile" on profiles;

create policy "Authenticated can manage profiles"
  on profiles for all
  using (auth.role() = 'authenticated');
