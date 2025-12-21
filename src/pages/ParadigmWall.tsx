import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { usePRISMA, type ParadigmClaim } from "@/hooks/usePRISMA";
import { 
  Award, 
  Globe, 
  Shield, 
  Zap, 
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Plus,
  Search,
  Filter,
  ExternalLink,
  TrendingUp,
  Database,
  BookOpen
} from "lucide-react";

const ParadigmWall = () => {
  const { claims, wallEntries, isLoading, createClaim, stats, fetchClaims } = usePRISMA();
  const [filter, setFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newClaim, setNewClaim] = useState({
    title: "",
    statement: "",
    category: "technical",
    record_type: "conceptual_innovation" as const
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ethics': return <Shield className="h-5 w-5" />;
      case 'technical': return <Zap className="h-5 w-5" />;
      case 'governance': return <Globe className="h-5 w-5" />;
      case 'latam': return <Award className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'validated': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'in_review': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'disputed': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'draft': return 'bg-muted text-muted-foreground border-border';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getRecordTypeBadge = (type: string) => {
    switch (type) {
      case 'world_record': return { label: 'Récord Mundial', color: 'bg-gradient-to-r from-amber-500 to-yellow-500' };
      case 'regional_first': return { label: 'Primero en LATAM', color: 'bg-gradient-to-r from-cyan-500 to-blue-500' };
      case 'technical_breakthrough': return { label: 'Avance Técnico', color: 'bg-gradient-to-r from-purple-500 to-pink-500' };
      default: return { label: 'Innovación', color: 'bg-gradient-to-r from-gray-500 to-gray-600' };
    }
  };

  const filteredClaims = claims.filter(claim => {
    const matchesFilter = filter === 'all' || claim.status === filter || claim.category === filter;
    const matchesSearch = claim.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          claim.statement.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleCreateClaim = async () => {
    if (!newClaim.title || !newClaim.statement) return;
    
    await createClaim({
      ...newClaim,
      status: 'draft',
      evidence_level: 'exploratory',
      origin: 'human',
      visibility: 'public',
      is_featured: false,
      ranking_weight: 0
    });
    
    setShowCreateDialog(false);
    setNewClaim({ title: "", statement: "", category: "technical", record_type: "conceptual_innovation" });
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-cyber">
              <Award className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold gradient-text-cyber mb-4">
            Muro de Paradigmas Rotos
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Registro documental de récords y rompimientos de paradigma del ecosistema TAMV.
            Cada claim sigue metodología PRISMA con evidencia verificable.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8"
        >
          <Card className="glass-quantum p-4 text-center border-primary/20">
            <div className="text-3xl font-bold gradient-text-cyber">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Claims</div>
          </Card>
          <Card className="glass-quantum p-4 text-center border-emerald-500/20">
            <div className="text-3xl font-bold text-emerald-400">{stats.validated}</div>
            <div className="text-sm text-muted-foreground">Validados</div>
          </Card>
          <Card className="glass-quantum p-4 text-center border-amber-500/20">
            <div className="text-3xl font-bold text-amber-400">{stats.inReview}</div>
            <div className="text-sm text-muted-foreground">En Revisión</div>
          </Card>
          <Card className="glass-quantum p-4 text-center border-yellow-500/20">
            <div className="text-3xl font-bold text-yellow-400">{stats.worldRecords}</div>
            <div className="text-sm text-muted-foreground">Récords Mundiales</div>
          </Card>
          <Card className="glass-quantum p-4 text-center border-cyan-500/20">
            <div className="text-3xl font-bold text-cyan-400">{stats.featured}</div>
            <div className="text-sm text-muted-foreground">Destacados</div>
          </Card>
        </motion.div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar paradigmas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 glass-quantum border-primary/20"
              />
            </div>
          </div>
          
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px] glass-quantum border-primary/20">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filtrar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="validated">Validados</SelectItem>
              <SelectItem value="in_review">En Revisión</SelectItem>
              <SelectItem value="draft">Borrador</SelectItem>
              <SelectItem value="technical">Técnico</SelectItem>
              <SelectItem value="ethics">Ética</SelectItem>
              <SelectItem value="governance">Gobernanza</SelectItem>
            </SelectContent>
          </Select>

          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-secondary">
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Claim
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-quantum border-primary/30 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="gradient-text-cyber text-2xl">
                  Registrar Nuevo Paradigma
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Título del Claim</label>
                  <Input
                    placeholder="Ej: Primer metaverso con constitución ética auditable"
                    value={newClaim.title}
                    onChange={(e) => setNewClaim({ ...newClaim, title: e.target.value })}
                    className="glass-effect border-primary/20"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Declaración</label>
                  <Textarea
                    placeholder="Describe qué paradigma rompe o qué récord establece..."
                    value={newClaim.statement}
                    onChange={(e) => setNewClaim({ ...newClaim, statement: e.target.value })}
                    className="glass-effect border-primary/20 min-h-[100px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Categoría</label>
                    <Select 
                      value={newClaim.category} 
                      onValueChange={(v) => setNewClaim({ ...newClaim, category: v })}
                    >
                      <SelectTrigger className="glass-effect border-primary/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technical">Técnico</SelectItem>
                        <SelectItem value="ethics">Ética</SelectItem>
                        <SelectItem value="governance">Gobernanza</SelectItem>
                        <SelectItem value="ui">UI/UX</SelectItem>
                        <SelectItem value="latam">LATAM</SelectItem>
                        <SelectItem value="security">Seguridad</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Tipo de Récord</label>
                    <Select 
                      value={newClaim.record_type} 
                      onValueChange={(v) => setNewClaim({ ...newClaim, record_type: v as any })}
                    >
                      <SelectTrigger className="glass-effect border-primary/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="world_record">Récord Mundial</SelectItem>
                        <SelectItem value="regional_first">Primero en LATAM</SelectItem>
                        <SelectItem value="technical_breakthrough">Avance Técnico</SelectItem>
                        <SelectItem value="conceptual_innovation">Innovación Conceptual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button 
                  onClick={handleCreateClaim} 
                  className="w-full bg-gradient-to-r from-primary to-secondary"
                  disabled={!newClaim.title || !newClaim.statement}
                >
                  Registrar Claim
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="wall" className="w-full">
          <TabsList className="mb-8 glass-quantum">
            <TabsTrigger value="wall" className="data-[state=active]:bg-primary/20">
              <Award className="h-4 w-4 mr-2" />
              Muro
            </TabsTrigger>
            <TabsTrigger value="claims" className="data-[state=active]:bg-primary/20">
              <FileText className="h-4 w-4 mr-2" />
              Claims
            </TabsTrigger>
            <TabsTrigger value="methodology" className="data-[state=active]:bg-primary/20">
              <BookOpen className="h-4 w-4 mr-2" />
              Metodología
            </TabsTrigger>
          </TabsList>

          {/* Wall View */}
          <TabsContent value="wall">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredClaims.filter(c => c.status === 'validated' || c.is_featured).map((claim, idx) => (
                  <motion.div
                    key={claim.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card className="glass-quantum border-primary/20 overflow-hidden group hover:border-primary/40 transition-all duration-300 hover:shadow-cyber">
                      <div className={`h-2 ${getRecordTypeBadge(claim.record_type).color}`} />
                      <div className="p-6">
                        <div className="flex items-start gap-3 mb-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/20">
                            {getCategoryIcon(claim.category)}
                          </div>
                          <div className="flex-1">
                            <Badge className={getRecordTypeBadge(claim.record_type).color + " text-white text-xs mb-2"}>
                              {getRecordTypeBadge(claim.record_type).label}
                            </Badge>
                            <h3 className="font-bold text-lg leading-tight">{claim.title}</h3>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                          {claim.statement}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={getStatusColor(claim.status)}>
                              {claim.status === 'validated' && <CheckCircle className="h-3 w-3 mr-1" />}
                              {claim.status === 'in_review' && <Clock className="h-3 w-3 mr-1" />}
                              {claim.status}
                            </Badge>
                            <Badge variant="outline" className="border-primary/20">
                              {claim.category}
                            </Badge>
                          </div>
                          {claim.book_pi_hash && (
                            <Button size="sm" variant="ghost" className="text-xs">
                              <ExternalLink className="h-3 w-3 mr-1" />
                              BookPI
                            </Button>
                          )}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredClaims.filter(c => c.status === 'validated' || c.is_featured).length === 0 && (
              <Card className="glass-quantum p-12 text-center border-primary/20">
                <Award className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-bold mb-2">Sin paradigmas validados</h3>
                <p className="text-muted-foreground mb-4">
                  Los claims validados aparecerán aquí como parte del muro de reconocimientos.
                </p>
                <Button onClick={() => setShowCreateDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Crear primer claim
                </Button>
              </Card>
            )}
          </TabsContent>

          {/* Claims List */}
          <TabsContent value="claims">
            <div className="space-y-4">
              {filteredClaims.map((claim, idx) => (
                <motion.div
                  key={claim.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Card className="glass-quantum p-6 border-primary/20 hover:border-primary/40 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/20 flex-shrink-0">
                        {getCategoryIcon(claim.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h3 className="font-bold text-lg">{claim.title}</h3>
                          <Badge className={getRecordTypeBadge(claim.record_type).color + " text-white text-xs"}>
                            {getRecordTypeBadge(claim.record_type).label}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{claim.statement}</p>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="outline" className={getStatusColor(claim.status)}>
                            {claim.status}
                          </Badge>
                          <Badge variant="outline" className="border-primary/20">
                            {claim.category}
                          </Badge>
                          <Badge variant="outline" className="border-cyan-500/30 text-cyan-400">
                            Evidencia: {claim.evidence_level}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(claim.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" className="border-primary/20">
                          <Database className="h-4 w-4 mr-1" />
                          Evidencias
                        </Button>
                        {claim.status === 'validated' && (
                          <Button size="sm" variant="outline" className="border-emerald-500/30 text-emerald-400">
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}

              {filteredClaims.length === 0 && (
                <Card className="glass-quantum p-12 text-center border-primary/20">
                  <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-bold mb-2">Sin claims registrados</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? "No se encontraron resultados para tu búsqueda" : "Comienza registrando un nuevo paradigma"}
                  </p>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Methodology */}
          <TabsContent value="methodology">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="glass-quantum p-6 border-primary/20">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Metodología PRISMA-TAMV
                </h3>
                <p className="text-muted-foreground mb-4">
                  Cada claim sigue un pipeline riguroso basado en PRISMA 2020, adaptado para software y tecnología:
                </p>
                <div className="space-y-3">
                  {[
                    { step: 1, title: "Definición del Claim", desc: "Especificar qué paradigma se rompe" },
                    { step: 2, title: "Búsqueda Sistemática", desc: "Papers, patentes, estándares, productos" },
                    { step: 3, title: "Selección y Síntesis", desc: "Inclusión/exclusión razonada" },
                    { step: 4, title: "Generación de Artefactos", desc: "PrismaRecord, DecisionRecord, BookPI" },
                    { step: 5, title: "Publicación", desc: "Muro de Reconocimientos + anclaje MSR" }
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm text-muted-foreground">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="glass-quantum p-6 border-primary/20">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Trinidad Federada
                </h3>
                <p className="text-muted-foreground mb-4">
                  Cada claim debe pasar por los tres planos inseparables:
                </p>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                    <h4 className="font-medium text-cyan-400 mb-1">Plano Técnico</h4>
                    <p className="text-sm text-muted-foreground">
                      Arquitectura, código, instrumentación OpenTelemetry
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <h4 className="font-medium text-amber-400 mb-1">Plano Documental</h4>
                    <p className="text-sm text-muted-foreground">
                      PRISMA-TAMV, EvidenceSources, DecisionRecords, BookPI
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                    <h4 className="font-medium text-purple-400 mb-1">Plano Ético-Normativo</h4>
                    <p className="text-sm text-muted-foreground">
                      EOCT, Regla de Oro TAMV, dignidad y consentimiento
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ParadigmWall;
