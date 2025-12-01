import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface SingularityRepo {
  id: string;
  repo_name: string;
  github_user: string;
  domain: string | null;
  last_absorbed_sha: string | null;
  default_branch: string;
  stars: number;
  forks: number;
  language: string | null;
  description: string | null;
  last_analyzed_at: string | null;
  created_at: string;
  updated_at: string;
  metadata: {
    html_url?: string;
    size?: number;
    updated_at?: string;
  };
}

interface SingularityAnalysis {
  id: string;
  analysis_type: string;
  report_data: {
    totalRepos: number;
    totalStars: number;
    totalForks: number;
    languageStats: Record<string, number>;
    lastAnalyzed: string;
  };
  domains_map: Record<string, any[]>;
  duplicates_found: any[];
  migration_plan: Record<string, any>;
  total_repos: number;
  created_at: string;
}

interface SingularityOperation {
  id: string;
  operation_type: string;
  status: string;
  repos_processed: number;
  repos_total: number;
  error_message: string | null;
  started_at: string;
  completed_at: string | null;
  log_data: any[];
}

export function useSingularity() {
  const [repos, setRepos] = useState<SingularityRepo[]>([]);
  const [analysis, setAnalysis] = useState<SingularityAnalysis | null>(null);
  const [operations, setOperations] = useState<SingularityOperation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentOperation, setCurrentOperation] = useState<string | null>(null);
  const { toast } = useToast();

  // Fetch initial data
  const fetchData = useCallback(async () => {
    try {
      // Fetch repos
      const { data: reposData, error: reposError } = await supabase
        .from('singularity_repos')
        .select('*')
        .order('stars', { ascending: false });

      if (reposError) throw reposError;
      setRepos((reposData as SingularityRepo[]) || []);

      // Fetch latest analysis
      const { data: analysisData, error: analysisError } = await supabase
        .from('singularity_analysis')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (!analysisError && analysisData) {
        setAnalysis(analysisData as unknown as SingularityAnalysis);
      }

      // Fetch recent operations
      const { data: opsData, error: opsError } = await supabase
        .from('singularity_operations')
        .select('*')
        .order('started_at', { ascending: false })
        .limit(10);

      if (!opsError) {
        setOperations((opsData as SingularityOperation[]) || []);
      }

    } catch (error) {
      console.error('[SINGULARITY] Error fetching data:', error);
    }
  }, []);

  useEffect(() => {
    fetchData();

    // Subscribe to realtime updates
    const reposChannel = supabase
      .channel('singularity-repos')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'singularity_repos' },
        () => fetchData()
      )
      .subscribe();

    const opsChannel = supabase
      .channel('singularity-ops')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'singularity_operations' },
        () => fetchData()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(reposChannel);
      supabase.removeChannel(opsChannel);
    };
  }, [fetchData]);

  // Execute singularity action
  const executeAction = useCallback(async (action: 'init' | 'absorb' | 'analyze' | 'full_run' | 'status') => {
    setIsLoading(true);
    setCurrentOperation(action);

    try {
      toast({
        title: "SINGULARITY",
        description: `Ejecutando: ${action.toUpperCase()}...`,
      });

      const { data, error } = await supabase.functions.invoke('tamv-singularity', {
        body: { action }
      });

      if (error) throw error;

      toast({
        title: "SINGULARITY",
        description: data.message || `${action} completado`,
      });

      // Refresh data
      await fetchData();

      return data;
    } catch (error) {
      console.error('[SINGULARITY] Action error:', error);
      toast({
        title: "Error",
        description: `Error en ${action}: ${String(error)}`,
        variant: "destructive",
      });
      throw error;
    } finally {
      setIsLoading(false);
      setCurrentOperation(null);
    }
  }, [toast, fetchData]);

  // Get stats
  const stats = {
    totalRepos: repos.length,
    analyzedRepos: repos.filter(r => r.last_analyzed_at).length,
    totalStars: repos.reduce((sum, r) => sum + (r.stars || 0), 0),
    totalForks: repos.reduce((sum, r) => sum + (r.forks || 0), 0),
    domains: {
      documentation: repos.filter(r => r.domain === 'documentation').length,
      web: repos.filter(r => r.domain === 'web').length,
      dreamspaces: repos.filter(r => r.domain === 'dreamspaces').length,
      backend: repos.filter(r => r.domain === 'backend').length,
      isabella: repos.filter(r => r.domain === 'isabella').length,
      tools: repos.filter(r => r.domain === 'tools').length,
    },
    languages: repos.reduce((acc, r) => {
      if (r.language) {
        acc[r.language] = (acc[r.language] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>),
  };

  return {
    repos,
    analysis,
    operations,
    stats,
    isLoading,
    currentOperation,
    executeAction,
    fetchData,
  };
}
