-- ============================================================================
-- TAMV CRUMS: Sistema de Event Log Append-Only + Blockchain Traceability
-- ============================================================================

-- Tabla principal de eventos (append-only, nunca se actualiza ni elimina)
CREATE TABLE IF NOT EXISTS public.tamv_crums (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  timestamp TIMESTAMPTZ NOT NULL DEFAULT now(),
  event_type TEXT NOT NULL,
  category TEXT NOT NULL,
  source TEXT NOT NULL,
  user_id UUID,
  session_id TEXT,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata JSONB DEFAULT '{}'::jsonb,
  integrity_hash TEXT NOT NULL,
  previous_hash TEXT,
  blockchain_index BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Índices para búsqueda rápida
CREATE INDEX IF NOT EXISTS idx_tamv_crums_timestamp ON public.tamv_crums(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_tamv_crums_user_id ON public.tamv_crums(user_id) WHERE user_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_tamv_crums_event_type ON public.tamv_crums(event_type);
CREATE INDEX IF NOT EXISTS idx_tamv_crums_category ON public.tamv_crums(category);
CREATE INDEX IF NOT EXISTS idx_tamv_crums_source ON public.tamv_crums(source);
CREATE INDEX IF NOT EXISTS idx_tamv_crums_session_id ON public.tamv_crums(session_id) WHERE session_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_tamv_crums_blockchain ON public.tamv_crums(blockchain_index) WHERE blockchain_index IS NOT NULL;

-- Índice GIN para búsqueda en JSONB
CREATE INDEX IF NOT EXISTS idx_tamv_crums_data_gin ON public.tamv_crums USING gin(data);
CREATE INDEX IF NOT EXISTS idx_tamv_crums_metadata_gin ON public.tamv_crums USING gin(metadata);

-- Tabla de análisis de comportamiento
CREATE TABLE IF NOT EXISTS public.tamv_behavior_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  analysis_date DATE NOT NULL DEFAULT CURRENT_DATE,
  event_count INTEGER DEFAULT 0,
  category_distribution JSONB DEFAULT '{}'::jsonb,
  anomaly_score NUMERIC(5,2) DEFAULT 0.0,
  risk_level TEXT DEFAULT 'low',
  insights JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, analysis_date)
);

CREATE INDEX IF NOT EXISTS idx_behavior_analysis_user ON public.tamv_behavior_analysis(user_id);
CREATE INDEX IF NOT EXISTS idx_behavior_analysis_date ON public.tamv_behavior_analysis(analysis_date DESC);
CREATE INDEX IF NOT EXISTS idx_behavior_analysis_risk ON public.tamv_behavior_analysis(risk_level);

-- ============================================================================
-- FENIX PROTOCOL: Sistema de Monitoreo, Alertas y Auto-Healing
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.fenix_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_type TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  source TEXT NOT NULL,
  message TEXT NOT NULL,
  details JSONB DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'acknowledged', 'resolved', 'false_positive')),
  acknowledged_by UUID,
  acknowledged_at TIMESTAMPTZ,
  resolved_at TIMESTAMPTZ,
  auto_healing_attempted BOOLEAN DEFAULT false,
  auto_healing_success BOOLEAN,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_fenix_alerts_type ON public.fenix_alerts(alert_type);
CREATE INDEX IF NOT EXISTS idx_fenix_alerts_severity ON public.fenix_alerts(severity);
CREATE INDEX IF NOT EXISTS idx_fenix_alerts_status ON public.fenix_alerts(status);
CREATE INDEX IF NOT EXISTS idx_fenix_alerts_created ON public.fenix_alerts(created_at DESC);

-- Tabla de métricas del sistema
CREATE TABLE IF NOT EXISTS public.fenix_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_name TEXT NOT NULL,
  metric_value NUMERIC NOT NULL,
  metric_unit TEXT,
  source TEXT NOT NULL,
  tags JSONB DEFAULT '{}'::jsonb,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_fenix_metrics_name ON public.fenix_metrics(metric_name);
CREATE INDEX IF NOT EXISTS idx_fenix_metrics_timestamp ON public.fenix_metrics(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_fenix_metrics_source ON public.fenix_metrics(source);

-- ============================================================================
-- RLS POLICIES
-- ============================================================================

ALTER TABLE public.tamv_crums ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tamv_behavior_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fenix_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fenix_metrics ENABLE ROW LEVEL SECURITY;

-- TAMVCrums: Sistema puede insertar, usuarios pueden ver sus propios crums
CREATE POLICY "System can insert crums" ON public.tamv_crums
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view their own crums" ON public.tamv_crums
  FOR SELECT USING (auth.uid() = user_id OR auth.uid() IS NULL);

CREATE POLICY "Admins can view all crums" ON public.tamv_crums
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Behavior Analysis: usuarios ven sus propios análisis
CREATE POLICY "Users can view their behavior analysis" ON public.tamv_behavior_analysis
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage behavior analysis" ON public.tamv_behavior_analysis
  FOR ALL USING (true) WITH CHECK (true);

-- FENIX: Solo admins pueden ver alertas y métricas
CREATE POLICY "Admins can view fenix alerts" ON public.fenix_alerts
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "System can manage fenix alerts" ON public.fenix_alerts
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Admins can view fenix metrics" ON public.fenix_metrics
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "System can insert fenix metrics" ON public.fenix_metrics
  FOR INSERT WITH CHECK (true);

-- ============================================================================
-- FUNCTIONS
-- ============================================================================

-- Función para generar hash de integridad
CREATE OR REPLACE FUNCTION public.generate_integrity_hash(
  p_event_type TEXT,
  p_category TEXT,
  p_data JSONB,
  p_timestamp TIMESTAMPTZ,
  p_previous_hash TEXT
) RETURNS TEXT AS $$
DECLARE
  v_content TEXT;
  v_hash TEXT;
BEGIN
  v_content := p_event_type || '|' || p_category || '|' || p_data::TEXT || '|' || p_timestamp::TEXT || '|' || COALESCE(p_previous_hash, '');
  v_hash := encode(digest(v_content, 'sha256'), 'hex');
  RETURN v_hash;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para actualizar updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_behavior_analysis_updated_at
  BEFORE UPDATE ON public.tamv_behavior_analysis
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_fenix_alerts_updated_at
  BEFORE UPDATE ON public.fenix_alerts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();