import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

interface Repository {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GitHubProfile {
  login: string;
  name: string;
  bio: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

export function useGitHubIntegration() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const { toast } = useToast();

  const GITHUB_USERNAME = "OsoPanda1";

  const fetchGitHubData = useCallback(async () => {
    setIsLoading(true);
    try {
      // Fetch profile
      const profileResponse = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}`
      );
      if (!profileResponse.ok) throw new Error("Failed to fetch profile");
      const profileData = await profileResponse.json();
      setProfile(profileData);

      // Fetch repositories
      const reposResponse = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=20`
      );
      if (!reposResponse.ok) throw new Error("Failed to fetch repositories");
      const reposData = await reposResponse.json();
      setRepositories(reposData);

      setLastUpdate(new Date());
      
      toast({
        title: "DataGit actualizado",
        description: `Sincronización exitosa con perfil de ${GITHUB_USERNAME}`,
      });
    } catch (error) {
      console.error("Error fetching GitHub data:", error);
      toast({
        title: "Error de sincronización",
        description: "No se pudo conectar con GitHub",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  // Auto-sync on mount and every 30 minutes
  useEffect(() => {
    fetchGitHubData();
    const interval = setInterval(fetchGitHubData, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchGitHubData]);

  const analyzeRepositories = useCallback(() => {
    if (repositories.length === 0) return null;

    const languages = repositories.reduce((acc, repo) => {
      if (repo.language) {
        acc[repo.language] = (acc[repo.language] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    const totalStars = repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    const totalForks = repositories.reduce((sum, repo) => sum + repo.forks_count, 0);
    const mostRecentUpdate = repositories[0]?.updated_at;

    return {
      languages,
      totalStars,
      totalForks,
      mostRecentUpdate,
      totalRepos: repositories.length,
    };
  }, [repositories]);

  return {
    profile,
    repositories,
    isLoading,
    lastUpdate,
    fetchGitHubData,
    analysis: analyzeRepositories(),
  };
}
