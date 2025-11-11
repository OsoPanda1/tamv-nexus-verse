-- Tabla para conversaciones de Isabella AI con análisis emocional
CREATE TABLE IF NOT EXISTS public.isabella_conversations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  message_role TEXT NOT NULL CHECK (message_role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  emotional_analysis JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Índices para mejor rendimiento
CREATE INDEX idx_isabella_conversations_user_id ON public.isabella_conversations(user_id);
CREATE INDEX idx_isabella_conversations_created_at ON public.isabella_conversations(created_at DESC);

-- Tabla para Book PI (Propiedad Intelectual)
CREATE TABLE IF NOT EXISTS public.book_pi_registry (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  asset_id UUID REFERENCES public.assets(id) ON DELETE CASCADE,
  content_hash TEXT NOT NULL UNIQUE,
  qr_code TEXT,
  metadata JSONB NOT NULL DEFAULT '{}',
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  version INTEGER NOT NULL DEFAULT 1,
  legal_status TEXT DEFAULT 'active' CHECK (legal_status IN ('active', 'archived', 'disputed', 'resolved')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX idx_book_pi_registry_user_id ON public.book_pi_registry(user_id);
CREATE INDEX idx_book_pi_registry_content_hash ON public.book_pi_registry(content_hash);
CREATE INDEX idx_book_pi_registry_timestamp ON public.book_pi_registry(timestamp DESC);

-- Tabla para backups del sistema
CREATE TABLE IF NOT EXISTS public.system_backups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  backup_type TEXT NOT NULL CHECK (backup_type IN ('automatic', 'manual', 'crisis')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  file_path TEXT,
  hash TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_system_backups_created_at ON public.system_backups(created_at DESC);
CREATE INDEX idx_system_backups_status ON public.system_backups(status);

-- RLS para isabella_conversations
ALTER TABLE public.isabella_conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own Isabella conversations"
ON public.isabella_conversations FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own Isabella conversations"
ON public.isabella_conversations FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- RLS para book_pi_registry
ALTER TABLE public.book_pi_registry ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own PI registry"
ON public.book_pi_registry FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own PI records"
ON public.book_pi_registry FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all PI records"
ON public.book_pi_registry FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS para system_backups (solo admins)
ALTER TABLE public.system_backups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage system backups"
ON public.system_backups FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));
