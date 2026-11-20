CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text NOT NULL,
  roll_count integer NOT NULL DEFAULT 0,
  last_roll_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX profiles_username_lower_key ON public.profiles (lower(username));
CREATE INDEX profiles_roll_count_idx ON public.profiles (roll_count DESC);

GRANT SELECT ON public.profiles TO anon;
GRANT SELECT ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Leaderboard is public"
ON public.profiles
FOR SELECT
TO anon, authenticated
USING (true);

-- Create a profile on signup with a cleaned, unique username.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  base text;
  candidate text;
BEGIN
  base := left(btrim(regexp_replace(coalesce(NEW.raw_user_meta_data->>'username', ''), '[^A-Za-z0-9_ -]', '', 'g')), 20);
  IF length(base) < 3 THEN
    base := 'player';
  END IF;
  candidate := base;
  WHILE EXISTS (SELECT 1 FROM public.profiles WHERE lower(username) = lower(candidate)) LOOP
    candidate := left(base, 15) || '-' || substr(md5(random()::text), 1, 4);
  END LOOP;
  INSERT INTO public.profiles (id, username) VALUES (NEW.id, candidate);
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Count one roll for the signed-in player, at most once every 2 seconds.
CREATE OR REPLACE FUNCTION public.record_roll()
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_count integer;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Not signed in';
  END IF;
  UPDATE public.profiles
     SET roll_count = roll_count + 1, last_roll_at = now()
   WHERE id = auth.uid()
     AND (last_roll_at IS NULL OR last_roll_at < now() - interval '2 seconds')
  RETURNING roll_count INTO new_count;
  IF new_count IS NULL THEN
    SELECT roll_count INTO new_count FROM public.profiles WHERE id = auth.uid();
  END IF;
  RETURN coalesce(new_count, 0);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.record_roll() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.record_roll() TO authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;