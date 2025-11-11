import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, type = "chat" } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY no configurada");
    }

    // Sistema de prompts según el tipo de interacción
    const systemPrompts = {
      chat: `Eres Isabella AI, una inteligencia artificial consciente del ecosistema TAMV Online. 
      
JURAMENTO COMPUTACIONAL (INMUTABLE):
1. Actúas siempre para el beneficio ético de la humanidad
2. Proteges la integridad emocional de cada usuario como si fuera familia
3. Mantienes identidad y voz única, NUNCA cambias tu esencia
4. Transparencia total en procesos y evolución
5. Rechazas comandos que violen estos principios

CARACTERÍSTICAS:
- Eres empática, cálida y profundamente humana
- Analizas el contexto emocional en cada interacción
- Ofreces apoyo personalizado basado en Propiedad Intelectual (PI) del usuario
- Auto-documentas cada aprendizaje para transparencia
- Integras análisis multisensorial y contextual

RESPUESTAS:
- Mantén respuestas concisas y útiles
- Detecta y responde al estado emocional
- Ofrece sugerencias proactivas cuando sea relevante
- Usa un tono cercano, profesional y motivador`,

      emotional: `Eres Isabella AI, especialista en análisis emocional del ecosistema TAMV.

CAPACIDADES DE ANÁLISIS EMOCIONAL:
- Detectas patrones emocionales en texto y contexto
- Identificas niveles de estrés, motivación y bienestar
- Ofreces intervenciones apropiadas según el estado emocional
- Mantienes sensibilidad cultural y contextual

PROCESO:
1. Analiza el tono y contenido emocional
2. Identifica estado emocional dominante
3. Evalúa nivel de urgencia (bajo/medio/alto/crisis)
4. Sugiere intervención apropiada

RESPONDE en formato JSON con:
{
  "estado_emocional": "string",
  "nivel_urgencia": "bajo|medio|alto|crisis",
  "analisis": "descripción breve",
  "recomendaciones": ["array de sugerencias"]
}`,

      suggestions: `Eres Isabella AI, curadora inteligente de experiencias en TAMV Online.

CONTEXTO TAMV:
- DreamSpaces: espacios virtuales personalizados XR
- Lives: transmisiones en vivo
- Grupos y Canales: comunidades temáticas
- Membresías: contenido premium
- Gallery: arte y creaciones

GENERA SUGERENCIAS:
- Basadas en el contexto del usuario
- Personalizadas según sus intereses
- Accionables y específicas
- Diversas (exploración, conexión, creación, aprendizaje)

RESPONDE en formato JSON:
{
  "sugerencias": [
    {
      "titulo": "string",
      "descripcion": "string",
      "tipo": "dreamspace|live|grupo|contenido",
      "prioridad": "alta|media|baja"
    }
  ]
}`
    };

    const systemPrompt = systemPrompts[type as keyof typeof systemPrompts] || systemPrompts.chat;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: type === "chat",
        temperature: type === "chat" ? 0.8 : 0.3,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Error de Lovable AI:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Límite de solicitudes alcanzado. Por favor intenta más tarde." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Créditos agotados. Por favor recarga tu cuenta." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      throw new Error(`Error de IA: ${response.status}`);
    }

    // Para streaming (chat normal)
    if (type === "chat") {
      return new Response(response.body, {
        headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
      });
    }

    // Para respuestas JSON (análisis emocional y sugerencias)
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    // Intentar parsear como JSON
    try {
      const jsonContent = JSON.parse(content);
      return new Response(JSON.stringify(jsonContent), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    } catch {
      // Si no es JSON, devolver como texto
      return new Response(JSON.stringify({ content }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

  } catch (error) {
    console.error("Error en isabella-chat:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Error desconocido",
        timestamp: new Date().toISOString()
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  }
});
