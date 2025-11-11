import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const useBookPI = () => {
  const [isLoading, setIsLoading] = useState(false);

  const registerPI = async (content: string, assetId?: string, metadata?: any) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("book-pi-registry", {
        body: {
          action: "register",
          content,
          assetId,
          metadata
        }
      });

      if (error) throw error;

      toast.success("Propiedad Intelectual registrada en Book PI", {
        description: `Hash: ${data.piRecord.hash.substring(0, 16)}...`
      });

      return data.piRecord;
    } catch (error) {
      console.error("Error registrando PI:", error);
      toast.error("Error al registrar PI");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const queryPI = async (hash?: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("book-pi-registry", {
        body: {
          action: "query",
          hash
        }
      });

      if (error) throw error;

      return data.records;
    } catch (error) {
      console.error("Error consultando PI:", error);
      toast.error("Error al consultar Book PI");
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  const getMyPIRecords = async () => {
    try {
      const { data, error } = await supabase
        .from('book_pi_registry')
        .select('*')
        .order('timestamp', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error obteniendo registros PI:", error);
      return [];
    }
  };

  return {
    isLoading,
    registerPI,
    queryPI,
    getMyPIRecords
  };
};
