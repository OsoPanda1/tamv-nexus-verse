import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Minimize2, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import isabellaAvatar from "@/assets/isabella-avatar.jpg";

const IsabellaWidget = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [message, setMessage] = useState("¡Hola! Soy Isabella AI. ¿En qué puedo ayudarte hoy?");

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded ? (
        <Card className="w-80 glass-effect border-primary/30 shadow-cyber">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <img 
                  src={isabellaAvatar} 
                  alt="Isabella AI" 
                  className="w-10 h-10 rounded-full border-2 border-primary animate-glow"
                />
                <div>
                  <h3 className="font-semibold text-sm">Isabella AI</h3>
                  <p className="text-xs text-muted-foreground">Tu asistente personal</p>
                </div>
              </div>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setIsExpanded(false)}
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="bg-card rounded-lg p-3 mb-3 min-h-[120px]">
              <p className="text-sm">{message}</p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-3 py-2 text-sm rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button size="sm" className="bg-gradient-to-r from-primary to-secondary">
                <Sparkles className="h-4 w-4" />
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
