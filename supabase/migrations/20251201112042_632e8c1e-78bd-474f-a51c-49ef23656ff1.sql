-- Create table for singularity repository state
CREATE TABLE public.singularity_repos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  repo_name TEXT NOT NULL UNIQUE,
  github_user TEXT NOT NULL DEFAULT 'OsoPanda1',
  domain TEXT,
  last_absorbed_sha TEXT,
  default_branch TEXT DEFAULT 'main',
  stars INTEGER DEFAULT 0,
  forks INTEGER DEFAULT 0,
  language TEXT,
  description TEXT,
  last_analyzed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Create table for singularity analysis reports
CREATE TABLE public.singularity_analysis (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  analysis_type TEXT NOT NULL, -- 'full', 'domains', 'duplicates', 'migration_plan'
  report_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  domains_map JSONB DEFAULT '{}'::jsonb,
  duplicates_found JSONB DEFAULT '[]'::jsonb,
  migration_plan JSONB DEFAULT '{}'::jsonb,
  total_repos INTEGER DEFAULT 0,
  total_files INTEGER DEFAULT 0,
  total_lines INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for singularity operations log
CREATE TABLE public.singularity_operations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  operation_type TEXT NOT NULL, -- 'init', 'absorb', 'analyze', 'full_run'
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'running', 'completed', 'failed'
  repos_processed INTEGER DEFAULT 0,
  repos_total INTEGER DEFAULT 0,
  error_message TEXT,
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE,
  log_data JSONB DEFAULT '[]'::jsonb
);

-- Enable RLS
ALTER TABLE public.singularity_repos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.singularity_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.singularity_operations ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Public read for institutional transparency
CREATE POLICY "Anyone can view singularity repos" 
ON public.singularity_repos FOR SELECT USING (true);

CREATE POLICY "Anyone can view singularity analysis" 
ON public.singularity_analysis FOR SELECT USING (true);

CREATE POLICY "Anyone can view singularity operations" 
ON public.singularity_operations FOR SELECT USING (true);

-- Insert/Update policies for system operations (service role)
CREATE POLICY "Service can manage singularity repos" 
ON public.singularity_repos FOR ALL USING (true);

CREATE POLICY "Service can manage singularity analysis" 
ON public.singularity_analysis FOR ALL USING (true);

CREATE POLICY "Service can manage singularity operations" 
ON public.singularity_operations FOR ALL USING (true);

-- Insert the 30 official TAMV repos
INSERT INTO public.singularity_repos (repo_name, domain) VALUES
  ('repo-docs-hub', 'documentation'),
  ('tamv-digital-nexus', 'web'),
  ('dreamspace-nexus', 'dreamspaces'),
  ('tamv-horizon', 'web'),
  ('tamv-universe-online', 'web'),
  ('metaverso-latino-tamv-online', 'web'),
  ('tamv-sovereign-api', 'backend'),
  ('tamv-nexus-5a42ef0d', 'web'),
  ('tamv-nexus', 'web'),
  ('TAMV-EL-METAVERSO', 'documentation'),
  ('tamv-nexus-verse', 'web'),
  ('-tamv-isabella-core', 'isabella'),
  ('tamv-nexus-guide', 'documentation'),
  ('ecosistema-tamv', 'documentation'),
  ('tamv-nova-verse', 'web'),
  ('tamv-sentient-digital-nexus', 'web'),
  ('tamv-unify-nexus', 'web'),
  ('tamv-nexus-core', 'backend'),
  ('tamv-lovable-nexus', 'web'),
  ('compilacion-maestre', 'documentation'),
  ('tamv-dreamforge', 'dreamspaces'),
  ('v0-metaaa', 'tools'),
  ('sensory-nexus', 'dreamspaces'),
  ('metaverso-tamv-md-x4', 'dreamspaces'),
  ('tamv-mdx4-nexus', 'web'),
  ('Anubis-I-O-Telegrambot', 'tools'),
  ('isabella-alma-digital', 'isabella'),
  ('code-clinic-crew', 'tools'),
  ('svelte-lit-vite-fix', 'web'),
  ('tamv-md-x4', 'documentation')
ON CONFLICT (repo_name) DO NOTHING;

-- Enable realtime for singularity tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.singularity_repos;
ALTER PUBLICATION supabase_realtime ADD TABLE public.singularity_operations;