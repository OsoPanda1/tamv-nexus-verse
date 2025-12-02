import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface FenixAlert {
  alert_type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  message: string;
  details?: Record<string, any>;
}

interface FenixMetric {
  metric_name: string;
  metric_value: number;
  metric_unit?: string;
  source: string;
  tags?: Record<string, any>;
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
    const action = url.searchParams.get('action') || 'monitor';

    if (action === 'alert') {
      // Crear nueva alerta
      const alert: FenixAlert = await req.json();
      
      const { data, error } = await supabaseClient
        .from('fenix_alerts')
        .insert({
          alert_type: alert.alert_type,
          severity: alert.severity,
          source: alert.source,
          message: alert.message,
          details: alert.details || {},
          status: 'active'
        })
        .select()
        .single();

      if (error) throw error;

      // Si es crítica, intentar auto-healing
      if (alert.severity === 'critical') {
        console.log('🔴 CRITICAL ALERT - Attempting auto-healing:', alert.message);
        
        // Aquí iría la lógica de auto-healing
        // Por ahora solo lo registramos
        await supabaseClient
          .from('fenix_alerts')
          .update({ auto_healing_attempted: true })
          .eq('id', data.id);
      }

      return new Response(
        JSON.stringify({ success: true, alert: data }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'metric') {
      // Registrar métrica
      const metric: FenixMetric = await req.json();
      
      const { data, error } = await supabaseClient
        .from('fenix_metrics')
        .insert({
          metric_name: metric.metric_name,
          metric_value: metric.metric_value,
          metric_unit: metric.metric_unit,
          source: metric.source,
          tags: metric.tags || {}
        })
        .select()
        .single();

      if (error) throw error;

      // Verificar si la métrica indica problemas
      const shouldAlert = await checkMetricThresholds(metric);
      if (shouldAlert) {
        await supabaseClient
          .from('fenix_alerts')
          .insert({
            alert_type: 'metric_threshold',
            severity: 'medium',
            source: metric.source,
            message: `Metric ${metric.metric_name} exceeded threshold: ${metric.metric_value}${metric.metric_unit || ''}`,
            details: { metric },
            status: 'active'
          });
      }

      return new Response(
        JSON.stringify({ success: true, metric: data }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'monitor') {
      // Obtener estado del sistema
      const { data: activeAlerts } = await supabaseClient
        .from('fenix_alerts')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      const { data: recentMetrics } = await supabaseClient
        .from('fenix_metrics')
        .select('*')
        .gte('timestamp', new Date(Date.now() - 5 * 60 * 1000).toISOString())
        .order('timestamp', { ascending: false });

      // Calcular health score
      const criticalAlerts = activeAlerts?.filter(a => a.severity === 'critical').length || 0;
      const highAlerts = activeAlerts?.filter(a => a.severity === 'high').length || 0;
      const healthScore = Math.max(0, 100 - (criticalAlerts * 30) - (highAlerts * 10));

      return new Response(
        JSON.stringify({ 
          success: true, 
          health_score: healthScore,
          status: healthScore > 80 ? 'healthy' : healthScore > 50 ? 'warning' : 'critical',
          active_alerts: activeAlerts?.length || 0,
          critical_alerts: criticalAlerts,
          high_alerts: highAlerts,
          recent_metrics_count: recentMetrics?.length || 0
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'resolve') {
      // Resolver alerta
      const { alert_id } = await req.json();
      
      const { data, error } = await supabaseClient
        .from('fenix_alerts')
        .update({
          status: 'resolved',
          resolved_at: new Date().toISOString()
        })
        .eq('id', alert_id)
        .select()
        .single();

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, alert: data }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'dashboard') {
      // Datos para dashboard
      const { data: alerts } = await supabaseClient
        .from('fenix_alerts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      const { data: metrics } = await supabaseClient
        .from('fenix_metrics')
        .select('*')
        .gte('timestamp', new Date(Date.now() - 60 * 60 * 1000).toISOString())
        .order('timestamp', { ascending: false });

      // Agrupar métricas por nombre
      const metricsGrouped: Record<string, any[]> = {};
      metrics?.forEach(m => {
        if (!metricsGrouped[m.metric_name]) {
          metricsGrouped[m.metric_name] = [];
        }
        metricsGrouped[m.metric_name].push(m);
      });

      return new Response(
        JSON.stringify({ 
          success: true, 
          alerts,
          metrics: metricsGrouped,
          timestamp: new Date().toISOString()
        }),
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

async function checkMetricThresholds(metric: FenixMetric): Promise<boolean> {
  // Thresholds simplificados
  const thresholds: Record<string, number> = {
    'error_rate': 5,
    'response_time_ms': 1000,
    'cpu_usage_percent': 80,
    'memory_usage_percent': 85,
    'disk_usage_percent': 90
  };

  const threshold = thresholds[metric.metric_name];
  if (threshold && metric.metric_value > threshold) {
    return true;
  }

  return false;
}