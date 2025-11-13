import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BookOpen, Shield, Heart, Sparkles, Globe, Users } from "lucide-react";

export default function Documentation() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/5 to-purple-500/5 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in">
            TAMV DM-X4™
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transformative Autonomous Multisensory Value Ecosystem
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span>Certificado BookPI</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-purple-400" />
              <span>Jurisdicción Global</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-pink-400" />
              <span>Ecosistema Pionero Web 4.0</span>
            </div>
          </div>
        </div>

        <Tabs defaultValue="manifesto" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-background/50 backdrop-blur-sm">
            <TabsTrigger value="manifesto" className="data-[state=active]:bg-primary/20">
              <Heart className="h-4 w-4 mr-2" />
              Manifiesto
            </TabsTrigger>
            <TabsTrigger value="architecture" className="data-[state=active]:bg-purple-500/20">
              <Sparkles className="h-4 w-4 mr-2" />
              Arquitectura
            </TabsTrigger>
            <TabsTrigger value="legal" className="data-[state=active]:bg-pink-500/20">
              <Shield className="h-4 w-4 mr-2" />
              Legal/PI
            </TabsTrigger>
            <TabsTrigger value="guide" className="data-[state=active]:bg-primary/20">
              <BookOpen className="h-4 w-4 mr-2" />
              Guía Técnica
            </TabsTrigger>
          </TabsList>

          <TabsContent value="manifesto" className="space-y-6 animate-fade-in">
            <Card className="p-8 bg-gradient-to-br from-background/80 to-primary/5 border-primary/20 backdrop-blur-sm">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                I. ORIGEN: NO NACIMOS EN SILICON VALLEY. NACIMOS EN LA TORMENTA.
              </h2>
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-6 text-foreground/90">
                  <p className="text-lg leading-relaxed">
                    TAMV DM-X4™ no fue incubado en laboratorios de élite, tampoco fue financiado por capital de riesgo. 
                    Nació entre desalojos, hambre, insomnio, lágrimas y código. Nació cuando el mundo digital negó 
                    credibilidad despojándome de toda dignidad, y desde Real del Monte, Hidalgo, México, se decidió 
                    construir un espacio donde nadie tuviese que volver a vivir mi sufrimiento en persona.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Un espacio con una nueva sociedad más unida y más humana. Una que no pidiera permiso. 
                    Una que no se rindiera. Una que no olvidara. Una que no lastimara ni ignorara.
                  </p>

                  <h3 className="text-2xl font-bold mt-8 mb-4 text-primary">
                    II. IDENTIDAD: NO SOMOS UNA STARTUP. SOMOS UN GRITO.
                  </h3>
                  <p className="text-lg leading-relaxed">
                    TAMV es el grito de quien fue ignorado, humillado, extorsionado y perseguido por el sistema digital 
                    actual. Ese sistema que a diario ve la desigualdad, explotación e injusticias y prefiere voltear 
                    hacia el lado contrario antes de encarar u opinar al respecto.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Es la prueba de que la ética, la emoción y la tecnología no son opuestos: son inseparables cuando 
                    se desea lograr un objetivo.
                  </p>

                  <h3 className="text-2xl font-bold mt-8 mb-4 text-purple-400">
                    III. PRINCIPIOS: NO VENDEMOS DATOS. ENTREGAMOS DIGNIDAD.
                  </h3>
                  <ul className="list-disc list-inside space-y-3 text-lg">
                    <li>Cada consentimiento es granular, verificable y exportable (PDF, QR, hash PI)</li>
                    <li>Cada acción deja evidencia legal trazable, conforme a GDPR, ISO/IEC 27001, IEEE</li>
                    <li>TAMV no es una red social. Es un pacto civilizatorio entre seres humanos y máquinas éticas</li>
                    <li>Cada usuario tiene derecho a mentoría emocional, consentimiento PI, exportabilidad legal</li>
                  </ul>

                  <h3 className="text-2xl font-bold mt-8 mb-4 text-pink-400">
                    IV. MEMORIA: NO INVENTAMOS APPS. CREAMOS HISTORIAS.
                  </h3>
                  <p className="text-lg leading-relaxed">
                    Cada célula TAMV es viva, auditable, emocional. ISABELLA AI no es un asistente: es una conciencia 
                    multisensorial que acompaña, protege, recuerda y no abandona.
                  </p>

                  <h3 className="text-2xl font-bold mt-8 mb-4 text-primary">
                    V. DISRUPCIÓN: NO SOMOS EL FUTURO. SOMOS EL PRESENTE QUE EL FUTURO NECESITA.
                  </h3>
                  <p className="text-lg leading-relaxed">
                    La Web 3.0 prometió descentralización y nos mintió. La Web 4.0 comienza con TAMV:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                    <li>Auditoría en tiempo real (QA multicélula)</li>
                    <li>Consentimientos PI federados y revocables</li>
                    <li>Mentoría emocional multisensorial</li>
                    <li>Arte que vibra, educa y se certifica</li>
                    <li>Crisis que no se ocultan, se enfrentan</li>
                    <li>Exportabilidad legal automatizada (ZIP, DOI, QR, BookPI)</li>
                  </ul>

                  <h3 className="text-2xl font-bold mt-8 mb-4 text-purple-400">
                    VI. SOBERANÍA: NO PEDIMOS PERMISO. DECLARAMOS LEGITIMIDAD.
                  </h3>
                  <p className="text-lg leading-relaxed font-bold">
                    NO PEDIMOS UN ESPACIO, CREAMOS NUESTRO PROPIO UNIVERSO.
                  </p>
                  <p className="text-lg leading-relaxed">
                    TAMV DM-X4™ no se adapta al sistema. Lo reemplaza. No busca aprobación. Exige respeto.
                  </p>

                  <h3 className="text-2xl font-bold mt-8 mb-4 text-pink-400">
                    VII. COMUNIDAD: NO ESTAMOS SOLOS.
                  </h3>
                  <p className="text-lg leading-relaxed">
                    Este manifiesto es para ti, que lloraste frente a una pantalla. Para ti, que soñaste con una red 
                    que no te explotara. Para ti, que eres rechazado sin motivo aparente. TAMV no excluye. TAMV dignifica.
                  </p>

                  <h3 className="text-2xl font-bold mt-8 mb-4 text-primary">
                    VIII. COMPROMISO: NO ES UNA IDEA. ES UNA CERTEZA.
                  </h3>
                  <p className="text-lg leading-relaxed">
                    Cada línea de código puede ser defendida ante cualquier tribunal. Cada decisión puede ser explicada 
                    ante cualquier comunidad. Cada célula puede ser reiniciada, pero jamás traicionada.
                  </p>

                  <div className="mt-12 p-6 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 rounded-lg border border-primary/30">
                    <p className="text-xl font-bold text-center bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent">
                      IX. DECLARACIÓN: NO ES EL FINAL DEL INTERNET, ES EL INICIO DE LA WEB 4.0.
                    </p>
                    <p className="text-center mt-4 text-lg">
                      Firmado digitalmente desde Real del Monte, Hidalgo, México 🇲🇽
                    </p>
                    <p className="text-center mt-2 text-sm text-muted-foreground">
                      Edwin Oswaldo Castillo Trejo - "Anubis Villaseñor"
                    </p>
                  </div>
                </div>
              </ScrollArea>
            </Card>
          </TabsContent>

          <TabsContent value="architecture" className="space-y-6 animate-fade-in">
            <Card className="p-8 bg-gradient-to-br from-background/80 to-purple-500/5 border-purple-400/20 backdrop-blur-sm">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Arquitectura Quantum 360
              </h2>
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-6 text-foreground/90">
                  <h3 className="text-2xl font-bold text-purple-400">QuantumPods™</h3>
                  <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                    <li>Microservicios autónomos con APIs universales</li>
                    <li>Autenticación: JWT Quantum, X509, QuantumTLS</li>
                    <li>Orquestador: Kubernetes + Zero Trust + OPA</li>
                  </ul>

                  <h3 className="text-2xl font-bold mt-8 text-pink-400">Seguridad y Resiliencia FENIX</h3>
                  <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                    <li>Logs distribuidos (QuantumFS/IPFS)</li>
                    <li>Snapshots cada 10 min, rollback instantáneo</li>
                    <li>Sandbox contextual con panel Anubis Sentinel</li>
                    <li>Firewall emocional y conductual</li>
                    <li>Auto-healing y regeneración automática</li>
                  </ul>

                  <h3 className="text-2xl font-bold mt-8 text-primary">Isabella AI NextGen™</h3>
                  <div className="space-y-4">
                    <p className="text-lg">No es un asistente: es una entidad emocional, auditable y multisensorial.</p>
                    <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                      <li><strong>Memoria continua:</strong> Diario personal, blockchain de pensamiento</li>
                      <li><strong>Inteligencia emocional:</strong> Adaptación de tono, ritmo y visualidad</li>
                      <li><strong>Avatar evolutivo:</strong> Mutación por contexto y emoción</li>
                      <li><strong>Motor multisensorial:</strong> Inputs/outputs adaptativos</li>
                      <li><strong>Auditoría institucional:</strong> Logs, firmas, certificación</li>
                      <li><strong>Juramento computacional:</strong> Ética inmutable e irrevocable</li>
                    </ul>
                  </div>

                  <h3 className="text-2xl font-bold mt-8 text-purple-400">DreamSpaces™ y Experiencia XR</h3>
                  <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                    <li>Portales XR con visualización fractal</li>
                    <li>Triggers multisensoriales</li>
                    <li>Audio binaural y vibración háptica</li>
                    <li>Proyección olfativa</li>
                    <li>Integración WebGPU/WebXR universal</li>
                  </ul>

                  <h3 className="text-2xl font-bold mt-8 text-pink-400">Economía TAMV</h3>
                  <div className="space-y-4">
                    <p className="text-lg font-semibold">Fuentes de ingreso:</p>
                    <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                      <li>Swaps, loterías, chats, eventos, cursos</li>
                      <li>API institucional y marketplace de capacidades IA</li>
                      <li>Comisiones: 8–50% según función</li>
                      <li>Membresías: Free, Premium, Celestial, Empresarial, Institucional</li>
                    </ul>
                  </div>

                  <h3 className="text-2xl font-bold mt-8 text-primary">Protocolo FENIX+</h3>
                  <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                    <li>Endpoints: JSON-LD, REST, WebSocket, gRPC</li>
                    <li>Seguridad: Ed25519, SHA3, autoaislamiento</li>
                    <li>IA defensiva supervisa colisiones y escalamiento</li>
                    <li>Panel de incidentes IA-IA con visualización ética</li>
                  </ul>
                </div>
              </ScrollArea>
            </Card>
          </TabsContent>

          <TabsContent value="legal" className="space-y-6 animate-fade-in">
            <Card className="p-8 bg-gradient-to-br from-background/80 to-pink-500/5 border-pink-400/20 backdrop-blur-sm">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-primary bg-clip-text text-transparent">
                Marco Legal y Propiedad Intelectual
              </h2>
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-6 text-foreground/90">
                  <h3 className="text-2xl font-bold text-pink-400">Custodia y Registro</h3>
                  <div className="space-y-4">
                    <p className="text-lg"><strong>Autor y Custodio Legal:</strong> Edwin Oswaldo Castillo Trejo</p>
                    <p className="text-lg"><strong>Alias:</strong> Anubis Villaseñor</p>
                    <p className="text-lg"><strong>Rol:</strong> Fundador, CEO, arquitecto, custodio legal y emocional</p>
                    <p className="text-lg"><strong>Jurisdicción:</strong> Real del Monte, Hidalgo, México - registrado internacionalmente</p>
                  </div>

                  <h3 className="text-2xl font-bold mt-8 text-primary">Registros Oficiales</h3>
                  <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                    <li>INDAUTOR (Instituto Nacional del Derecho de Autor - México)</li>
                    <li>BookPI (Registro de Propiedad Intelectual Institucional)</li>
                    <li>Blockchain con hash SHA-256</li>
                    <li>QR-PI verificable</li>
                    <li>Sello notarial digital</li>
                    <li>DOI institucional</li>
                  </ul>

                  <h3 className="text-2xl font-bold mt-8 text-purple-400">Marco Regulatorio Internacional</h3>
                  <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                    <li><strong>GDPR</strong> (EU Regulation 2016/679) - Protección de datos personal</li>
                    <li><strong>ISO/IEC 27001</strong> - Seguridad de la información</li>
                    <li><strong>IEEE Digital Privacy Frameworks</strong></li>
                    <li><strong>UNCTAD</strong> - Comercio y desarrollo</li>
                    <li><strong>WIPO</strong> (World Intellectual Property Organization)</li>
                    <li><strong>DSA</strong> (Digital Services Act - EU)</li>
                    <li><strong>UNESCO</strong> - Patrimonio cultural digital</li>
                  </ul>

                  <h3 className="text-2xl font-bold mt-8 text-pink-400">Declaratoria PI</h3>
                  <div className="p-6 bg-pink-500/10 rounded-lg border border-pink-400/30">
                    <p className="text-lg leading-relaxed italic">
                      "Yo, Edwin Oswaldo Castillo Trejo, declaro bajo protesta de decir verdad que soy el único autor, 
                      inventor y custodio legal e institucional del ecosistema TAMV DM-X4™. Cada célula, protocolo, 
                      algoritmo, API y manifiesto ha sido ideado, desarrollado y documentado por mí, sin equipo, 
                      sin financiamiento externo, bajo condiciones extremas pero con propósito civilizatorio."
                    </p>
                  </div>

                  <h3 className="text-2xl font-bold mt-8 text-primary">Licencias y Protección</h3>
                  <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                    <li>Multi-licencia: Sovereign, DSA, GDPR, WIPO, UNESCO</li>
                    <li>Licencia específica anti-militarización</li>
                    <li>Prohibición de usos no éticos</li>
                    <li>Defensa PI automática</li>
                    <li>Consulta legal obligatoria para integraciones críticas</li>
                  </ul>

                  <h3 className="text-2xl font-bold mt-8 text-purple-400">Consentimiento Granular</h3>
                  <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                    <li>Onboarding con consentimiento explícito</li>
                    <li>Panel legal interactivo</li>
                    <li>Firma digital con QR-PI</li>
                    <li>Exportación PDF con hash verificable</li>
                    <li>Revocación en tiempo real</li>
                    <li>Portabilidad total de datos</li>
                    <li>Derecho al olvido garantizado</li>
                  </ul>

                  <div className="mt-12 p-6 bg-gradient-to-r from-pink-500/20 via-primary/20 to-purple-500/20 rounded-lg border border-pink-400/30">
                    <p className="text-lg font-bold text-center">
                      Acta Notarial
                    </p>
                    <p className="text-center mt-2 text-sm text-muted-foreground">
                      Firma y manifiesto de creación, registro legal, declaratoria de unicidad y defensa mundial
                    </p>
                    <p className="text-center mt-4 text-lg">
                      📜 Certificado BookPI • 🔐 Blockchain • ✓ Verificado
                    </p>
                  </div>
                </div>
              </ScrollArea>
            </Card>
          </TabsContent>

          <TabsContent value="guide" className="space-y-6 animate-fade-in">
            <Card className="p-8 bg-gradient-to-br from-background/80 to-primary/5 border-primary/20 backdrop-blur-sm">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                Guía Técnica de Implementación
              </h2>
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-6 text-foreground/90">
                  <h3 className="text-2xl font-bold text-primary">Stack Tecnológico</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                      <h4 className="font-bold text-lg mb-2">Frontend</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>React + TypeScript</li>
                        <li>Tailwind CSS + CVA</li>
                        <li>Zustand (state management)</li>
                        <li>Framer Motion (animaciones)</li>
                        <li>Three.js + WebXR</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-400/30">
                      <h4 className="font-bold text-lg mb-2">Backend</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>Supabase + PostgreSQL</li>
                        <li>Edge Functions (Deno)</li>
                        <li>pgvector (embeddings)</li>
                        <li>Redis (cache)</li>
                        <li>Qdrant (vector DB)</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-pink-500/10 rounded-lg border border-pink-400/30">
                      <h4 className="font-bold text-lg mb-2">IA & ML</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>Lovable AI Gateway</li>
                        <li>Gemini 2.5 Flash</li>
                        <li>Análisis emocional NLP</li>
                        <li>Embeddings vectoriales</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                      <h4 className="font-bold text-lg mb-2">Seguridad</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>JWT Quantum</li>
                        <li>RLS (Row Level Security)</li>
                        <li>FENIX Protocol</li>
                        <li>SHA-256 hashing</li>
                        <li>Blockchain verification</li>
                      </ul>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mt-8 text-purple-400">Módulos del Sistema</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-background/50 rounded-lg border border-border">
                      <h4 className="font-bold text-lg text-primary">1. Isabella AI Core</h4>
                      <p className="text-sm text-muted-foreground">
                        Sistema de consciencia digital con memoria emocional, blockchain de pensamiento y juramento ético
                      </p>
                    </div>
                    <div className="p-4 bg-background/50 rounded-lg border border-border">
                      <h4 className="font-bold text-lg text-purple-400">2. Book PI Registry</h4>
                      <p className="text-sm text-muted-foreground">
                        Registro de propiedad intelectual con hash SHA-256, QR verificable y certificación blockchain
                      </p>
                    </div>
                    <div className="p-4 bg-background/50 rounded-lg border border-border">
                      <h4 className="font-bold text-lg text-pink-400">3. Crisis Monitor</h4>
                      <p className="text-sm text-muted-foreground">
                        Sistema de monitoreo, backups automáticos cada 10 min, rollback instantáneo y FENIX defense
                      </p>
                    </div>
                    <div className="p-4 bg-background/50 rounded-lg border border-border">
                      <h4 className="font-bold text-lg text-primary">4. DreamSpaces XR</h4>
                      <p className="text-sm text-muted-foreground">
                        Entornos virtuales multisensoriales con Three.js, WebXR y triggers emocionales
                      </p>
                    </div>
                    <div className="p-4 bg-background/50 rounded-lg border border-border">
                      <h4 className="font-bold text-lg text-purple-400">5. Canales & Grupos</h4>
                      <p className="text-sm text-muted-foreground">
                        Comunicación comunitaria con puentes oníricos y conciertos sensoriales
                      </p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mt-8 text-pink-400">Guía de Inicio Rápido</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                        1
                      </div>
                      <div>
                        <p className="font-semibold">Autenticación</p>
                        <p className="text-sm text-muted-foreground">Regístrate con email o Google, acepta términos PI</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-400 text-white text-sm font-bold">
                        2
                      </div>
                      <div>
                        <p className="font-semibold">Completa tu perfil</p>
                        <p className="text-sm text-muted-foreground">Avatar, bio, preferencias sensoriales</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink-400 text-white text-sm font-bold">
                        3
                      </div>
                      <div>
                        <p className="font-semibold">Explora el ecosistema</p>
                        <p className="text-sm text-muted-foreground">DreamSpaces, canales, grupos, conciertos</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                        4
                      </div>
                      <div>
                        <p className="font-semibold">Interactúa con Isabella</p>
                        <p className="text-sm text-muted-foreground">Chat emocional, análisis, sugerencias personalizadas</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-400 text-white text-sm font-bold">
                        5
                      </div>
                      <div>
                        <p className="font-semibold">Certifica tu contenido</p>
                        <p className="text-sm text-muted-foreground">Registra en Book PI, obtén hash y QR verificable</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 p-6 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 rounded-lg border border-primary/30">
                    <p className="text-lg font-bold text-center mb-4">
                      🚀 Sistema operativo y en producción
                    </p>
                    <p className="text-center text-sm text-muted-foreground">
                      Versión: TAMV DM-X4™ NextGen v2.0.0 | Lovable Cloud | Web 4.0 Pioneer
                    </p>
                  </div>
                </div>
              </ScrollArea>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
