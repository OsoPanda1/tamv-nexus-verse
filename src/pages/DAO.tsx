import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Users, Vote, Trophy, MessageSquare, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Proposal {
  id: string;
  title: string;
  description: string;
  created_by: string;
  votes_for: number;
  votes_against: number;
  status: string;
  created_at: string;
}

export default function DAO() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [showNewProposal, setShowNewProposal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProposals();
  }, []);

  const loadProposals = async () => {
    // Mock data for now - would connect to real DB
    setProposals([
      {
        id: "1",
        title: "Implementar Sistema de Recompensas Quantum",
        description: "Propuesta para crear un sistema de recompensas basado en participación y PI Score.",
        created_by: "OsoPanda1",
        votes_for: 156,
        votes_against: 23,
        status: "active",
        created_at: new Date().toISOString(),
      },
      {
        id: "2",
        title: "Expandir KAOS Audio con Colaboraciones",
        description: "Abrir el sistema KAOS Audio para colaboraciones de artistas externos verificados.",
        created_by: "Isabella AI",
        votes_for: 234,
        votes_against: 45,
        status: "active",
        created_at: new Date().toISOString(),
      },
      {
        id: "3",
        title: "Crear Fondo de Desarrollo Comunitario",
        description: "Establecer un fondo del 10% de transacciones para proyectos comunitarios.",
        created_by: "Council",
        votes_for: 189,
        votes_against: 67,
        status: "active",
        created_at: new Date().toISOString(),
      },
    ]);
  };

  const createProposal = async () => {
    if (!title || !description) {
      toast.error("Por favor completa todos los campos");
      return;
    }

    setLoading(true);
    try {
      toast.success("¡Propuesta creada exitosamente!");
      setTitle("");
      setDescription("");
      setShowNewProposal(false);
      loadProposals();
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error al crear propuesta");
    } finally {
      setLoading(false);
    }
  };

  const vote = (proposalId: string, support: boolean) => {
    toast.success(`Voto ${support ? "a favor" : "en contra"} registrado`);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Users className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold text-gradient-epic">DAO Governance</h1>
        </div>
        <Button
          onClick={() => setShowNewProposal(!showNewProposal)}
          className="bg-gradient-epic"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nueva Propuesta
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="p-6 glass-epic border-primary/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-lg">
              <Vote className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Propuestas Activas</p>
              <p className="text-3xl font-bold text-primary">{proposals.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 glass-epic border-primary/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <Trophy className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Votos Totales</p>
              <p className="text-3xl font-bold text-green-500">1,247</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 glass-epic border-primary/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/20 rounded-lg">
              <Users className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Participantes</p>
              <p className="text-3xl font-bold text-blue-500">892</p>
            </div>
          </div>
        </Card>
      </div>

      {showNewProposal && (
        <Card className="p-6 glass-epic animate-fade-in">
          <h2 className="text-2xl font-bold mb-4 text-gradient-epic">Nueva Propuesta</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Título</label>
              <Input
                placeholder="Título de la propuesta"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="glass-effect"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Descripción</label>
              <Textarea
                placeholder="Describe tu propuesta en detalle"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="glass-effect min-h-[120px]"
              />
            </div>
            <div className="flex gap-3">
              <Button
                onClick={createProposal}
                disabled={loading}
                className="bg-gradient-epic hover:opacity-90"
              >
                {loading ? "Creando..." : "Crear Propuesta"}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowNewProposal(false)}
              >
                Cancelar
              </Button>
            </div>
          </div>
        </Card>
      )}

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gradient-epic">Propuestas Activas</h2>
        {proposals.map((proposal) => (
          <Card key={proposal.id} className="p-6 glass-epic animate-fade-in">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold">{proposal.title}</h3>
                  <Badge variant="secondary" className="bg-primary/20">
                    {proposal.status}
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-3">{proposal.description}</p>
                <p className="text-sm text-muted-foreground">
                  Por @{proposal.created_by} · {new Date(proposal.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-green-500">A favor</span>
                    <span className="text-sm font-bold">{proposal.votes_for}</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{
                        width: `${(proposal.votes_for / (proposal.votes_for + proposal.votes_against)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-red-500">En contra</span>
                    <span className="text-sm font-bold">{proposal.votes_against}</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500"
                      style={{
                        width: `${(proposal.votes_against / (proposal.votes_for + proposal.votes_against)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => vote(proposal.id, true)}
                  className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-500"
                >
                  <Vote className="h-4 w-4 mr-2" />
                  Votar a Favor
                </Button>
                <Button
                  onClick={() => vote(proposal.id, false)}
                  variant="outline"
                  className="flex-1 border-red-500/20 hover:bg-red-500/10 text-red-500"
                >
                  <Vote className="h-4 w-4 mr-2" />
                  Votar en Contra
                </Button>
                <Button variant="outline" className="px-4">
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
