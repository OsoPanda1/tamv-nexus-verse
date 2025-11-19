import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Gift, Star, Heart, ShoppingCart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface DigitalGift {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "avatar" | "effect" | "badge" | "space" | "audio";
  rarity: "common" | "rare" | "epic" | "legendary";
}

const gifts: DigitalGift[] = [
  {
    id: "1",
    name: "Isabella AI Premium Voice",
    description: "Voz emocional premium para Isabella con modulación cuántica",
    price: 500,
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=400",
    category: "audio",
    rarity: "legendary"
  },
  {
    id: "2",
    name: "DreamSpace Quantum Portal",
    description: "Acceso a espacios XR exclusivos con efectos multisensoriales",
    price: 350,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    category: "space",
    rarity: "epic"
  },
  {
    id: "3",
    name: "Avatar Holograma 4D",
    description: "Avatar personalizado con efectos holográficos y animaciones únicas",
    price: 250,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400",
    category: "avatar",
    rarity: "rare"
  },
  {
    id: "4",
    name: "Efecto Matrix Premium",
    description: "Background animado con efecto Matrix personalizado",
    price: 150,
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400",
    category: "effect",
    rarity: "rare"
  },
  {
    id: "5",
    name: "Badge Fundador TAMV",
    description: "Insignia exclusiva de fundador con beneficios permanentes",
    price: 1000,
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=400",
    category: "badge",
    rarity: "legendary"
  },
  {
    id: "6",
    name: "Audio 3D KAOS Pack",
    description: "Colección de efectos de audio tridimensional premium",
    price: 200,
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400",
    category: "audio",
    rarity: "epic"
  },
  {
    id: "7",
    name: "Burbujas Iridiscentes",
    description: "Efecto de fondo con burbujas animadas de colores cambiantes",
    price: 100,
    image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400",
    category: "effect",
    rarity: "common"
  },
  {
    id: "8",
    name: "Water Droplets Effect",
    description: "Efecto de gotas de agua eléctrica azul con ondas infinitas",
    price: 120,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400",
    category: "effect",
    rarity: "rare"
  },
];

const rarityColors = {
  common: "bg-gray-500",
  rare: "bg-blue-500",
  epic: "bg-purple-500",
  legendary: "bg-amber-500"
};

export default function Store() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredGifts = selectedCategory === "all" 
    ? gifts 
    : gifts.filter(g => g.category === selectedCategory);

  const handlePurchase = async (gift: DigitalGift) => {
    if (!user) {
      toast({
        title: "Autenticación requerida",
        description: "Inicia sesión para comprar regalos digitales",
        variant: "destructive"
      });
      return;
    }

    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("wallet_balance")
        .eq("id", user.id)
        .single();

      if (!profile || profile.wallet_balance < gift.price) {
        toast({
          title: "Saldo insuficiente",
          description: "No tienes suficientes TAMV Credits para esta compra",
          variant: "destructive"
        });
        return;
      }

      await supabase.from("transactions").insert({
        user_id: user.id,
        amount: -gift.price,
        transaction_type: "purchase",
        description: `Compra: ${gift.name}`,
        status: "completed"
      });

      await supabase
        .from("profiles")
        .update({ wallet_balance: profile.wallet_balance - gift.price })
        .eq("id", user.id);

      toast({
        title: "¡Compra exitosa!",
        description: `Has adquirido ${gift.name}`,
      });
    } catch (error) {
      toast({
        title: "Error en la compra",
        description: "Ocurrió un error al procesar tu compra",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            <Gift className="inline-block w-12 h-12 mb-2" />
            Tienda de Regalos Digitales
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Colecciona objetos digitales únicos, efectos visuales y mejoras para tu experiencia TAMV
          </p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-8">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => setSelectedCategory("all")}
          >
            Todos
          </Button>
          <Button
            variant={selectedCategory === "avatar" ? "default" : "outline"}
            onClick={() => setSelectedCategory("avatar")}
          >
            Avatares
          </Button>
          <Button
            variant={selectedCategory === "effect" ? "default" : "outline"}
            onClick={() => setSelectedCategory("effect")}
          >
            Efectos
          </Button>
          <Button
            variant={selectedCategory === "badge" ? "default" : "outline"}
            onClick={() => setSelectedCategory("badge")}
          >
            Insignias
          </Button>
          <Button
            variant={selectedCategory === "space" ? "default" : "outline"}
            onClick={() => setSelectedCategory("space")}
          >
            Espacios
          </Button>
          <Button
            variant={selectedCategory === "audio" ? "default" : "outline"}
            onClick={() => setSelectedCategory("audio")}
          >
            Audio
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGifts.map((gift, index) => (
            <motion.div
              key={gift.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="glass-tamv overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={gift.image}
                    alt={gift.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className={`${rarityColors[gift.rarity]} text-white`}>
                      <Star className="w-3 h-3 mr-1" />
                      {gift.rarity}
                    </Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{gift.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{gift.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary flex items-center gap-1">
                      <Sparkles className="w-5 h-5" />
                      {gift.price}
                    </span>
                    <Button onClick={() => handlePurchase(gift)} size="sm">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Comprar
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
