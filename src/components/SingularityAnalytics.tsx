import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { motion } from "framer-motion";

interface SingularityAnalyticsProps {
  stats: {
    totalRepos: number;
    analyzedRepos: number;
    totalStars: number;
    totalForks: number;
    languages: Record<string, number>;
    domains: Record<string, number>;
  };
}

const COLORS = {
  documentation: '#3b82f6',
  web: '#a855f7',
  dreamspaces: '#ec4899',
  backend: '#10b981',
  isabella: '#f59e0b',
  tools: '#6b7280',
};

export const SingularityAnalytics = ({ stats }: SingularityAnalyticsProps) => {
  const languageData = Object.entries(stats.languages)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  const domainData = Object.entries(stats.domains)
    .map(([name, value]) => ({ 
      name: name.charAt(0).toUpperCase() + name.slice(1), 
      value,
      color: COLORS[name as keyof typeof COLORS] || '#6b7280'
    }));

  const completionPercentage = stats.totalRepos > 0 
    ? Math.round((stats.analyzedRepos / stats.totalRepos) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      {/* Completion Overview */}
      <Card className="glass-tamv p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          📊 Estado de Análisis Global
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Progreso de Análisis</span>
              <span className="text-sm text-primary font-bold">{completionPercentage}%</span>
            </div>
            <Progress value={completionPercentage} className="h-3" />
            <p className="text-xs text-muted-foreground mt-1">
              {stats.analyzedRepos} de {stats.totalRepos} repositorios analizados
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <motion.div 
              className="text-center p-4 bg-blue-500/10 rounded-lg border border-blue-500/30"
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-3xl font-bold text-blue-400">{stats.totalRepos}</p>
              <p className="text-xs text-muted-foreground">Repositorios</p>
            </motion.div>
            <motion.div 
              className="text-center p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/30"
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-3xl font-bold text-yellow-400">{stats.totalStars}</p>
              <p className="text-xs text-muted-foreground">Estrellas</p>
            </motion.div>
            <motion.div 
              className="text-center p-4 bg-purple-500/10 rounded-lg border border-purple-500/30"
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-3xl font-bold text-purple-400">{stats.totalForks}</p>
              <p className="text-xs text-muted-foreground">Forks</p>
            </motion.div>
            <motion.div 
              className="text-center p-4 bg-green-500/10 rounded-lg border border-green-500/30"
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-3xl font-bold text-green-400">{Object.keys(stats.languages).length}</p>
              <p className="text-xs text-muted-foreground">Lenguajes</p>
            </motion.div>
          </div>
        </div>
      </Card>

      {/* Language Distribution */}
      <Card className="glass-tamv p-6">
        <h3 className="text-xl font-bold mb-4">💻 Distribución de Lenguajes</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={languageData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="name" 
              stroke="rgba(255,255,255,0.5)" 
              style={{ fontSize: '12px' }}
            />
            <YAxis stroke="rgba(255,255,255,0.5)" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0,0,0,0.8)', 
                border: '1px solid rgba(139, 92, 246, 0.3)',
                borderRadius: '8px'
              }}
            />
            <Bar 
              dataKey="value" 
              fill="url(#colorGradient)" 
              radius={[8, 8, 0, 0]}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" stopOpacity={0.8}/>
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.8}/>
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Domain Distribution */}
      <Card className="glass-tamv p-6">
        <h3 className="text-xl font-bold mb-4">🌐 Distribución por Dominios</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={domainData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {domainData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0,0,0,0.8)', 
                border: '1px solid rgba(139, 92, 246, 0.3)',
                borderRadius: '8px'
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};
