import { useState, useEffect } from "react";
import { Shield, Download, Eye, CheckCircle, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface AuditReport {
  id: string;
  title: string;
  description: string;
  report_type: string;
  status: string;
  audit_data: any;
  certification_hash: string;
  qr_code: string;
  created_at: string;
  completed_at: string;
}

export default function Audits() {
  const [reports, setReports] = useState<AuditReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("audit_reports")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading audit reports:", error);
      toast.error("Error al cargar auditorías");
    } else {
      setReports(data || []);
    }
    setLoading(false);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      pending: { variant: "secondary", icon: AlertTriangle, text: "Pendiente" },
      in_progress: { variant: "default", icon: Eye, text: "En Progreso" },
      completed: { variant: "default", icon: CheckCircle, text: "Completado" },
    };
    const config = variants[status] || variants.pending;
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {config.text}
      </Badge>
    );
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Auditorías y Certificaciones TAMV
          </h1>
          <p className="text-muted-foreground mt-2">
            Sistema de auditoría institucional, compliance y certificación académica
          </p>
        </div>
        <Shield className="h-12 w-12 text-primary animate-pulse" />
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">Todas</TabsTrigger>
          <TabsTrigger value="security">Seguridad</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="academic">Académica</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {loading ? (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-muted-foreground">Cargando auditorías...</p>
              </CardContent>
            </Card>
          ) : reports.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Shield className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No hay auditorías registradas</h3>
                <p className="text-muted-foreground">
                  Las auditorías aparecerán aquí cuando se generen
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {reports.map((report) => (
                <Card key={report.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{report.title}</CardTitle>
                        <CardDescription className="mt-1">
                          {report.description}
                        </CardDescription>
                      </div>
                      {getStatusBadge(report.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tipo:</span>
                        <span className="font-medium">{report.report_type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Creado:</span>
                        <span className="font-medium">
                          {new Date(report.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      {report.certification_hash && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Hash:</span>
                          <span className="font-mono text-xs">
                            {report.certification_hash.substring(0, 16)}...
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Detalles
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardContent className="p-12 text-center">
              <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Auditorías de Seguridad</h3>
              <p className="text-muted-foreground">
                Auditorías de seguridad post-cuántica, FENIX Protocol y Book PI
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance">
          <Card>
            <CardContent className="p-12 text-center">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Compliance Institucional</h3>
              <p className="text-muted-foreground">
                GDPR, ISO 27001, AI Act EU, Krima Codex
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="academic">
          <Card>
            <CardContent className="p-12 text-center">
              <Shield className="h-16 w-16 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Certificaciones Académicas</h3>
              <p className="text-muted-foreground">
                Universidad TAMV, validación institucional y certificación PI
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
