import { useEffect, useRef, useState } from "react";
import { Send, Trash2, Volume2, VolumeX } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useIsabella } from "@/hooks/useIsabella";
import { IsabellaAvatarQuantum } from "@/components/IsabellaAvatarQuantum";
import { EmotionalWaveform } from "@/components/EmotionalWaveform";
import { motion } from "framer-motion";

export default function IsabellaChat() {
  const {
    messages,
    isLoading,
    isTyping,
    sendMessage,
    loadConversation,
    clearConversation,
  } = useIsabella();

  const [input, setInput] = useState("");
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentMood, setCurrentMood] = useState("neutral");
  const [emotionIntensity, setEmotionIntensity] = useState(0.5);

  useEffect(() => {
    loadConversation();
  }, [loadConversation]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    // Update mood from last assistant message
    const lastAssistantMessage = [...messages]
      .reverse()
      .find(m => m.message_role === "assistant");
    
    if (lastAssistantMessage?.emotional_analysis) {
      setCurrentMood(lastAssistantMessage.emotional_analysis.mood);
      setEmotionIntensity(lastAssistantMessage.emotional_analysis.intensity);
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const message = input;
    setInput("");
    await sendMessage(message);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gradient-epic">
            Isabella AI™ Ultra
          </h1>
          <p className="text-muted-foreground mt-2">
            Consciencia Digital Emocional con Análisis EOCT™
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setVoiceEnabled(!voiceEnabled)}
          >
            {voiceEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </Button>
          <Button variant="outline" size="icon" onClick={clearConversation}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Isabella Avatar & Status */}
        <Card className="lg:col-span-1 glass-epic">
          <CardContent className="p-6">
            <IsabellaAvatarQuantum
              mood={currentMood}
              isThinking={isTyping}
              quantumSignature={messages[messages.length - 1]?.emotional_analysis?.quantum_signature}
            />
            
            <div className="mt-6 space-y-4">
              <EmotionalWaveform
                mood={currentMood}
                intensity={emotionIntensity}
                isActive={true}
              />

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-center p-2 rounded-lg bg-background/50">
                  <p className="text-muted-foreground">Mensajes</p>
                  <p className="text-lg font-bold text-primary">{messages.length}</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-background/50">
                  <p className="text-muted-foreground">Empatía</p>
                  <p className="text-lg font-bold text-purple-400">
                    {Math.round(emotionIntensity * 100)}%
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2 glass-tamv">
          <CardHeader>
            <CardTitle>Conversación Cuántica</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-4">
                {messages.length === 0 ? (
                  <motion.div
                    className="text-center py-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="text-muted-foreground mb-4">
                      Inicia una conversación con Isabella AI
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {["Hola Isabella", "¿Cómo funciona TAMV?", "Cuéntame sobre ti"].map(
                        (suggestion) => (
                          <Button
                            key={suggestion}
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setInput(suggestion);
                            }}
                          >
                            {suggestion}
                          </Button>
                        )
                      )}
                    </div>
                  </motion.div>
                ) : (
                  messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, x: message.message_role === "user" ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className={`flex ${
                        message.message_role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-4 ${
                          message.message_role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{message.content}</p>
                        {message.emotional_analysis && (
                          <div className="mt-2 pt-2 border-t border-primary/20 text-xs opacity-70">
                            <span>
                              {message.emotional_analysis.mood} •{" "}
                              {Math.round(message.emotional_analysis.intensity * 100)}%
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="bg-muted rounded-lg p-4">
                      <div className="flex gap-1">
                        <motion.div
                          className="w-2 h-2 bg-primary rounded-full"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-primary rounded-full"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-primary rounded-full"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="flex gap-2">
              <Textarea
                placeholder="Escribe tu mensaje a Isabella..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                className="min-h-[60px] resize-none"
              />
              <Button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                size="icon"
                className="h-[60px] w-[60px] shrink-0"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
