import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const useCrisisMonitor = () => {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [systemHealth, setSystemHealth] = useState({
    overall: "healthy" as "healthy" | "warning" | "critical",
    uptime: 99.9,
    activeAlerts: 0,
    lastBackup: new Date().toISOString()
  });

  useEffect(() => {
    loadAlerts();
    loadSystemHealth();

    // Suscripción a cambios en tiempo real
    const channel = supabase
      .channel('crisis_alerts')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'crisis_alerts'
        },
        (payload) => {
          console.log('Crisis alert change:', payload);
          loadAlerts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const loadAlerts = async () => {
    try {
      const { data, error } = await supabase
        .from('crisis_alerts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      setAlerts(data || []);
      updateSystemHealth(data || []);
    } catch (error) {
      console.error("Error cargando alertas:", error);
    }
  };

  const loadSystemHealth = async () => {
    try {
      // Obtener último backup
      const { data: backups } = await supabase
        .from('system_backups')
        .select('*')
        .eq('status', 'completed')
        .order('created_at', { ascending: false })
        .limit(1);

      if (backups && backups.length > 0) {
        setSystemHealth(prev => ({
          ...prev,
          lastBackup: backups[0].created_at
        }));
      }
    } catch (error) {
      console.error("Error cargando salud del sistema:", error);
    }
  };

  const updateSystemHealth = (alertsData: any[]) => {
    const activeAlerts = alertsData.filter(a => a.status === 'active').length;
    const criticalAlerts = alertsData.filter(a => a.level === 'critical' && a.status === 'active').length;
    const highAlerts = alertsData.filter(a => a.level === 'high' && a.status === 'active').length;

    let overall: "healthy" | "warning" | "critical" = "healthy";
    if (criticalAlerts > 0) overall = "critical";
    else if (highAlerts > 0 || activeAlerts > 5) overall = "warning";

    setSystemHealth(prev => ({
      ...prev,
      overall,
      activeAlerts
    }));
  };

  const createAlert = async (
    title: string, 
    description: string, 
    level: "low" | "medium" | "high" | "critical", 
    institution?: string
  ) => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();

      const { error } = await supabase
        .from('crisis_alerts')
        .insert({
          title,
          description,
          level,
          institution,
          reported_by: user?.id,
          status: 'active'
        });

      if (error) throw error;

      toast.success("Alerta de crisis creada");
      loadAlerts();

      // Si es crítica, trigger backup automático
      if (level === 'critical') {
        triggerBackup('crisis');
      }
    } catch (error) {
      console.error("Error creando alerta:", error);
      toast.error("Error al crear alerta");
    } finally {
      setIsLoading(false);
    }
  };

  const resolveAlert = async (alertId: string) => {
    try {
      const { error } = await supabase
        .from('crisis_alerts')
        .update({
          status: 'resolved',
          resolved_at: new Date().toISOString()
        })
        .eq('id', alertId);

      if (error) throw error;

      toast.success("Alerta resuelta");
      loadAlerts();
    } catch (error) {
      console.error("Error resolviendo alerta:", error);
      toast.error("Error al resolver alerta");
    }
  };

  const triggerBackup = async (type: 'automatic' | 'manual' | 'crisis' = 'manual') => {
    try {
      const { data, error } = await supabase.functions.invoke("system-backup", {
        body: { backupType: type }
      });

      if (error) throw error;

      toast.success("Backup del sistema completado", {
        description: `Hash: ${data.backup.hash.substring(0, 16)}...`
      });

      loadSystemHealth();
      return data.backup;
    } catch (error) {
      console.error("Error en backup:", error);
      toast.error("Error al ejecutar backup");
      return null;
    }
  };

  return {
    alerts,
    systemHealth,
    isLoading,
    createAlert,
    resolveAlert,
    triggerBackup,
    refreshAlerts: loadAlerts
  };
};
