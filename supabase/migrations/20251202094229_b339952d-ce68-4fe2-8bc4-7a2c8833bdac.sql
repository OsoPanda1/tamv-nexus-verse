-- Arreglar search_path de funciones sin DROP
CREATE OR REPLACE FUNCTION public.generate_integrity_hash(
  p_event_type TEXT,
  p_category TEXT,
  p_data JSONB,
  p_timestamp TIMESTAMPTZ,
  p_previous_hash TEXT
) RETURNS TEXT 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql AS $$
DECLARE
  v_content TEXT;
  v_hash TEXT;
BEGIN
  v_content := p_event_type || '|' || p_category || '|' || p_data::TEXT || '|' || p_timestamp::TEXT || '|' || COALESCE(p_previous_hash, '');
  v_hash := encode(digest(v_content, 'sha256'), 'hex');
  RETURN v_hash;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;