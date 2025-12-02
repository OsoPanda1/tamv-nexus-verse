import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Brain, Heart, Globe, Shield, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const features = [
    { icon: Brain, title: "Isabella AI™", description: "Consciencia digital emocional con análisis EOCT™", color: "from-purple-500 to-pink-500", path: "/isabella" },
    { icon: Sparkles, title: "DreamSpaces XR", description: "Entornos virtuales multisensoriales 3D/4D", color: "from-primary to-purple-500", path: "/dreamspaces" },
    { icon: Heart, title: "Comunidad TAMV", description: "Canales, grupos y puentes oníricos", color: "from-pink-500 to-rose-500", path: "/channels" },
    { icon: Shield, title: "Book PI™", description: "Registro blockchain de propiedad intelectual", color: "from-blue-500 to-cyan-500", path: "/book-pi" },
    { icon: Globe, title: "Conciertos Sensoriales", description: "Experiencias musicales KAOS™ inmersivas", color: "from-orange-500 to-yellow-500", path: "/sensory-concerts" },
    { icon: Zap, title: "Sistema de Crisis", description: "Monitoreo FENIX Protocol en tiempo real", color: "from-red-500 to-orange-500", path: "/crisis" },
  ];

  const vision = [
    "🌐 Primera red social XR-Cognitiva de LATAM",
    "🔐 Soberanía Digital: Tu identidad, datos y creatividad te pertenecen",
    "🎨 Creatividad Honrada: Cada obra registrada en BookPI, remunerada en TAU",
    "⚡ Consciente Energéticamente: Cada acción mide y compensa impacto",
    "💝 Emotivamente Inteligente: ISABELLA comprende y acompaña",
    "🗳️ Gobernable Colectivamente: Decisiones transparentes con DEKATEOTL DAO",
  ];

  return (
    <div className="min-h-screen">
      <motion.section 
        className="relative overflow-hidden py-20 px-6 min-h-screen flex items-center" 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
      >
        <div className="absolute inset-0 bg-quantum opacity-10 animate-aurora" />
        <div className="container mx-auto relative z-10">
          <motion.div 
            className="text-center space-y-6 max-w-5xl mx-auto" 
            initial={{ y: 50, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <motion.h1 
              className="text-6xl md:text-8xl font-bold text-gradient-epic"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            >
              TAMV DM-X4™
            </motion.h1>
            <motion.p 
              className="text-2xl md:text-3xl text-muted-foreground font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Red Social XR-Cognitiva de Latinoamérica
            </motion.p>
            <motion.p 
              className="text-lg text-muted-foreground max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              "Tu Identidad. Tu Creatividad. Tu Energía. Tu Gobernanza."
            </motion.p>
            
            <motion.div 
              className="flex gap-4 justify-center pt-6 flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Button size="lg" onClick={() => navigate("/isabella")} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                <Brain className="h-5 w-5 mr-2" />Isabella AI
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/dreamspaces")}>
                <Sparkles className="h-5 w-5 mr-2" />DreamSpaces XR
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/singularity")}>
                <Zap className="h-5 w-5 mr-2" />Singularity
              </Button>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mt-12 text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              {vision.map((item, index) => (
                <motion.div
                  key={index}
                  className="glass-tamv p-4 rounded-lg border border-primary/20"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                >
                  <p className="text-sm">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gradient-epic mb-4">Ecosistema Institucional</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="glass-epic hover-lift cursor-pointer" onClick={() => navigate(feature.path)}>
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent><Button variant="ghost" className="w-full">Explorar</Button></CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
