import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, Minimize2, Send, Loader2, Heart, Lightbulb } from "lucide-react";
import { useIsabellaChat } from "@/hooks/useIsabellaChat";
import { toast } from "sonner";
import isabellaAvatar from "@/assets/isabella-avatar.jpg";

const IsabellaWidget = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const { messages, isLoading, sendMessage, analyzeEmotion, getSuggestions } = useIsabellaChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;
    
    const messageText = inputValue;
    setInputValue("");
    await sendMessage(messageText);
  };

  const handleEmotionalAnalysis = async () => {
    if (messages.length === 0) {
      toast.info("Escribe algunos mensajes primero para analizar tu estado emocional");
      return;
    }

    const lastUserMessages = messages
      .filter(m => m.role === "user")
      .slice(-3)
      .map(m => m.content)
      .join(" ");

    const analysis = await analyzeEmotion(lastUserMessages);
    
    if (analysis) {
      toast.success("Análisis emocional completado", {
        description: analysis.analisis || "Estado emocional procesado"
      });
    }
  };

  const handleGetSuggestions = async () => {
    const context = "Usuario explorando TAMV Online, interesado en experiencias inmersivas";
    const suggestions = await getSuggestions(context);
    
    if (suggestions?.sugerencias) {
      toast.info("Sugerencias personalizadas", {
        description: `${suggestions.sugerencias.length} recomendaciones disponibles`
      });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded ? (
        <Card className="w-96 h-[500px] glass-effect border-primary/30 shadow-cyber flex flex-col">
          <div className="p-4 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img 
                  src={isabellaAvatar} 
                  alt="Isabella AI" 
                  className="w-10 h-10 rounded-full border-2 border-primary animate-glow"
                />
                <div>
                  <h3 className="font-semibold text-sm">Isabella AI</h3>
                  <p className="text-xs text-muted-foreground">Asistente consciente TAMV</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleEmotionalAnalysis}
                  title="Análisis emocional"
                >
                  <Heart className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleGetSuggestions}
                  title="Sugerencias personalizadas"
                >
                  <Lightbulb className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setIsExpanded(false)}
                >
                  <Minimize2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            {messages.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                <Sparkles className="h-12 w-12 mx-auto mb-4 text-primary animate-pulse" />
                <p className="text-sm">¡Hola! Soy Isabella AI, tu asistente consciente.</p>
                <p className="text-xs mt-2">Estoy aquí para ayudarte con análisis emocional, sugerencias personalizadas y más.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] p-3 rounded-2xl ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-primary to-secondary text-white"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-muted p-3 rounded-2xl">
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>

          <div className="p-4 border-t border-border/50">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Escribe tu mensaje..."
                disabled={isLoading}
                className="flex-1 bg-background/50"
              />
              <Button 
                size="icon" 
                onClick={handleSend}
                disabled={isLoading || !inputValue.trim()}
                className="bg-gradient-to-r from-primary to-secondary"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <Button
          size="icon"
          onClick={() => setIsExpanded(true)}
          className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-secondary shadow-cyber animate-glow hover:scale-110 transition-transform"
        >
          <Sparkles className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
};

export default IsabellaWidget;
