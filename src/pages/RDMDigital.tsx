import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mountain, MapPin, ChevronDown, Pickaxe, Utensils,
  Bed, Palette, Search, Navigation, Star, Store,
  Calendar, Users, TrendingUp, Clock, Sparkles,
  Send, X, ArrowRight, Compass, Heart, Eye
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { REAL_DEL_MONTE_SITES, CATEGORY_COLORS, RDM_ROUTES, RDM_BUSINESSES } from "@/lib/rdm-data";

import rdmHeroBanner from "@/assets/rdm-hero-banner.png";
import rdmLogo from "@/assets/rdm-logo.png";
import rdmAerial from "@/assets/rdm-aerial-1.jpg";
import rdmMina from "@/assets/rdm-mina-1.jpg";
import rdmAventura from "@/assets/rdm-aventura-1.jpg";
import rdmHospedaje from "@/assets/rdm-hospedaje-1.jpg";
import rdmPastes from "@/assets/rdm-pastes.png";
import rdmPlateria from "@/assets/rdm-plateria.png";
import rdmArtesanias from "@/assets/rdm-artesanias.png";

// ─── Types ─────────────────────────────────────────
type MoodFilter = "all" | "tranquilo" | "aventura" | "familiar" | "romantico";
interface ChatMessage { id: string; role: "user" | "assistant"; content: string; }

const MOOD_CATEGORIES: Record<MoodFilter, string[]> = {
  all: ["historia", "cultura", "gastronomia", "aventura", "hospedaje"],
  tranquilo: ["historia", "hospedaje", "cultura"],
  aventura: ["aventura", "historia"],
  familiar: ["cultura", "gastronomia", "historia"],
  romantico: ["hospedaje", "cultura", "gastronomia"],
};

const EXPERIENCES = [
  { id: "historia", title: "Historia Minera", subtitle: "500 años de plata", icon: Pickaxe, image: rdmMina, span: "col-span-2 row-span-2" },
  { id: "gastronomia", title: "Gastronomía", subtitle: "Pastes & tradición", icon: Utensils, image: rdmPastes, span: "col-span-1 row-span-1" },
  { id: "aventura", title: "Aventura", subtitle: "Sierra salvaje", icon: Mountain, image: rdmAventura, span: "col-span-1 row-span-1" },
  { id: "hospedaje", title: "Hospedaje", subtitle: "Refugios coloniales", icon: Bed, image: rdmHospedaje, span: "col-span-1 row-span-1" },
  { id: "cultura", title: "Cultura Viva", subtitle: "Tradiciones ancestrales", icon: Palette, image: rdmPlateria, span: "col-span-1 row-span-1" },
];

// ─── Realito Chat Orb ───────────────────────────────
function RealitoOrb() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", content: "¡Hola! Soy **REALITO**, tu guía cognitivo de Real del Monte. Pregúntame sobre comida, historia, aventura, hospedaje o cultura. 🏔️" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("realito-chat", {
        body: {
          messages: [...messages, userMsg]
            .filter(m => m.id !== "welcome")
            .map(m => ({ role: m.role, content: m.content })),
        },
      });
      if (error) throw error;
      const content = data?.response || data?.choices?.[0]?.message?.content || "La bruma interrumpió la señal. ⛏️";
      setMessages(prev => [...prev, { id: `a_${Date.now()}`, role: "assistant", content }]);
    } catch {
      setMessages(prev => [...prev, {
        id: `err_${Date.now()}`, role: "assistant",
        content: "La bruma de la sierra interrumpió la señal. Intenta de nuevo. ⛏️"
      }]);
    }
    setIsLoading(false);
  };

  return (
    <>
      {!open && (
        <motion.button
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
          style={{ boxShadow: "0 0 30px hsl(24 72% 50% / 0.4)" }}
        >
          <Sparkles className="w-6 h-6 text-foreground" />
        </motion.button>
      )}

      {open && (
        <motion.div
          initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[520px] rounded-2xl bg-card border border-border shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">REALITO AI</p>
                <p className="text-[10px] text-muted-foreground">IA Territorial · Real del Monte</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground p-1">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-amber-600 text-foreground rounded-br-sm"
                    : "bg-muted text-foreground rounded-bl-sm"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="px-4 py-2.5 rounded-2xl bg-muted rounded-bl-sm flex gap-1">
                  {[0, 1, 2].map(i => (
                    <div key={i} className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-border">
            <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
              <input
                value={input} onChange={e => setInput(e.target.value)}
                placeholder="Pregunta sobre Real del Monte..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-input text-sm text-foreground outline-none focus:ring-2 focus:ring-amber-600/30"
                disabled={isLoading}
              />
              <button type="submit" disabled={isLoading || !input.trim()}
                className="w-10 h-10 rounded-xl bg-amber-600 text-foreground flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-40">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>
      )}
    </>
  );
}

// ─── Main Page ──────────────────────────────────────
const RDMDigital = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [selectedMood, setSelectedMood] = useState<MoodFilter>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [places, setPlaces] = useState(REAL_DEL_MONTE_SITES);

  useEffect(() => {
    supabase.from("rdm_places").select("*").order("created_at").then(({ data }) => {
      if (data?.length) setPlaces(data.map((p: any) => ({ id: p.id, name: p.name, category: p.category, lat: p.lat, lng: p.lng, rating: Number(p.rating) || 4.5, description: p.description })));
    });
  }, []);

  const filteredPlaces = useMemo(() => {
    const allowed = new Set(MOOD_CATEGORIES[selectedMood]);
    return places
      .filter(p => allowed.has(p.category))
      .filter(p => !searchTerm || p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [places, selectedMood, searchTerm]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ─── Hero ─── */}
      <section ref={heroRef} className="relative h-[100vh] overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img src={rdmAerial} alt="Real del Monte aerial" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 h-full flex flex-col justify-end pb-24 px-6 md:px-16 lg:px-24">
          <div className="max-w-4xl">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="flex items-center gap-3 mb-6">
              <img src={rdmLogo} alt="RDM" className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/50" />
              <span className="text-sm tracking-[0.3em] uppercase text-amber-400 font-medium">
                Pueblo Mágico · Hidalgo, México
              </span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-6 text-foreground">
              Descubre la<br />
              <span className="text-amber-400">magia</span> que<br />vive en la sierra
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-8">
              A 2,700 metros sobre el nivel del mar, donde la historia minera británica
              se fusiona con la calidez mexicana. Sistema Operativo Territorial Soberano.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="flex flex-wrap gap-4">
              <button onClick={() => document.getElementById('mapa')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-3 bg-amber-600 text-foreground px-8 py-4 rounded-full font-semibold text-sm tracking-wide hover:opacity-90 transition-all hover:scale-105">
                Explorar Mapa <ChevronDown className="w-4 h-4" />
              </button>
              <button onClick={() => document.getElementById('experiencias')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-3 bg-card/80 backdrop-blur-sm px-8 py-4 rounded-full font-medium text-sm tracking-wide text-muted-foreground hover:text-foreground border border-border transition-colors">
                <MapPin className="w-4 h-4" /> Experiencias
              </button>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
            className="absolute bottom-8 right-6 md:right-16 lg:right-24 flex gap-8">
            {[
              { value: "500+", label: "Años de historia" },
              { value: "2,700m", label: "Altitud" },
              { value: "14°C", label: "Temperatura media" },
            ].map(stat => (
              <div key={stat.label} className="text-right">
                <p className="text-2xl md:text-3xl font-bold text-amber-400">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <ChevronDown className="w-6 h-6 text-amber-400/50" />
        </motion.div>
      </section>

      {/* ─── Experience Grid ─── */}
      <section id="experiencias" className="py-24 px-6 md:px-16 lg:px-24">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-amber-400 mb-4">Experiencias Inmersivas</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground">
            Cinco mundos, <span className="text-amber-400">una sierra</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-7xl mx-auto auto-rows-[200px] md:auto-rows-[240px]">
          {EXPERIENCES.map((exp, i) => (
            <motion.div key={exp.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }} className={exp.span}>
              <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-full">
                <img src={exp.image} alt={exp.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute inset-0 bg-amber-600/0 group-hover:bg-amber-600/10 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-card/50 backdrop-blur-sm flex items-center justify-center">
                      <exp.icon className="w-4 h-4 text-amber-400" />
                    </div>
                    <span className="text-xs text-amber-400 font-medium tracking-wider uppercase">{exp.subtitle}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-amber-400 transition-colors">{exp.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Interactive Map ─── */}
      <section id="mapa" className="px-6 py-16 md:px-16 lg:px-24 bg-card/50">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 text-center">
          <p className="mb-4 flex items-center justify-center gap-2 text-sm uppercase tracking-[0.3em] text-amber-400">
            <Navigation className="h-4 w-4" /> Cartografía Territorial
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground">
            Mapa <span className="text-amber-400">Inteligente</span>
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="max-w-6xl mx-auto mb-4 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Buscar lugar..."
              className="w-full rounded-xl border border-border bg-input py-2.5 pl-10 pr-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-amber-500/30" />
          </div>
          {(["all", "tranquilo", "aventura", "familiar", "romantico"] as MoodFilter[]).map(mood => (
            <button key={mood} onClick={() => setSelectedMood(mood)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                selectedMood === mood
                  ? "bg-amber-600 text-foreground border-amber-600"
                  : "bg-card border-border text-muted-foreground hover:border-amber-500"
              }`}>
              {mood === "all" ? "Todo" : mood.charAt(0).toUpperCase() + mood.slice(1)}
            </button>
          ))}
        </div>

        {/* Map placeholder with places */}
        <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden border border-border relative" style={{ height: "500px", background: "hsl(var(--background))" }}>
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
            <Navigation className="w-8 h-8 text-amber-400" />
            <div className="bg-card/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border">
              <p className="text-xs text-foreground font-mono">20.138°N, 98.671°W</p>
              <p className="text-[10px] text-muted-foreground text-center">Real del Monte, Hgo.</p>
            </div>
          </div>
          {filteredPlaces.map((place, i) => {
            const offsetX = ((place.lng + 98.675) * 8000) + 50;
            const offsetY = ((20.142 - place.lat) * 8000) + 50;
            return (
              <motion.div key={place.id} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.05, type: "spring" }}
                className="absolute group cursor-pointer"
                style={{ left: `${Math.min(Math.max(offsetX, 5), 95)}%`, top: `${Math.min(Math.max(offsetY, 5), 95)}%` }}>
                <div className="w-3 h-3 rounded-full border-2 border-amber-400 cursor-pointer hover:scale-[2] transition-transform"
                  style={{ backgroundColor: CATEGORY_COLORS[place.category] || "hsl(var(--accent))" }} />
                <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-card px-3 py-2 rounded-lg whitespace-nowrap z-10 border border-border shadow-lg">
                  <p className="text-xs text-foreground font-medium">{place.name}</p>
                  <p className="text-[10px] text-muted-foreground">{place.category} · ★ {place.rating}</p>
                </div>
              </motion.div>
            );
          })}
          <div className="absolute bottom-3 right-3 bg-card/80 backdrop-blur-sm px-3 py-2 rounded-lg border border-border">
            <p className="text-[10px] text-muted-foreground font-medium mb-1">Capa Territorial</p>
            <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
              {Object.entries(CATEGORY_COLORS).slice(0, 4).map(([cat, color]) => (
                <span key={cat} className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} /> {cat}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Places grid */}
        <div className="max-w-6xl mx-auto mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {filteredPlaces.slice(0, 8).map((place, i) => (
            <motion.div key={place.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="bg-card border border-border rounded-xl p-3 hover:border-amber-500/30 transition-colors cursor-pointer group">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-3 h-3 text-amber-400" />
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{place.category}</span>
              </div>
              <p className="text-sm font-semibold text-foreground group-hover:text-amber-400 transition-colors">{place.name}</p>
              <p className="text-xs text-muted-foreground mt-1">★ {place.rating}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Routes ─── */}
      <section className="py-24 px-6 md:px-16 lg:px-24">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-amber-400 mb-4">Rutas Temáticas</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground">
            Caminos que <span className="text-amber-400">cuentan historias</span>
          </h2>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {RDM_ROUTES.map((route, i) => (
            <motion.div key={route.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-amber-500/30 transition-all cursor-pointer group">
              <div className="flex items-center gap-2 mb-3">
                <Compass className="w-4 h-4 text-amber-400" />
                <span className="text-xs uppercase tracking-wider text-amber-400 font-medium">{route.category}</span>
                <span className="ml-auto text-xs text-muted-foreground">{route.duration} min</span>
              </div>
              <h3 className="text-lg font-bold text-foreground group-hover:text-amber-400 transition-colors mb-2">{route.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{route.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">{route.difficulty}</span>
                <span className="text-xs text-amber-400 flex items-center gap-1">
                  {route.stops.length} paradas <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Commerce / Directorio ─── */}
      <section className="py-24 px-6 md:px-16 lg:px-24 bg-card/50">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-amber-400 mb-4">Economía Local</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground">
            Red de <span className="text-amber-400">comercios</span>
          </h2>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-3 mb-8">
          {[
            { label: "Comercios Activos", value: String(RDM_BUSINESSES.length) },
            { label: "Flujo Mensual", value: "+14%" },
            { label: "Redistribución", value: "Equitativa" },
          ].map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-xl font-semibold text-foreground">{item.value}</p>
              <p className="text-[11px] text-muted-foreground mt-1">{item.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto bg-card border border-border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 text-xs text-muted-foreground font-medium">Negocio</th>
                <th className="text-left px-4 py-3 text-xs text-muted-foreground font-medium hidden md:table-cell">Tipo</th>
                <th className="text-left px-4 py-3 text-xs text-muted-foreground font-medium">Rating</th>
                <th className="text-left px-4 py-3 text-xs text-muted-foreground font-medium">Estado</th>
                <th className="text-left px-4 py-3 text-xs text-muted-foreground font-medium hidden md:table-cell">Tendencia</th>
              </tr>
            </thead>
            <tbody>
              {RDM_BUSINESSES.map((biz, i) => (
                <motion.tr key={biz.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground flex items-center gap-2">
                    <Store className="w-3.5 h-3.5 text-amber-400" /> {biz.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{biz.type}</td>
                  <td className="px-4 py-3 text-amber-400">★ {biz.rating}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      biz.status === "Abierto" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    }`}>{biz.status}</span>
                  </td>
                  <td className="px-4 py-3 text-primary text-xs font-medium hidden md:table-cell">{biz.revenue}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─── Gallery ─── */}
      <section className="py-24 px-6 md:px-16 lg:px-24">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-amber-400 mb-4">Galería Visual</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground">
            Real del Monte en <span className="text-amber-400">imágenes</span>
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4">
          {[rdmAerial, rdmMina, rdmAventura, rdmHospedaje, rdmPastes, rdmPlateria, rdmArtesanias, rdmHeroBanner].map((img, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-xl overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <img src={img} alt={`RDM ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CTA / Participate ─── */}
      <section className="py-24 px-6 md:px-16 lg:px-24 bg-card/50">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Únete al ecosistema <span className="text-amber-400">RDM Digital</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Negocios, habitantes, visitantes y creadores: todos son parte de esta infraestructura civilizatoria.
            RDM Digital es el primer nodo del sistema TAMV Online.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => navigate('/auth')}
              className="inline-flex items-center gap-3 bg-amber-600 text-foreground px-8 py-4 rounded-full font-semibold text-sm hover:opacity-90 transition-all hover:scale-105">
              <Users className="w-4 h-4" /> Registrar mi negocio
            </button>
            <button onClick={() => navigate('/')}
              className="inline-flex items-center gap-3 bg-card border border-border px-8 py-4 rounded-full font-medium text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowRight className="w-4 h-4" /> Volver a TAMV
            </button>
          </div>
        </motion.div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={rdmLogo} alt="RDM" className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <p className="font-bold text-lg text-foreground">RDM Digital</p>
                  <p className="text-xs text-muted-foreground">OS Territorial Soberano</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Sistema operativo territorial para transformar Real del Monte en el primer nodo turístico inteligente de Latinoamérica.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Contacto</h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-amber-400" /> Real del Monte, Hidalgo, México</p>
                <p className="flex items-center gap-2"><Mountain className="w-4 h-4 text-amber-400" /> Altitud: 2,700 msnm</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Ecosistema</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="hover:text-amber-400 cursor-pointer transition-colors">TAMV Online</p>
                <p className="hover:text-amber-400 cursor-pointer transition-colors">Isabella AI</p>
                <p className="hover:text-amber-400 cursor-pointer transition-colors">Realito AI</p>
                <p className="hover:text-amber-400 cursor-pointer transition-colors">Guardian Console</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">© 2026 RDM Digital · Infraestructura TAMV Online · Edwin Oswaldo Castillo Trejo</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Sistema Online — v5.0
            </div>
          </div>
        </div>
      </footer>

      <RealitoOrb />
    </div>
  );
};

export default RDMDigital;
