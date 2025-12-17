import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Smile, Gift, Crown, Shield, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ChatMessage {
  id: string;
  user: string;
  avatar?: string;
  message: string;
  timestamp: Date;
  type: "message" | "gift" | "follow" | "system";
  badge?: "creator" | "mod" | "vip" | "subscriber";
  giftInfo?: {
    name: string;
    icon: string;
    value: number;
  };
}

interface LiveChatProps {
  streamId: string;
  onSendMessage?: (message: string) => void;
  onGiftClick?: () => void;
}

const SAMPLE_MESSAGES: ChatMessage[] = [
  { id: "1", user: "AnaCreadora", message: "¡Increíble stream! 🔥", timestamp: new Date(), type: "message", badge: "creator" },
  { id: "2", user: "GamerPro", message: "¿Cuándo empezamos?", timestamp: new Date(), type: "message", badge: "subscriber" },
  { id: "3", user: "LunaNova", message: "Hola a todos 👋", timestamp: new Date(), type: "message" },
  { id: "4", user: "Sistema", message: "DragonXR se ha unido al stream", timestamp: new Date(), type: "follow" },
  { id: "5", user: "CryptoKing", message: "", timestamp: new Date(), type: "gift", giftInfo: { name: "Estrella Épica", icon: "⭐", value: 10 } },
  { id: "6", user: "MusicaViva", message: "¡El contenido está genial!", timestamp: new Date(), type: "message", badge: "vip" },
];

const EMOJIS = ["🔥", "❤️", "😍", "🚀", "⭐", "💎", "👏", "🎉", "✨", "💜", "🌟", "💪"];

export const LiveChat = ({ streamId, onSendMessage, onGiftClick }: LiveChatProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>(SAMPLE_MESSAGES);
  const [newMessage, setNewMessage] = useState("");
  const [showEmojis, setShowEmojis] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Simulate incoming messages
  useEffect(() => {
    const sampleUsers = ["StarPlayer", "NightOwl", "SunnyDay", "CosmicDust", "PixelArt", "SynthWave"];
    const sampleMsgs = ["¡Qué bien!", "Esto está increíble", "Sigamos así 🔥", "Épico", "Vamos!! 💪", "❤️❤️❤️"];
    
    const interval = setInterval(() => {
      const randomUser = sampleUsers[Math.floor(Math.random() * sampleUsers.length)];
      const randomMsg = sampleMsgs[Math.floor(Math.random() * sampleMsgs.length)];
      
      const newMsg: ChatMessage = {
        id: Date.now().toString(),
        user: randomUser,
        message: randomMsg,
        timestamp: new Date(),
        type: "message",
      };
      
      setMessages(prev => [...prev.slice(-50), newMsg]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim()) return;

    const msg: ChatMessage = {
      id: Date.now().toString(),
      user: "TÚ",
      message: newMessage,
      timestamp: new Date(),
      type: "message",
      badge: "subscriber",
    };

    setMessages(prev => [...prev, msg]);
    onSendMessage?.(newMessage);
    setNewMessage("");
  };

  const addEmoji = (emoji: string) => {
    setNewMessage(prev => prev + emoji);
    setShowEmojis(false);
  };

  const getBadgeIcon = (badge?: string) => {
    switch (badge) {
      case "creator": return <Crown className="h-3 w-3 text-yellow-400" />;
      case "mod": return <Shield className="h-3 w-3 text-green-400" />;
      case "vip": return <Star className="h-3 w-3 text-purple-400" />;
      case "subscriber": return <Sparkles className="h-3 w-3 text-cyan-400" />;
      default: return null;
    }
  };

  return (
    <div className="h-full flex flex-col glass-epic rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border/50 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg flex items-center gap-2">
            💬 Chat en Vivo
            <Badge variant="secondary" className="text-xs">
              {messages.length} mensajes
            </Badge>
          </h3>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs text-muted-foreground">Conectado</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <AnimatePresence initial={false}>
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-3"
            >
              {msg.type === "gift" ? (
                // Gift Message
                <div className="flex items-center gap-2 p-3 rounded-xl bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
                  <motion.span 
                    className="text-3xl"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {msg.giftInfo?.icon}
                  </motion.span>
                  <div>
                    <span className="font-bold text-yellow-400">{msg.user}</span>
                    <span className="text-foreground/80"> envió </span>
                    <span className="font-bold text-yellow-300">{msg.giftInfo?.name}</span>
                    <Badge className="ml-2 bg-yellow-500/30 text-yellow-300 text-xs">
                      {msg.giftInfo?.value} TAU
                    </Badge>
                  </div>
                </div>
              ) : msg.type === "follow" ? (
                // Follow/Join Message
                <div className="text-center py-2">
                  <span className="text-sm text-muted-foreground bg-primary/10 px-4 py-1 rounded-full">
                    🎉 {msg.message}
                  </span>
                </div>
              ) : (
                // Regular Message
                <div className="flex items-start gap-2">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold">
                    {msg.user[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {msg.badge && (
                        <span className="inline-flex">{getBadgeIcon(msg.badge)}</span>
                      )}
                      <span className={`font-bold text-sm ${
                        msg.badge === "creator" ? "text-yellow-400" :
                        msg.badge === "mod" ? "text-green-400" :
                        msg.badge === "vip" ? "text-purple-400" :
                        msg.badge === "subscriber" ? "text-cyan-400" : ""
                      }`}>
                        {msg.user}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/90 break-words">{msg.message}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 border-t border-border/50 bg-background/50">
        {/* Emoji Picker */}
        <AnimatePresence>
          {showEmojis && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mb-3 p-2 rounded-xl bg-background/80 border border-border/50 flex flex-wrap gap-1"
            >
              {EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => addEmoji(emoji)}
                  className="p-2 hover:bg-primary/20 rounded-lg transition-colors text-lg"
                >
                  {emoji}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowEmojis(!showEmojis)}
            className="flex-shrink-0"
          >
            <Smile className="h-5 w-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onGiftClick}
            className="flex-shrink-0 text-yellow-400 hover:text-yellow-300 hover:bg-yellow-400/10"
          >
            <Gift className="h-5 w-5" />
          </Button>

          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Escribe un mensaje..."
            className="flex-1 bg-background/50"
          />

          <Button 
            onClick={handleSend}
            disabled={!newMessage.trim()}
            className="flex-shrink-0 bg-gradient-to-r from-primary to-accent"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LiveChat;
