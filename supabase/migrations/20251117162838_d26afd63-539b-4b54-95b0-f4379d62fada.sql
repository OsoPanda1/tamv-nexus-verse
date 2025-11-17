-- Create table for KAOS Audio live sessions
CREATE TABLE public.kaos_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  host_id UUID REFERENCES auth.users(id),
  current_track INTEGER NOT NULL DEFAULT 0,
  is_playing BOOLEAN NOT NULL DEFAULT false,
  playback_position NUMERIC NOT NULL DEFAULT 0,
  volume INTEGER NOT NULL DEFAULT 70,
  reverb INTEGER NOT NULL DEFAULT 50,
  depth_3d INTEGER NOT NULL DEFAULT 70,
  resonance INTEGER NOT NULL DEFAULT 40,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.kaos_sessions ENABLE ROW LEVEL SECURITY;

-- Sessions are viewable by everyone
CREATE POLICY "KAOS sessions are viewable by everyone"
ON public.kaos_sessions
FOR SELECT
USING (true);

-- Hosts can create sessions
CREATE POLICY "Users can create KAOS sessions"
ON public.kaos_sessions
FOR INSERT
WITH CHECK (auth.uid() = host_id);

-- Hosts can update their sessions
CREATE POLICY "Hosts can update their KAOS sessions"
ON public.kaos_sessions
FOR UPDATE
USING (auth.uid() = host_id);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.kaos_sessions;