import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Coins, ArrowUpRight, ArrowDownRight, Users, TrendingUp } from "lucide-react";

export default function Economy() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBalance();
    loadTransactions();
  }, []);

  const loadBalance = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("profiles")
      .select("wallet_balance")
      .eq("id", user.id)
      .single();

    if (data) {
      setBalance(data.wallet_balance || 0);
    }
  };

  const loadTransactions = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("transactions")
      .select("*")
      .or(`user_id.eq.${user.id},recipient_id.eq.${user.id}`)
      .order("created_at", { ascending: false })
      .limit(10);

    if (data) {
      setTransactions(data);
    }
  };

  const sendCredits = async () => {
    if (!recipient || !amount) {
      toast.error("Por favor completa todos los campos");
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const numAmount = parseFloat(amount);
    if (numAmount > balance) {
      toast.error("Saldo insuficiente");
      return;
    }

    setLoading(true);

    try {
      // Find recipient
      const { data: recipientData } = await supabase
        .from("profiles")
        .select("id")
        .eq("username", recipient)
        .single();

      if (!recipientData) {
        toast.error("Usuario no encontrado");
        return;
      }

      // Create transaction
      const { error } = await supabase
        .from("transactions")
        .insert({
          user_id: user.id,
          recipient_id: recipientData.id,
          amount: numAmount,
          transaction_type: "transfer",
          description: `Transferencia a @${recipient}`,
        });

      if (error) throw error;

      // Update sender balance
      await supabase
        .from("profiles")
        .update({ wallet_balance: balance - numAmount })
        .eq("id", user.id);

      // Update recipient balance
      const { data: recipientProfile } = await supabase
        .from("profiles")
        .select("wallet_balance")
        .eq("id", recipientData.id)
        .single();

      if (recipientProfile) {
        await supabase
          .from("profiles")
          .update({ wallet_balance: (recipientProfile.wallet_balance || 0) + numAmount })
          .eq("id", recipientData.id);
      }

      toast.success("¡Créditos enviados exitosamente!");
      setRecipient("");
      setAmount("");
      loadBalance();
      loadTransactions();
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error al enviar créditos");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Coins className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold text-gradient-epic">TAMV Credits</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6 glass-epic border-primary/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-lg">
              <Coins className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Balance Total</p>
              <p className="text-3xl font-bold text-primary">{balance.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">TAMV Credits</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 glass-epic border-primary/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">PI Score</p>
              <p className="text-3xl font-bold text-green-500">+{Math.round(balance * 0.1)}</p>
              <p className="text-xs text-muted-foreground">Puntos de Impacto</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 glass-epic border-primary/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/20 rounded-lg">
              <Users className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Transacciones</p>
              <p className="text-3xl font-bold text-blue-500">{transactions.length}</p>
              <p className="text-xs text-muted-foreground">Este mes</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 glass-epic border-primary/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <ArrowUpRight className="h-6 w-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Valor en USD</p>
              <p className="text-3xl font-bold text-purple-500">${(balance * 0.1).toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">Estimado</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 glass-epic">
          <h2 className="text-2xl font-bold mb-4 text-gradient-epic">Enviar Créditos</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Usuario destinatario</label>
              <Input
                placeholder="@username"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="glass-effect"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Cantidad (TAMV)</label>
              <Input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="glass-effect"
              />
            </div>
            <Button
              onClick={sendCredits}
              disabled={loading}
              className="w-full bg-gradient-epic hover:opacity-90"
            >
              {loading ? "Enviando..." : "Enviar Créditos"}
            </Button>
          </div>
        </Card>

        <Card className="p-6 glass-epic">
          <h2 className="text-2xl font-bold mb-4 text-gradient-epic">Transacciones Recientes</h2>
          <div className="space-y-3">
            {transactions.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No hay transacciones aún
              </p>
            ) : (
              transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3 bg-background/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    {tx.transaction_type === "transfer" ? (
                      <ArrowUpRight className="h-5 w-5 text-red-500" />
                    ) : (
                      <ArrowDownRight className="h-5 w-5 text-green-500" />
                    )}
                    <div>
                      <p className="font-medium">{tx.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(tx.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-lg">
                    {tx.transaction_type === "transfer" ? "-" : "+"}
                    {tx.amount.toFixed(2)}
                  </p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
