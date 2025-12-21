-- Sistema PRISMA-TAMV para validación documental y Muro de Paradigmas

-- Tabla de claims de paradigma
CREATE TABLE public.paradigm_claims (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  statement TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'in_review', 'validated', 'disputed', 'retired')),
  evidence_level TEXT DEFAULT 'exploratory' CHECK (evidence_level IN ('high', 'medium', 'exploratory')),
  origin TEXT DEFAULT 'human' CHECK (origin IN ('isabella_auto', 'human', 'mixed')),
  record_type TEXT DEFAULT 'conceptual_innovation' CHECK (record_type IN ('world_record', 'regional_first', 'conceptual_innovation', 'technical_breakthrough')),
  visibility TEXT DEFAULT 'public' CHECK (visibility IN ('public', 'internal')),
  is_featured BOOLEAN DEFAULT false,
  ranking_weight INTEGER DEFAULT 0,
  decision_record_id UUID,
  audit_bundle_id UUID,
  book_pi_hash TEXT,
  eoct_policy_version TEXT,
  created_by UUID REFERENCES auth.users(id),
  reviewed_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  validated_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Tabla de fuentes de evidencia
CREATE TABLE public.evidence_sources (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  claim_id UUID NOT NULL REFERENCES public.paradigm_claims(id) ON DELETE CASCADE,
  source_type TEXT NOT NULL CHECK (source_type IN ('paper', 'standard', 'patent', 'product', 'record', 'news', 'repo', 'book', 'report')),
  title TEXT NOT NULL,
  authors TEXT,
  publication_year INTEGER,
  publication_venue TEXT,
  doi TEXT,
  isbn TEXT,
  url TEXT,
  jurisdiction TEXT,
  summary TEXT,
  inclusion_decision TEXT NOT NULL DEFAULT 'pending' CHECK (inclusion_decision IN ('included', 'excluded', 'pending', 'doubtful')),
  exclusion_reason TEXT,
  quality_score TEXT DEFAULT 'medium' CHECK (quality_score IN ('high', 'medium', 'low')),
  bias_risk TEXT DEFAULT 'low' CHECK (bias_risk IN ('low', 'moderate', 'high')),
  synthesis_weight NUMERIC(3,2) DEFAULT 0.5,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Tabla de registros PRISMA (metodología de revisión)
CREATE TABLE public.prisma_records (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  claim_id UUID NOT NULL REFERENCES public.paradigm_claims(id) ON DELETE CASCADE,
  search_strategy JSONB NOT NULL DEFAULT '{}',
  inclusion_criteria TEXT,
  exclusion_criteria TEXT,
  records_identified INTEGER DEFAULT 0,
  records_screened INTEGER DEFAULT 0,
  records_included INTEGER DEFAULT 0,
  records_excluded INTEGER DEFAULT 0,
  flow_diagram JSONB DEFAULT '{}',
  synthesis_summary TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Tabla para el Muro de Reconocimientos (vista pública)
CREATE TABLE public.recognition_wall_entries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  claim_id UUID NOT NULL REFERENCES public.paradigm_claims(id) ON DELETE CASCADE,
  headline TEXT NOT NULL,
  short_description TEXT,
  display_order INTEGER DEFAULT 0,
  tags TEXT[] DEFAULT '{}',
  badge_icon TEXT,
  is_visible BOOLEAN DEFAULT true,
  featured_until TIMESTAMPTZ,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Índices para mejor rendimiento
CREATE INDEX idx_paradigm_claims_status ON public.paradigm_claims(status);
CREATE INDEX idx_paradigm_claims_category ON public.paradigm_claims(category);
CREATE INDEX idx_paradigm_claims_featured ON public.paradigm_claims(is_featured) WHERE is_featured = true;
CREATE INDEX idx_evidence_sources_claim ON public.evidence_sources(claim_id);
CREATE INDEX idx_prisma_records_claim ON public.prisma_records(claim_id);
CREATE INDEX idx_recognition_wall_visible ON public.recognition_wall_entries(is_visible, display_order);

-- Habilitar RLS
ALTER TABLE public.paradigm_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.evidence_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prisma_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recognition_wall_entries ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para paradigm_claims
CREATE POLICY "Claims públicos son visibles por todos"
  ON public.paradigm_claims FOR SELECT
  USING (visibility = 'public' OR auth.uid() = created_by OR has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Usuarios autenticados pueden crear claims"
  ON public.paradigm_claims FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Creadores pueden actualizar sus claims en draft"
  ON public.paradigm_claims FOR UPDATE
  USING (auth.uid() = created_by AND status = 'draft');

CREATE POLICY "Admins pueden gestionar todos los claims"
  ON public.paradigm_claims FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Políticas RLS para evidence_sources
CREATE POLICY "Evidencias de claims públicos son visibles"
  ON public.evidence_sources FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.paradigm_claims pc 
    WHERE pc.id = claim_id 
    AND (pc.visibility = 'public' OR auth.uid() = pc.created_by OR has_role(auth.uid(), 'admin'::app_role))
  ));

CREATE POLICY "Creadores de claims pueden agregar evidencias"
  ON public.evidence_sources FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.paradigm_claims pc 
    WHERE pc.id = claim_id AND auth.uid() = pc.created_by
  ));

CREATE POLICY "Creadores pueden actualizar evidencias de sus claims"
  ON public.evidence_sources FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM public.paradigm_claims pc 
    WHERE pc.id = claim_id AND auth.uid() = pc.created_by
  ));

-- Políticas RLS para prisma_records
CREATE POLICY "Registros PRISMA de claims públicos son visibles"
  ON public.prisma_records FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.paradigm_claims pc 
    WHERE pc.id = claim_id 
    AND (pc.visibility = 'public' OR auth.uid() = pc.created_by OR has_role(auth.uid(), 'admin'::app_role))
  ));

CREATE POLICY "Creadores pueden gestionar PRISMA de sus claims"
  ON public.prisma_records FOR ALL
  USING (EXISTS (
    SELECT 1 FROM public.paradigm_claims pc 
    WHERE pc.id = claim_id AND auth.uid() = pc.created_by
  ));

-- Políticas RLS para recognition_wall_entries
CREATE POLICY "Entradas visibles del muro son públicas"
  ON public.recognition_wall_entries FOR SELECT
  USING (is_visible = true);

CREATE POLICY "Solo admins pueden gestionar el muro"
  ON public.recognition_wall_entries FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger para updated_at
CREATE TRIGGER update_paradigm_claims_updated_at
  BEFORE UPDATE ON public.paradigm_claims
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_prisma_records_updated_at
  BEFORE UPDATE ON public.prisma_records
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_recognition_wall_updated_at
  BEFORE UPDATE ON public.recognition_wall_entries
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();