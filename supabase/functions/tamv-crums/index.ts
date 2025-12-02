import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CrumbEvent {
  event_type: string;
  category: string;
  source: string;
  user_id?: string;
  session_id?: string;
  data: Record<string, any>;
  metadata?: Record<string, any>;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );

    const url = new URL(req.url);
    const action = url.searchParams.get('action') || 'log';

    if (action === 'log') {
      // Log nuevo evento
      const event: CrumbEvent = await req.json();
      
      // Obtener el último hash para crear la cadena blockchain
      const { data: lastCrum } = await supabaseClient
        .from('tamv_crums')
        .select('integrity_hash, blockchain_index')
        .order('blockchain_index', { ascending: false, nullsFirst: false })
        .limit(1)
        .single();

      const previous_hash = lastCrum?.integrity_hash || null;
      const blockchain_index = (lastCrum?.blockchain_index || 0) + 1;

      // Generar hash de integridad usando la función de base de datos
      const timestamp = new Date().toISOString();
      const { data: hashData, error: hashError } = await supabaseClient
        .rpc('generate_integrity_hash', {
          p_event_type: event.event_type,
          p_category: event.category,
          p_data: event.data,
          p_timestamp: timestamp,
          p_previous_hash: previous_hash
        });

      if (hashError) {
        console.error('Error generating hash:', hashError);
        throw new Error('Failed to generate integrity hash');
      }

      // Insertar el crum
      const { data, error } = await supabaseClient
        .from('tamv_crums')
        .insert({
          event_type: event.event_type,
          category: event.category,
          source: event.source,
          user_id: event.user_id,
          session_id: event.session_id,
          data: event.data,
          metadata: event.metadata || {},
          integrity_hash: hashData,
          previous_hash: previous_hash,
          blockchain_index: blockchain_index,
          timestamp: timestamp
        })
        .select()
        .single();

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, data, blockchain_index }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'query') {
      // Consultar eventos
      const user_id = url.searchParams.get('user_id');
      const category = url.searchParams.get('category');
      const event_type = url.searchParams.get('event_type');
      const limit = parseInt(url.searchParams.get('limit') || '50');

      let query = supabaseClient
        .from('tamv_crums')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(limit);

      if (user_id) query = query.eq('user_id', user_id);
      if (category) query = query.eq('category', category);
      if (event_type) query = query.eq('event_type', event_type);

      const { data, error } = await query;
      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, data, count: data.length }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'verify_chain') {
      // Verificar integridad de la cadena blockchain
      const { data: crums, error } = await supabaseClient
        .from('tamv_crums')
        .select('*')
        .order('blockchain_index', { ascending: true })
        .not('blockchain_index', 'is', null);

      if (error) throw error;

      let isValid = true;
      let invalidIndex = -1;

      for (let i = 0; i < crums.length; i++) {
        const crum = crums[i];
        const expectedPreviousHash = i > 0 ? crums[i - 1].integrity_hash : null;
        
        if (crum.previous_hash !== expectedPreviousHash) {
          isValid = false;
          invalidIndex = i;
          break;
        }

        // Verificar el hash del crum actual
        const { data: computedHash } = await supabaseClient
          .rpc('generate_integrity_hash', {
            p_event_type: crum.event_type,
            p_category: crum.category,
            p_data: crum.data,
            p_timestamp: crum.timestamp,
            p_previous_hash: crum.previous_hash
          });

        if (computedHash !== crum.integrity_hash) {
          isValid = false;
          invalidIndex = i;
          break;
        }
      }

      return new Response(
        JSON.stringify({ 
          success: true, 
          chain_valid: isValid, 
          total_crums: crums.length,
          invalid_index: invalidIndex 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'analyze_behavior') {
      // Analizar comportamiento de usuario
      const user_id = url.searchParams.get('user_id');
      if (!user_id) {
        throw new Error('user_id is required for behavior analysis');
      }

      const { data: crums, error } = await supabaseClient
        .from('tamv_crums')
        .select('*')
        .eq('user_id', user_id)
        .gte('timestamp', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString());

      if (error) throw error;

      // Calcular distribución de categorías
      const categoryDist: Record<string, number> = {};
      crums.forEach(c => {
        categoryDist[c.category] = (categoryDist[c.category] || 0) + 1;
      });

      // Calcular anomaly score (simplificado)
      const avgEventsPerDay = crums.length / 7;
      const anomalyScore = avgEventsPerDay > 100 ? Math.min((avgEventsPerDay / 100) * 10, 100) : 0;
      const riskLevel = anomalyScore > 70 ? 'high' : anomalyScore > 40 ? 'medium' : 'low';

      // Guardar análisis
      const { data: analysis, error: analysisError } = await supabaseClient
        .from('tamv_behavior_analysis')
        .upsert({
          user_id,
          analysis_date: new Date().toISOString().split('T')[0],
          event_count: crums.length,
          category_distribution: categoryDist,
          anomaly_score: anomalyScore,
          risk_level: riskLevel,
          insights: [
            `Total eventos últimos 7 días: ${crums.length}`,
            `Promedio eventos/día: ${avgEventsPerDay.toFixed(1)}`,
            `Categoría más activa: ${Object.keys(categoryDist).sort((a,b) => categoryDist[b] - categoryDist[a])[0]}`
          ]
        })
        .select()
        .single();

      if (analysisError) throw analysisError;

      return new Response(
        JSON.stringify({ success: true, analysis }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ error: 'Invalid action' }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});