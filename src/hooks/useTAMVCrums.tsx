import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface CrumbEvent {
  event_type: string;
  category: string;
  source: string;
  user_id?: string;
  session_id?: string;
  data: Record<string, any>;
  metadata?: Record<string, any>;
}

interface CrumbQueryParams {
  user_id?: string;
  category?: string;
  event_type?: string;
  limit?: number;
}

export const useTAMVCrums = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const logEvent = useCallback(async (event: CrumbEvent) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('tamv-crums', {
        body: event
      });

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error logging crum:', error);
      toast({
        title: "Error al registrar evento",
        description: error instanceof Error ? error.message : "Error desconocido",
        variant: "destructive"
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const queryEvents = useCallback(async (params: CrumbQueryParams) => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({ action: 'query' });
      if (params.user_id) queryParams.append('user_id', params.user_id);
      if (params.category) queryParams.append('category', params.category);
      if (params.event_type) queryParams.append('event_type', params.event_type);
      if (params.limit) queryParams.append('limit', params.limit.toString());

      const { data, error } = await supabase.functions.invoke('tamv-crums', {
        body: {},
        method: 'GET'
      });

      if (error) throw error;

      return data?.data || [];
    } catch (error) {
      console.error('Error querying crums:', error);
      toast({
        title: "Error al consultar eventos",
        description: error instanceof Error ? error.message : "Error desconocido",
        variant: "destructive"
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const verifyBlockchain = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('tamv-crums', {
        body: { action: 'verify_chain' }
      });

      if (error) throw error;

      if (data.chain_valid) {
        toast({
          title: "Blockchain verificado",
          description: `✅ Cadena íntegra con ${data.total_crums} eventos`,
        });
      } else {
        toast({
          title: "Advertencia de integridad",
          description: `⚠️ Anomalía detectada en índice ${data.invalid_index}`,
          variant: "destructive"
        });
      }

      return data;
    } catch (error) {
      console.error('Error verifying blockchain:', error);
      toast({
        title: "Error al verificar blockchain",
        description: error instanceof Error ? error.message : "Error desconocido",
        variant: "destructive"
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const analyzeBehavior = useCallback(async (user_id: string) => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({ 
        action: 'analyze_behavior',
        user_id 
      });

      const { data, error } = await supabase.functions.invoke('tamv-crums', {
        body: {}
      });

      if (error) throw error;

      return data?.analysis;
    } catch (error) {
      console.error('Error analyzing behavior:', error);
      toast({
        title: "Error al analizar comportamiento",
        description: error instanceof Error ? error.message : "Error desconocido",
        variant: "destructive"
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  return {
    logEvent,
    queryEvents,
    verifyBlockchain,
    analyzeBehavior,
    isLoading
  };
};
