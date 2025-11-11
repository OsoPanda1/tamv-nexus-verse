import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      {
        global: {
          headers: { Authorization: req.headers.get("Authorization")! },
        },
      }
    );

    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) {
      throw new Error("Usuario no autenticado");
    }

    const { action, content, assetId, metadata } = await req.json();

    if (action === "register") {
      // Generar hash SHA-256 del contenido
      const encoder = new TextEncoder();
      const data = encoder.encode(content || JSON.stringify(metadata));
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const contentHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

      // Generar QR code data URI (simple string para QR)
      const qrData = `https://tamv.network/pi/${contentHash}`;

      // Registrar en Book PI
      const { data: piRecord, error } = await supabaseClient
        .from("book_pi_registry")
        .insert({
          user_id: user.id,
          asset_id: assetId,
          content_hash: contentHash,
          qr_code: qrData,
          metadata: {
            ...metadata,
            registered_at: new Date().toISOString(),
            content_preview: content ? content.substring(0, 200) : null
          }
        })
        .select()
        .single();

      if (error) {
        console.error("Error registrando PI:", error);
        throw error;
      }

      return new Response(
        JSON.stringify({
          success: true,
          piRecord: {
            ...piRecord,
            hash: contentHash,
            qr: qrData
          }
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (action === "query") {
      const { hash } = await req.json();

      const query = supabaseClient
        .from("book_pi_registry")
        .select("*");

      if (hash) {
        query.eq("content_hash", hash);
      } else {
        query.eq("user_id", user.id);
      }

      const { data, error } = await query.order("timestamp", { ascending: false });

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, records: data }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    throw new Error("Acción no válida");

  } catch (error) {
    console.error("Error en book-pi-registry:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Error desconocido"
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
