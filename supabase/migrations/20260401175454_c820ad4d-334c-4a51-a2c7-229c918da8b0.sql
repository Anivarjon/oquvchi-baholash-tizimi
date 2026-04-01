DROP POLICY IF EXISTS "Service role full access" ON public.telegram_users;

CREATE POLICY "No public access" ON public.telegram_users
  FOR SELECT USING (false);