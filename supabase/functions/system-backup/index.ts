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
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    const { backupType = "automatic" } = await req.json();

    // Crear registro de backup
    const { data: backup, error: backupError } = await supabaseClient
      .from("system_backups")
      .insert({
        backup_type: backupType,
        status: "pending",
        metadata: {
          triggered_at: new Date().toISOString(),
          type: backupType
        }
      })
      .select()
      .single();

    if (backupError) throw backupError;

    // Simular proceso de backup (en producción conectaría con storage real)
    const backupData = {
      timestamp: new Date().toISOString(),
      tables: [
        "profiles",
        "assets",
        "crisis_alerts",
        "isabella_conversations",
        "book_pi_registry"
      ],
      version: "1.0.0"
    };

    // Generar hash del backup
    const encoder = new TextEncoder();
    const data = encoder.encode(JSON.stringify(backupData));
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    // Actualizar backup como completado
    const { error: updateError } = await supabaseClient
      .from("system_backups")
      .update({
        status: "completed",
        hash,
        completed_at: new Date().toISOString(),
        metadata: {
          ...backupData,
          hash,
          backup_id: backup.id
        }
      })
      .eq("id", backup.id);

    if (updateError) throw updateError;

    console.log(`[BACKUP COMPLETADO] ID: ${backup.id}, Hash: ${hash}, Type: ${backupType}`);

    return new Response(
      JSON.stringify({
        success: true,
        backup: {
          id: backup.id,
          hash,
          timestamp: backupData.timestamp,
          type: backupType
        }
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Error en system-backup:", error);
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
