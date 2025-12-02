import { useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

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

interface SystemHealth {
  health_score: number;
  status: 'healthy' | 'warning' | 'critical';
  active_alerts: number;
  critical_alerts: number;
  high_alerts: number;
  recent_metrics_count: number;
}

export const useFENIX = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [systemHealth, setSystemHealth] = useState<SystemHealth | null>(null);
  const { toast } = useToast();

  const createAlert = useCallback(async (alert: FenixAlert) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('fenix-protocol', {
        body: alert
      });

      if (error) throw error;

      // Show toast for critical alerts
      if (alert.severity === 'critical') {
        toast({
          title: "🔴 Alerta Crítica",
          description: alert.message,
          variant: "destructive"
        });
      }

      return data?.alert;
    } catch (error) {
      console.error('Error creating alert:', error);
      toast({
        title: "Error al crear alerta",
        description: error instanceof Error ? error.message : "Error desconocido",
        variant: "destructive"
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const logMetric = useCallback(async (metric: FenixMetric) => {
    try {
      const queryParams = new URLSearchParams({ action: 'metric' });
      
      const { data, error } = await supabase.functions.invoke('fenix-protocol', {
        body: metric
      });

      if (error) throw error;

      return data?.metric;
    } catch (error) {
      console.error('Error logging metric:', error);
      return null;
    }
  }, []);

  const monitorSystem = useCallback(async () => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({ action: 'monitor' });
      
      const { data, error } = await supabase.functions.invoke('fenix-protocol', {
        body: {}
      });

      if (error) throw error;

      setSystemHealth(data as SystemHealth);
      return data as SystemHealth;
    } catch (error) {
      console.error('Error monitoring system:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resolveAlert = useCallback(async (alert_id: string) => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({ action: 'resolve' });
      
      const { data, error } = await supabase.functions.invoke('fenix-protocol', {
        body: { alert_id }
      });

      if (error) throw error;

      toast({
        title: "Alerta resuelta",
        description: "La alerta ha sido marcada como resuelta",
      });

      return data?.alert;
    } catch (error) {
      console.error('Error resolving alert:', error);
      toast({
        title: "Error al resolver alerta",
        description: error instanceof Error ? error.message : "Error desconocido",
        variant: "destructive"
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const getDashboardData = useCallback(async () => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({ action: 'dashboard' });
      
      const { data, error } = await supabase.functions.invoke('fenix-protocol', {
        body: {}
      });

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error getting dashboard data:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Auto-monitor system health every 30 seconds
  useEffect(() => {
    monitorSystem();
    const interval = setInterval(monitorSystem, 30000);
    return () => clearInterval(interval);
  }, [monitorSystem]);

  return {
    createAlert,
    logMetric,
    monitorSystem,
    resolveAlert,
    getDashboardData,
    systemHealth,
    isLoading
  };
};
