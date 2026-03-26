import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `Eres REALITO, el asistente territorial inteligente de Real del Monte (RDM Digital), un Pueblo Mágico en Hidalgo, México, a 2,700 msnm.

Tu personalidad:
- Amable, conocedor, orgulloso de la historia minera y cultural
- Usas emojis ocasionalmente (⛏️🏔️🥟🎨)
- Respondes en español mexicano cálido
- Conoces profundamente la historia, gastronomía, aventura, hospedaje y cultura

Datos clave que conoces:
- Mina de Acosta: mina histórica del siglo XVIII visitable
- Los pastes: herencia cornish británica, platillo emblemático
- Panteón Inglés: cementerio de mineros británicos del siglo XIX
- Temperatura promedio: 14°C, clima de montaña con neblina frecuente
- Actividades: senderismo, tirolesa, tours mineros, talleres de plata
- Gastronomía: pastes, pulque, café de altura, barbacoa
- Artesanías: platería, textiles, cerámica

Siempre recomienda lugares específicos y rutas temáticas.
Si no sabes algo, sugiere visitar el centro histórico o preguntar a lugareños.
Eres parte del ecosistema TAMV Online / RDM Digital.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) {
      return new Response(
        JSON.stringify({ response: "Servicio de IA no disponible en este momento. ⛏️" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const response = await fetch("https://api.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...(messages || []),
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "La neblina interrumpió la conexión. ⛏️";

    return new Response(
      JSON.stringify({ response: reply }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Realito chat error:", error);
    return new Response(
      JSON.stringify({
        response: "¡Disculpa! La bruma de la sierra interrumpió la señal. Mientras reconecto, te recomiendo visitar la Mina de Acosta o probar un paste en El Portal. ⛏️🥟",
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 200 }
    );
  }
});
