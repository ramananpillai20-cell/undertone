CREATE TABLE public.quiz_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  gender text NOT NULL CHECK (gender IN ('male','female')),
  completed boolean NOT NULL DEFAULT false,
  season text,
  dominant text,
  secondary text,
  user_agent text,
  referrer text,
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);

GRANT SELECT, INSERT, UPDATE ON public.quiz_sessions TO anon;
GRANT SELECT, INSERT, UPDATE ON public.quiz_sessions TO authenticated;
GRANT ALL ON public.quiz_sessions TO service_role;

ALTER TABLE public.quiz_sessions ENABLE ROW LEVEL SECURITY;

-- Anyone can insert a new session (anonymous quiz takers)
CREATE POLICY "Anyone can create a quiz session"
  ON public.quiz_sessions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Anyone can update rows (needed to mark completion). No SELECT policy = no reads by clients.
CREATE POLICY "Anyone can update a quiz session"
  ON public.quiz_sessions FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX idx_quiz_sessions_created_at ON public.quiz_sessions (created_at DESC);
CREATE INDEX idx_quiz_sessions_gender ON public.quiz_sessions (gender);