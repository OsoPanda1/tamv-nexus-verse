import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Github, 
  Star, 
  GitFork, 
  Code, 
  Calendar, 
  RefreshCw,
  TrendingUp,
  Activity
} from "lucide-react";
import { motion } from "framer-motion";
import { useGitHubIntegration } from "@/hooks/useGitHubIntegration";
import { Progress } from "@/components/ui/progress";

export default function DataGit() {
  const { profile, repositories, isLoading, lastUpdate, fetchGitHubData, analysis } = useGitHubIntegration();

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              <Github className="inline-block w-12 h-12 mb-2 mr-2" />
              DataGit Intelligence
            </h1>
            <p className="text-muted-foreground text-lg">
              Análisis en tiempo real del perfil de fundador OsoPanda1
            </p>
          </div>
          <Button onClick={fetchGitHubData} disabled={isLoading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
        </div>

        {lastUpdate && (
          <p className="text-sm text-muted-foreground mb-6">
            Última actualización: {lastUpdate.toLocaleString('es-MX')}
          </p>
        )}

        {profile && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <Card className="glass-tamv p-6 col-span-1">
              <div className="flex flex-col items-center text-center">
                <img
                  src={profile.avatar_url}
                  alt={profile.name}
                  className="w-32 h-32 rounded-full mb-4 border-4 border-primary"
                />
                <h2 className="text-2xl font-bold mb-2">{profile.name}</h2>
                <p className="text-primary mb-2">@{profile.login}</p>
                <p className="text-sm text-muted-foreground mb-4">{profile.bio}</p>
                <div className="grid grid-cols-3 gap-4 w-full">
                  <div>
                    <p className="text-2xl font-bold">{profile.public_repos}</p>
                    <p className="text-xs text-muted-foreground">Repos</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{profile.followers}</p>
                    <p className="text-xs text-muted-foreground">Seguidores</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{profile.following}</p>
                    <p className="text-xs text-muted-foreground">Siguiendo</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="glass-tamv p-6 col-span-1 lg:col-span-2">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Análisis de Actividad
              </h3>
              {analysis && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="glass-tamv p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="w-5 h-5 text-yellow-500" />
                        <span className="text-2xl font-bold">{analysis.totalStars}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Total de Estrellas</p>
                    </div>
                    <div className="glass-tamv p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <GitFork className="w-5 h-5 text-blue-500" />
                        <span className="text-2xl font-bold">{analysis.totalForks}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Total de Forks</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Code className="w-4 h-4" />
                      Lenguajes de Programación
                    </h4>
                    <div className="space-y-2">
                      {Object.entries(analysis.languages)
                        .sort(([, a], [, b]) => b - a)
                        .slice(0, 5)
                        .map(([language, count]) => (
                          <div key={language}>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm font-medium">{language}</span>
                              <span className="text-sm text-muted-foreground">{count} repos</span>
                            </div>
                            <Progress 
                              value={(count / analysis.totalRepos) * 100} 
                              className="h-2"
                            />
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </div>
        )}

        <Card className="glass-tamv p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Repositorios Recientes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {repositories.slice(0, 9).map((repo, index) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="glass-tamv p-4 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="flex flex-col h-full">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-sm flex-1">{repo.name}</h4>
                      {repo.language && (
                        <Badge variant="outline" className="text-xs">
                          {repo.language}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 flex-1">
                      {repo.description || "Sin descripción"}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3 h-3" />
                        {repo.forks_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(repo.updated_at).toLocaleDateString('es-MX')}
                      </span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="mt-3 w-full"
                      onClick={() => window.open(repo.html_url, '_blank')}
                    >
                      Ver en GitHub
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
