import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Atom, 
  GitBranch, 
  Database, 
  Play, 
  Zap,
  Star,
  GitFork,
  Code,
  FileText,
  Layers,
  Brain,
  Wrench,
  Globe,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertCircle,
  Terminal,
  Activity
} from "lucide-react";
import { motion } from "framer-motion";
import { useSingularity } from "@/hooks/useSingularity";

const domainIcons: Record<string, any> = {
  documentation: FileText,
  web: Globe,
  dreamspaces: Layers,
  backend: Database,
  isabella: Brain,
  tools: Wrench,
};

const domainColors: Record<string, string> = {
  documentation: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  web: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  dreamspaces: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  backend: 'bg-green-500/20 text-green-400 border-green-500/30',
  isabella: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  tools: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

export default function Singularity() {
  const { 
    repos, 
    analysis, 
    operations, 
    stats, 
    isLoading, 
    currentOperation,
    executeAction 
  } = useSingularity();

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent flex items-center gap-3">
              <Atom className="w-12 h-12 animate-pulse" />
              TAMV Singularity
            </h1>
            <p className="text-muted-foreground text-lg">
              Hoyo Negro - Absorción y Cartografía de Repositorios TAMV
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Perfil origen: <span className="text-primary">github.com/OsoPanda1</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button 
              onClick={() => executeAction('init')} 
              disabled={isLoading}
              variant="outline"
            >
              <Database className="w-4 h-4 mr-2" />
              Init
            </Button>
            <Button 
              onClick={() => executeAction('absorb')} 
              disabled={isLoading}
              variant="outline"
            >
              <GitBranch className="w-4 h-4 mr-2" />
              Absorb
            </Button>
            <Button 
              onClick={() => executeAction('analyze')} 
              disabled={isLoading}
              variant="outline"
            >
              <Activity className="w-4 h-4 mr-2" />
              Analyze
            </Button>
            <Button 
              onClick={() => executeAction('full_run')} 
              disabled={isLoading}
              className="bg-gradient-to-r from-primary to-accent"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Zap className="w-4 h-4 mr-2" />
              )}
              Full Run
            </Button>
          </div>
        </div>

        {/* Current Operation Banner */}
        {currentOperation && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card className="glass-tamv p-4 border-primary/50">
              <div className="flex items-center gap-4">
                <RefreshCw className="w-6 h-6 animate-spin text-primary" />
                <div className="flex-1">
                  <p className="font-bold text-primary">Ejecutando: {currentOperation.toUpperCase()}</p>
                  <Progress className="h-2 mt-2" value={undefined} />
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          <Card className="glass-tamv p-4 text-center">
            <GitBranch className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-3xl font-bold">{stats.totalRepos}</p>
            <p className="text-xs text-muted-foreground">Total Repos</p>
          </Card>
          <Card className="glass-tamv p-4 text-center">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-400" />
            <p className="text-3xl font-bold">{stats.analyzedRepos}</p>
            <p className="text-xs text-muted-foreground">Analizados</p>
          </Card>
          <Card className="glass-tamv p-4 text-center">
            <Star className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
            <p className="text-3xl font-bold">{stats.totalStars}</p>
            <p className="text-xs text-muted-foreground">Estrellas</p>
          </Card>
          <Card className="glass-tamv p-4 text-center">
            <GitFork className="w-8 h-8 mx-auto mb-2 text-blue-400" />
            <p className="text-3xl font-bold">{stats.totalForks}</p>
            <p className="text-xs text-muted-foreground">Forks</p>
          </Card>
          <Card className="glass-tamv p-4 text-center">
            <Code className="w-8 h-8 mx-auto mb-2 text-purple-400" />
            <p className="text-3xl font-bold">{Object.keys(stats.languages).length}</p>
            <p className="text-xs text-muted-foreground">Lenguajes</p>
          </Card>
          <Card className="glass-tamv p-4 text-center">
            <Layers className="w-8 h-8 mx-auto mb-2 text-pink-400" />
            <p className="text-3xl font-bold">6</p>
            <p className="text-xs text-muted-foreground">Dominios</p>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="repos" className="space-y-6">
          <TabsList className="glass-tamv">
            <TabsTrigger value="repos">Repositorios ({stats.totalRepos})</TabsTrigger>
            <TabsTrigger value="domains">Dominios</TabsTrigger>
            <TabsTrigger value="analysis">Análisis</TabsTrigger>
            <TabsTrigger value="operations">Operaciones</TabsTrigger>
            <TabsTrigger value="migration">Plan de Migración</TabsTrigger>
          </TabsList>

          {/* Repositories Tab */}
          <TabsContent value="repos">
            <Card className="glass-tamv p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <GitBranch className="w-5 h-5" />
                Repositorios TAMV Oficiales
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {repos.map((repo, index) => {
                  const DomainIcon = domainIcons[repo.domain || 'web'] || Globe;
                  const domainColor = domainColors[repo.domain || 'web'];
                  
                  return (
                    <motion.div
                      key={repo.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                    >
                      <Card className="glass-tamv p-4 h-full hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary/50">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <DomainIcon className="w-4 h-4 text-primary" />
                            <h4 className="font-semibold text-sm truncate">{repo.repo_name}</h4>
                          </div>
                          {repo.last_analyzed_at && (
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          )}
                        </div>
                        
                        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                          {repo.description || "Sin descripción"}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="outline" className={domainColor}>
                            {repo.domain || 'web'}
                          </Badge>
                          {repo.language && (
                            <Badge variant="outline" className="text-xs">
                              {repo.language}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            {repo.stars}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork className="w-3 h-3" />
                            {repo.forks}
                          </span>
                        </div>

                        {repo.metadata?.html_url && (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="mt-3 w-full text-xs"
                            onClick={() => window.open(repo.metadata.html_url, '_blank')}
                          >
                            Ver en GitHub
                          </Button>
                        )}
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          </TabsContent>

          {/* Domains Tab */}
          <TabsContent value="domains">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(stats.domains).map(([domain, count]) => {
                const DomainIcon = domainIcons[domain] || Globe;
                const domainRepos = repos.filter(r => r.domain === domain);
                
                return (
                  <Card key={domain} className="glass-tamv p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 rounded-lg ${domainColors[domain]}`}>
                        <DomainIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold capitalize">{domain}</h3>
                        <p className="text-sm text-muted-foreground">{count} repositorios</p>
                      </div>
                    </div>
                    
                    <ScrollArea className="h-40">
                      <ul className="space-y-2">
                        {domainRepos.map(repo => (
                          <li key={repo.id} className="flex items-center gap-2 text-sm">
                            <CheckCircle className={`w-3 h-3 ${repo.last_analyzed_at ? 'text-green-400' : 'text-muted-foreground'}`} />
                            <span className="truncate">{repo.repo_name}</span>
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-tamv p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Lenguajes de Programación
                </h3>
                <div className="space-y-3">
                  {Object.entries(stats.languages)
                    .sort(([, a], [, b]) => b - a)
                    .map(([language, count]) => (
                      <div key={language}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{language}</span>
                          <span className="text-sm text-muted-foreground">{count} repos</span>
                        </div>
                        <Progress 
                          value={(count / stats.totalRepos) * 100} 
                          className="h-2"
                        />
                      </div>
                    ))}
                </div>
              </Card>

              <Card className="glass-tamv p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Duplicados Potenciales
                </h3>
                {analysis?.duplicates_found && analysis.duplicates_found.length > 0 ? (
                  <div className="space-y-4">
                    {analysis.duplicates_found.map((dup: any, index: number) => (
                      <div key={index} className="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/30">
                        <p className="font-medium text-yellow-400 mb-2">Patrón: "{dup.pattern}"</p>
                        <ul className="text-sm space-y-1">
                          {dup.repos.map((repo: string, i: number) => (
                            <li key={i} className="text-muted-foreground">• {repo}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">Ejecuta "Analyze" para detectar duplicados</p>
                )}
              </Card>

              {analysis && (
                <Card className="glass-tamv p-6 lg:col-span-2">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Último Análisis
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <p className="text-3xl font-bold">{analysis.report_data?.totalRepos || 0}</p>
                      <p className="text-xs text-muted-foreground">Repos Totales</p>
                    </div>
                    <div className="text-center p-4 bg-yellow-500/10 rounded-lg">
                      <p className="text-3xl font-bold">{analysis.report_data?.totalStars || 0}</p>
                      <p className="text-xs text-muted-foreground">Estrellas</p>
                    </div>
                    <div className="text-center p-4 bg-blue-500/10 rounded-lg">
                      <p className="text-3xl font-bold">{analysis.report_data?.totalForks || 0}</p>
                      <p className="text-xs text-muted-foreground">Forks</p>
                    </div>
                    <div className="text-center p-4 bg-green-500/10 rounded-lg">
                      <p className="text-3xl font-bold">{Object.keys(analysis.report_data?.languageStats || {}).length}</p>
                      <p className="text-xs text-muted-foreground">Lenguajes</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    Analizado: {new Date(analysis.created_at).toLocaleString('es-MX')}
                  </p>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Operations Tab */}
          <TabsContent value="operations">
            <Card className="glass-tamv p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Terminal className="w-5 h-5" />
                Historial de Operaciones
              </h3>
              <ScrollArea className="h-[500px]">
                <div className="space-y-4">
                  {operations.map((op) => (
                    <Card key={op.id} className="p-4 bg-background/50">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {op.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : op.status === 'running' ? (
                            <RefreshCw className="w-5 h-5 text-primary animate-spin" />
                          ) : op.status === 'failed' ? (
                            <AlertCircle className="w-5 h-5 text-red-400" />
                          ) : (
                            <Clock className="w-5 h-5 text-muted-foreground" />
                          )}
                          <span className="font-bold uppercase">{op.operation_type}</span>
                        </div>
                        <Badge variant={op.status === 'completed' ? 'default' : op.status === 'failed' ? 'destructive' : 'outline'}>
                          {op.status}
                        </Badge>
                      </div>
                      
                      <div className="text-sm text-muted-foreground mb-2">
                        <p>Procesados: {op.repos_processed} / {op.repos_total}</p>
                        <p>Inicio: {new Date(op.started_at).toLocaleString('es-MX')}</p>
                        {op.completed_at && (
                          <p>Fin: {new Date(op.completed_at).toLocaleString('es-MX')}</p>
                        )}
                      </div>

                      {op.error_message && (
                        <p className="text-red-400 text-sm">{op.error_message}</p>
                      )}

                      {op.log_data && op.log_data.length > 0 && (
                        <details className="mt-2">
                          <summary className="cursor-pointer text-xs text-primary">Ver logs ({op.log_data.length})</summary>
                          <pre className="mt-2 p-2 bg-black/50 rounded text-xs overflow-auto max-h-40">
                            {JSON.stringify(op.log_data, null, 2)}
                          </pre>
                        </details>
                      )}
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </Card>
          </TabsContent>

          {/* Migration Plan Tab */}
          <TabsContent value="migration">
            <Card className="glass-tamv p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Layers className="w-5 h-5" />
                Plan de Migración al Monorepo Madre
              </h3>
              
              <div className="space-y-6">
                {analysis?.migration_plan && Object.entries(analysis.migration_plan).map(([phase, data]: [string, any]) => (
                  <div key={phase} className="p-4 border border-border/50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Badge variant={data.priority === 'critical' ? 'destructive' : data.priority === 'high' ? 'default' : 'outline'}>
                          {data.priority}
                        </Badge>
                        <h4 className="font-bold">{data.name}</h4>
                      </div>
                      <code className="text-xs bg-primary/20 px-2 py-1 rounded">{data.target}</code>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {data.repos?.map((repo: string) => (
                        <Badge key={repo} variant="outline" className="text-xs">
                          {repo}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}

                {!analysis?.migration_plan && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">Ejecuta "Analyze" para generar el plan de migración</p>
                    <Button onClick={() => executeAction('analyze')} disabled={isLoading}>
                      <Activity className="w-4 h-4 mr-2" />
                      Generar Plan
                    </Button>
                  </div>
                )}
              </div>

              {/* Monorepo Structure Preview */}
              <div className="mt-8 p-4 bg-black/30 rounded-lg">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <Terminal className="w-4 h-4" />
                  Estructura del Monorepo Madre
                </h4>
                <pre className="text-xs text-muted-foreground overflow-auto">
{`tamv-core-singularity/
├── apps/
│   ├── web/                # App principal social/metaverso
│   ├── xr/                 # Experiencias XR/WebXR
│   ├── banco/              # Banco TAMV
│   ├── puentes/            # Puentes Oníricos
│   └── dev-hub/            # Portal developers + Codex
├── backend/
│   ├── api-gateway/
│   └── services/
│       ├── identity/
│       ├── tamvcrums/
│       ├── dreamspaces/
│       ├── economy/
│       └── notifications/
├── packages/
│   ├── ui/
│   ├── isabella-core/
│   ├── tamv-core-domain/
│   └── telemetry/
├── docs/
│   ├── codex/
│   ├── api/
│   └── dev-hub/
├── absorbed/               # Repos absorbidos (con historia)
│   ├── repo-docs-hub/
│   ├── tamv-digital-nexus/
│   ├── dreamspace-nexus/
│   └── ...
├── .singularity-state.json
├── ANALYSIS.md
├── MIGRATION_PLAN.md
├── CODEOWNERS
└── README.md`}
                </pre>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
