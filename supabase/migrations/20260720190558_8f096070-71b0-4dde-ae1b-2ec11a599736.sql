DROP POLICY IF EXISTS "Anyone can update a quiz session" ON public.quiz_sessions;

DROP POLICY IF EXISTS "Anyone can create a quiz session" ON public.quiz_sessions;

CREATE POLICY "Anyone can log a quiz session"
  ON public.quiz_sessions FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    gender IN ('male','female')
    AND completed = true
    AND season IS NOT NULL
  );