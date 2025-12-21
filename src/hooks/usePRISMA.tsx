import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface ParadigmClaim {
  id: string;
  title: string;
  slug: string;
  category: string;
  statement: string;
  status: 'draft' | 'in_review' | 'validated' | 'disputed' | 'retired';
  evidence_level: 'high' | 'medium' | 'exploratory';
  origin: 'isabella_auto' | 'human' | 'mixed';
  record_type: 'world_record' | 'regional_first' | 'conceptual_innovation' | 'technical_breakthrough';
  visibility: 'public' | 'internal';
  is_featured: boolean;
  ranking_weight: number;
  book_pi_hash?: string;
  created_by?: string;
  created_at: string;
  validated_at?: string;
}

export interface EvidenceSource {
  id: string;
  claim_id: string;
  source_type: 'paper' | 'standard' | 'patent' | 'product' | 'record' | 'news' | 'repo' | 'book' | 'report';
  title: string;
  authors?: string;
  publication_year?: number;
  publication_venue?: string;
  doi?: string;
  url?: string;
  summary?: string;
  inclusion_decision: 'included' | 'excluded' | 'pending' | 'doubtful';
  quality_score: 'high' | 'medium' | 'low';
  bias_risk: 'low' | 'moderate' | 'high';
}

export interface PrismaRecord {
  id: string;
  claim_id: string;
  search_strategy: Record<string, unknown>;
  inclusion_criteria?: string;
  exclusion_criteria?: string;
  records_identified: number;
  records_screened: number;
  records_included: number;
  records_excluded: number;
  synthesis_summary?: string;
}

export interface RecognitionWallEntry {
  id: string;
  claim_id: string;
  headline: string;
  short_description?: string;
  display_order: number;
  tags: string[];
  badge_icon?: string;
  is_visible: boolean;
  view_count: number;
  claim?: ParadigmClaim;
}

export function usePRISMA() {
  const [claims, setClaims] = useState<ParadigmClaim[]>([]);
  const [wallEntries, setWallEntries] = useState<RecognitionWallEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchClaims = useCallback(async (status?: string) => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('paradigm_claims')
        .select('*')
        .order('ranking_weight', { ascending: false });

      if (status) {
        query = query.eq('status', status);
      }

      const { data, error } = await query;

      if (error) throw error;
      setClaims(data as ParadigmClaim[]);
    } catch (error) {
      console.error('Error fetching claims:', error);
      toast({
        title: "Error",
        description: "No se pudieron cargar los claims",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const fetchWallEntries = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data: entries, error } = await supabase
        .from('recognition_wall_entries')
        .select('*')
        .eq('is_visible', true)
        .order('display_order', { ascending: true });

      if (error) throw error;

      // Fetch associated claims
      const claimIds = entries?.map(e => e.claim_id) || [];
      if (claimIds.length > 0) {
        const { data: claimsData } = await supabase
          .from('paradigm_claims')
          .select('*')
          .in('id', claimIds);

        const entriesWithClaims = entries?.map(entry => ({
          ...entry,
          claim: claimsData?.find(c => c.id === entry.claim_id)
        })) as RecognitionWallEntry[];

        setWallEntries(entriesWithClaims);
      } else {
        setWallEntries([]);
      }
    } catch (error) {
      console.error('Error fetching wall entries:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createClaim = useCallback(async (claim: Partial<ParadigmClaim>) => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const slug = claim.title?.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || 'claim-' + Date.now();
      
      const { data, error } = await supabase
        .from('paradigm_claims')
        .insert([{
          title: claim.title || 'Sin título',
          slug,
          statement: claim.statement || '',
          category: claim.category || 'general',
          status: claim.status || 'draft',
          evidence_level: claim.evidence_level || 'exploratory',
          origin: claim.origin || 'human',
          record_type: claim.record_type || 'conceptual_innovation',
          visibility: claim.visibility || 'public',
          is_featured: claim.is_featured || false,
          ranking_weight: claim.ranking_weight || 0,
          created_by: user?.id
        }])
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Claim creado",
        description: "El claim ha sido registrado exitosamente"
      });

      await fetchClaims();
      return data;
    } catch (error) {
      console.error('Error creating claim:', error);
      toast({
        title: "Error",
        description: "No se pudo crear el claim",
        variant: "destructive"
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [fetchClaims, toast]);

  const addEvidence = useCallback(async (evidence: Partial<EvidenceSource>) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('evidence_sources')
        .insert([{
          claim_id: evidence.claim_id!,
          source_type: evidence.source_type || 'paper',
          title: evidence.title || 'Sin título',
          authors: evidence.authors,
          publication_year: evidence.publication_year,
          publication_venue: evidence.publication_venue,
          doi: evidence.doi,
          url: evidence.url,
          summary: evidence.summary,
          inclusion_decision: evidence.inclusion_decision || 'pending',
          quality_score: evidence.quality_score || 'medium',
          bias_risk: evidence.bias_risk || 'low'
        }])
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Evidencia agregada",
        description: "La fuente ha sido registrada"
      });

      return data;
    } catch (error) {
      console.error('Error adding evidence:', error);
      toast({
        title: "Error",
        description: "No se pudo agregar la evidencia",
        variant: "destructive"
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const getClaimEvidence = useCallback(async (claimId: string) => {
    try {
      const { data, error } = await supabase
        .from('evidence_sources')
        .select('*')
        .eq('claim_id', claimId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as EvidenceSource[];
    } catch (error) {
      console.error('Error fetching evidence:', error);
      return [];
    }
  }, []);

  const getPrismaRecord = useCallback(async (claimId: string) => {
    try {
      const { data, error } = await supabase
        .from('prisma_records')
        .select('*')
        .eq('claim_id', claimId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data as PrismaRecord | null;
    } catch (error) {
      console.error('Error fetching PRISMA record:', error);
      return null;
    }
  }, []);

  const updateClaimStatus = useCallback(async (claimId: string, status: ParadigmClaim['status']) => {
    try {
      const updateData: Record<string, unknown> = { status };
      if (status === 'validated') {
        updateData.validated_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from('paradigm_claims')
        .update(updateData)
        .eq('id', claimId);

      if (error) throw error;

      toast({
        title: "Estado actualizado",
        description: `Claim marcado como ${status}`
      });

      await fetchClaims();
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        title: "Error",
        description: "No se pudo actualizar el estado",
        variant: "destructive"
      });
    }
  }, [fetchClaims, toast]);

  const getStats = useCallback(() => {
    const validated = claims.filter(c => c.status === 'validated').length;
    const inReview = claims.filter(c => c.status === 'in_review').length;
    const worldRecords = claims.filter(c => c.record_type === 'world_record').length;
    const featured = claims.filter(c => c.is_featured).length;

    return {
      total: claims.length,
      validated,
      inReview,
      worldRecords,
      featured,
      byCategory: claims.reduce((acc, c) => {
        acc[c.category] = (acc[c.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    };
  }, [claims]);

  useEffect(() => {
    fetchClaims();
    fetchWallEntries();
  }, [fetchClaims, fetchWallEntries]);

  return {
    claims,
    wallEntries,
    isLoading,
    fetchClaims,
    fetchWallEntries,
    createClaim,
    addEvidence,
    getClaimEvidence,
    getPrismaRecord,
    updateClaimStatus,
    stats: getStats()
  };
}
