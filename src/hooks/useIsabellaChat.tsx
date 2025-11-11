import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

type Message = { role: "user" | "assistant"; content: string };

export const useIsabellaChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/isabella-chat`;

  // Cargar historial de conversaciones al iniciar
  useEffect(() => {
    loadConversationHistory();
  }, []);

  const loadConversationHistory = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('isabella_conversations')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true })
        .limit(50);

      if (error) throw error;

      if (data) {
        const loadedMessages: Message[] = data.map(msg => ({
          role: msg.message_role as "user" | "assistant",
          content: msg.content
        }));
        setMessages(loadedMessages);
      }
    } catch (error) {
      console.error("Error cargando historial:", error);
    }
  };

  const saveMessage = async (role: "user" | "assistant", content: string, emotionalAnalysis?: any) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase
        .from('isabella_conversations')
        .insert({
          user_id: user.id,
          message_role: role,
          content,
          emotional_analysis: emotionalAnalysis
        });

      if (error) throw error;
    } catch (error) {
      console.error("Error guardando mensaje:", error);
    }
  };

  const sendMessage = async (userMessage: string) => {
    const userMsg: Message = { role: "user", content: userMessage };
    setMessages(prev => [...prev, userMsg]);
    await saveMessage("user", userMessage);
    setIsLoading(true);

    let assistantContent = "";

    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          type: "chat"
        }),
      });

      if (!response.ok || !response.body) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Error al conectar con Isabella AI");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        let newlineIndex: number;

        while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIndex);
          buffer = buffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              assistantContent += content;
              setMessages(prev => {
                const lastMsg = prev[prev.length - 1];
                if (lastMsg?.role === "assistant") {
                  return prev.map((m, i) =>
                    i === prev.length - 1 ? { ...m, content: assistantContent } : m
                  );
                }
                return [...prev, { role: "assistant", content: assistantContent }];
              });
            }
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }

      // Guardar respuesta final de Isabella
      if (assistantContent) {
        await saveMessage("assistant", assistantContent);
      }

      setIsLoading(false);
    } catch (error) {
      console.error("Error en chat:", error);
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: `Lo siento, encontré un error: ${error instanceof Error ? error.message : "Error desconocido"}. Por favor intenta de nuevo.`
        }
      ]);
      setIsLoading(false);
    }
  };

  const analyzeEmotion = async (text: string) => {
    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: text }],
          type: "emotional"
        }),
      });

      if (!response.ok) {
        throw new Error("Error en análisis emocional");
      }

      return await response.json();
    } catch (error) {
      console.error("Error en análisis emocional:", error);
      return null;
    }
  };

  const getSuggestions = async (context: string) => {
    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: context }],
          type: "suggestions"
        }),
      });

      if (!response.ok) {
        throw new Error("Error al obtener sugerencias");
      }

      return await response.json();
    } catch (error) {
      console.error("Error al obtener sugerencias:", error);
      return null;
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return {
    messages,
    isLoading,
    sendMessage,
    analyzeEmotion,
    getSuggestions,
    clearChat
  };
};
