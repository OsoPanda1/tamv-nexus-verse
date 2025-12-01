import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GITHUB_USER = "OsoPanda1";
const DOMAIN_CLASSIFICATION: Record<string, string[]> = {
  documentation: ['repo-docs-hub', 'TAMV-EL-METAVERSO', 'tamv-nexus-guide', 'ecosistema-tamv', 'compilacion-maestre', 'tamv-md-x4'],
  web: ['tamv-digital-nexus', 'tamv-horizon', 'tamv-universe-online', 'metaverso-latino-tamv-online', 'tamv-nexus-5a42ef0d', 'tamv-nexus', 'tamv-nexus-verse', 'tamv-nova-verse', 'tamv-sentient-digital-nexus', 'tamv-unify-nexus', 'tamv-lovable-nexus', 'tamv-mdx4-nexus', 'svelte-lit-vite-fix'],
  dreamspaces: ['dreamspace-nexus', 'tamv-dreamforge', 'sensory-nexus', 'metaverso-tamv-md-x4'],
  backend: ['tamv-sovereign-api', 'tamv-nexus-core'],
  isabella: ['-tamv-isabella-core', 'isabella-alma-digital'],
  tools: ['Anubis-I-O-Telegrambot', 'code-clinic-crew', 'v0-metaaa'],
};

interface GitHubRepo {
  name: string;
  description: string | null;
  default_branch: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  html_url: string;
  size: number;
}

interface GitHubContent {
  name: string;
  path: string;
  type: 'file' | 'dir';
  size?: number;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const githubToken = Deno.env.get('GITHUB_TOKEN');

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { action } = await req.json();
    console.log(`[SINGULARITY] Action requested: ${action}`);

    const githubHeaders: HeadersInit = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'TAMV-Singularity',
    };

    if (githubToken) {
      githubHeaders['Authorization'] = `token ${githubToken}`;
    }

    switch (action) {
      case 'init': {
        console.log('[SINGULARITY] Initializing system...');
        
        // Create operation log
        const { data: operation, error: opError } = await supabase
          .from('singularity_operations')
          .insert({
            operation_type: 'init',
            status: 'running',
            repos_total: 30,
          })
          .select()
          .single();

        if (opError) throw opError;

        // Get list of repos from database
        const { data: repos, error: reposError } = await supabase
          .from('singularity_repos')
          .select('*');

        if (reposError) throw reposError;

        // Update operation as completed
        await supabase
          .from('singularity_operations')
          .update({
            status: 'completed',
            repos_processed: repos?.length || 0,
            completed_at: new Date().toISOString(),
            log_data: [{ message: 'System initialized', timestamp: new Date().toISOString() }]
          })
          .eq('id', operation.id);

        return new Response(JSON.stringify({
          success: true,
          message: 'Singularity initialized',
          repos_count: repos?.length || 0,
          operation_id: operation.id
        }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      case 'absorb': {
        console.log('[SINGULARITY] Starting absorption process...');

        // Create operation log
        const { data: operation, error: opError } = await supabase
          .from('singularity_operations')
          .insert({
            operation_type: 'absorb',
            status: 'running',
            repos_total: 30,
          })
          .select()
          .single();

        if (opError) throw opError;

        // Get all repos
        const { data: repos, error: reposError } = await supabase
          .from('singularity_repos')
          .select('*');

        if (reposError) throw reposError;

        const logs: any[] = [];
        let processed = 0;

        for (const repo of repos || []) {
          try {
            console.log(`[SINGULARITY] Fetching repo: ${repo.repo_name}`);
            
            const repoResponse = await fetch(
              `https://api.github.com/repos/${GITHUB_USER}/${repo.repo_name}`,
              { headers: githubHeaders }
            );

            if (!repoResponse.ok) {
              logs.push({
                repo: repo.repo_name,
                status: 'error',
                message: `Failed to fetch: ${repoResponse.status}`,
                timestamp: new Date().toISOString()
              });
              continue;
            }

            const repoData: GitHubRepo = await repoResponse.json();

            // Update repo info
            await supabase
              .from('singularity_repos')
              .update({
                default_branch: repoData.default_branch,
                stars: repoData.stargazers_count,
                forks: repoData.forks_count,
                language: repoData.language,
                description: repoData.description,
                last_analyzed_at: new Date().toISOString(),
                metadata: {
                  html_url: repoData.html_url,
                  size: repoData.size,
                  updated_at: repoData.updated_at
                }
              })
              .eq('id', repo.id);

            processed++;
            logs.push({
              repo: repo.repo_name,
              status: 'success',
              stars: repoData.stargazers_count,
              language: repoData.language,
              timestamp: new Date().toISOString()
            });

            // Small delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 100));

          } catch (error) {
            console.error(`[SINGULARITY] Error processing ${repo.repo_name}:`, error);
            logs.push({
              repo: repo.repo_name,
              status: 'error',
              message: String(error),
              timestamp: new Date().toISOString()
            });
          }
        }

        // Update operation as completed
        await supabase
          .from('singularity_operations')
          .update({
            status: 'completed',
            repos_processed: processed,
            completed_at: new Date().toISOString(),
            log_data: logs
          })
          .eq('id', operation.id);

        return new Response(JSON.stringify({
          success: true,
          message: 'Absorption complete',
          processed,
          total: repos?.length || 0,
          operation_id: operation.id
        }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      case 'analyze': {
        console.log('[SINGULARITY] Starting analysis...');

        // Create operation log
        const { data: operation, error: opError } = await supabase
          .from('singularity_operations')
          .insert({
            operation_type: 'analyze',
            status: 'running',
            repos_total: 30,
          })
          .select()
          .single();

        if (opError) throw opError;

        // Get all repos
        const { data: repos, error: reposError } = await supabase
          .from('singularity_repos')
          .select('*');

        if (reposError) throw reposError;

        // Build domains map
        const domainsMap: Record<string, any[]> = {
          documentation: [],
          web: [],
          dreamspaces: [],
          backend: [],
          isabella: [],
          tools: [],
        };

        // Language stats
        const languageStats: Record<string, number> = {};
        let totalStars = 0;
        let totalForks = 0;

        for (const repo of repos || []) {
          const domain = repo.domain || 'web';
          if (domainsMap[domain]) {
            domainsMap[domain].push({
              name: repo.repo_name,
              stars: repo.stars,
              language: repo.language,
              description: repo.description
            });
          }

          if (repo.language) {
            languageStats[repo.language] = (languageStats[repo.language] || 0) + 1;
          }

          totalStars += repo.stars || 0;
          totalForks += repo.forks || 0;
        }

        // Generate migration plan
        const migrationPlan = {
          phase1: {
            name: 'Core Documentation',
            repos: DOMAIN_CLASSIFICATION.documentation,
            target: 'docs/',
            priority: 'high'
          },
          phase2: {
            name: 'Backend Services',
            repos: DOMAIN_CLASSIFICATION.backend,
            target: 'backend/',
            priority: 'high'
          },
          phase3: {
            name: 'Isabella AI Core',
            repos: DOMAIN_CLASSIFICATION.isabella,
            target: 'packages/isabella-core/',
            priority: 'critical'
          },
          phase4: {
            name: 'Web Applications',
            repos: DOMAIN_CLASSIFICATION.web,
            target: 'apps/web/',
            priority: 'medium'
          },
          phase5: {
            name: 'DreamSpaces & XR',
            repos: DOMAIN_CLASSIFICATION.dreamspaces,
            target: 'apps/xr/',
            priority: 'medium'
          },
          phase6: {
            name: 'Tools & Infrastructure',
            repos: DOMAIN_CLASSIFICATION.tools,
            target: 'tools/',
            priority: 'low'
          }
        };

        // Detect potential duplicates based on repo names
        const duplicates: any[] = [];
        const namePatterns = ['tamv-nexus', 'dreamspace', 'metaverso', 'isabella'];
        
        for (const pattern of namePatterns) {
          const matches = repos?.filter(r => 
            r.repo_name.toLowerCase().includes(pattern)
          ) || [];
          
          if (matches.length > 1) {
            duplicates.push({
              pattern,
              repos: matches.map(m => m.repo_name),
              count: matches.length
            });
          }
        }

        // Create analysis report
        const { data: analysis, error: analysisError } = await supabase
          .from('singularity_analysis')
          .insert({
            analysis_type: 'full',
            report_data: {
              totalRepos: repos?.length || 0,
              totalStars,
              totalForks,
              languageStats,
              lastAnalyzed: new Date().toISOString()
            },
            domains_map: domainsMap,
            duplicates_found: duplicates,
            migration_plan: migrationPlan,
            total_repos: repos?.length || 0
          })
          .select()
          .single();

        if (analysisError) throw analysisError;

        // Update operation as completed
        await supabase
          .from('singularity_operations')
          .update({
            status: 'completed',
            repos_processed: repos?.length || 0,
            completed_at: new Date().toISOString(),
            log_data: [{ 
              message: 'Analysis complete', 
              totalRepos: repos?.length,
              duplicatesFound: duplicates.length,
              timestamp: new Date().toISOString() 
            }]
          })
          .eq('id', operation.id);

        return new Response(JSON.stringify({
          success: true,
          message: 'Analysis complete',
          analysis_id: analysis.id,
          summary: {
            totalRepos: repos?.length || 0,
            totalStars,
            totalForks,
            languageStats,
            domains: Object.keys(domainsMap).map(k => ({ name: k, count: domainsMap[k].length })),
            duplicatesFound: duplicates.length
          }
        }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      case 'full_run': {
        console.log('[SINGULARITY] Starting full run...');

        // Create operation log
        const { data: operation, error: opError } = await supabase
          .from('singularity_operations')
          .insert({
            operation_type: 'full_run',
            status: 'running',
            repos_total: 30,
          })
          .select()
          .single();

        if (opError) throw opError;

        // Execute init, absorb, analyze in sequence
        const results: any = { init: null, absorb: null, analyze: null };
        
        // Simulate the sequence (in real implementation, would call each action)
        // For now, just trigger the absorb and analyze operations
        
        const { data: repos, error: reposError } = await supabase
          .from('singularity_repos')
          .select('*');

        if (reposError) throw reposError;

        let processed = 0;
        const logs: any[] = [];

        // Absorb each repo
        for (const repo of repos || []) {
          try {
            const repoResponse = await fetch(
              `https://api.github.com/repos/${GITHUB_USER}/${repo.repo_name}`,
              { headers: githubHeaders }
            );

            if (repoResponse.ok) {
              const repoData: GitHubRepo = await repoResponse.json();
              
              await supabase
                .from('singularity_repos')
                .update({
                  default_branch: repoData.default_branch,
                  stars: repoData.stargazers_count,
                  forks: repoData.forks_count,
                  language: repoData.language,
                  description: repoData.description,
                  last_analyzed_at: new Date().toISOString(),
                  metadata: {
                    html_url: repoData.html_url,
                    size: repoData.size,
                    updated_at: repoData.updated_at
                  }
                })
                .eq('id', repo.id);

              processed++;
              logs.push({
                repo: repo.repo_name,
                status: 'absorbed',
                timestamp: new Date().toISOString()
              });
            }

            await new Promise(resolve => setTimeout(resolve, 100));
          } catch (error) {
            logs.push({
              repo: repo.repo_name,
              status: 'error',
              message: String(error),
              timestamp: new Date().toISOString()
            });
          }
        }

        // Update operation as completed
        await supabase
          .from('singularity_operations')
          .update({
            status: 'completed',
            repos_processed: processed,
            completed_at: new Date().toISOString(),
            log_data: logs
          })
          .eq('id', operation.id);

        return new Response(JSON.stringify({
          success: true,
          message: 'Full run complete',
          processed,
          total: repos?.length || 0,
          operation_id: operation.id
        }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      case 'status': {
        // Get latest operation
        const { data: latestOp, error: opError } = await supabase
          .from('singularity_operations')
          .select('*')
          .order('started_at', { ascending: false })
          .limit(1)
          .single();

        // Get repos summary
        const { data: repos, error: reposError } = await supabase
          .from('singularity_repos')
          .select('*');

        // Get latest analysis
        const { data: latestAnalysis, error: analysisError } = await supabase
          .from('singularity_analysis')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        const analyzedCount = repos?.filter(r => r.last_analyzed_at).length || 0;

        return new Response(JSON.stringify({
          success: true,
          status: {
            lastOperation: latestOp || null,
            lastAnalysis: latestAnalysis || null,
            repos: {
              total: repos?.length || 0,
              analyzed: analyzedCount,
              pending: (repos?.length || 0) - analyzedCount
            }
          }
        }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      default:
        return new Response(JSON.stringify({
          success: false,
          error: 'Unknown action'
        }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 });
    }

  } catch (error) {
    console.error('[SINGULARITY] Error:', error);
    return new Response(JSON.stringify({
      success: false,
      error: String(error)
    }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 });
  }
});
