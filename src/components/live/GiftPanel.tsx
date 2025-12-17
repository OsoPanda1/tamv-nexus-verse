import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Coins, TrendingUp, Crown, Sparkles, Gift as GiftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GIFTS, Gift } from "@/components/VirtualGift";

interface GiftPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSendGift: (gift: Gift) => void;
  userBalance?: number;
}

export const GiftPanel = ({ isOpen, onClose, onSendGift, userBalance = 1000 }: GiftPanelProps) => {
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [quantity, setQuantity] = useState(1);

  const handleSend = () => {
    if (selectedGift) {
      for (let i = 0; i < quantity; i++) {
        setTimeout(() => onSendGift(selectedGift), i * 200);
      }
      setSelectedGift(null);
      setQuantity(1);
      onClose();
    }
  };

  const totalCost = selectedGift ? selectedGift.cost * quantity : 0;
  const canAfford = totalCost <= userBalance;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 max-h-[80vh] overflow-hidden"
          >
            <div className="glass-epic rounded-t-3xl border-t border-primary/30 overflow-hidden">
              {/* Handle */}
              <div className="flex justify-center py-3">
                <div className="w-12 h-1.5 rounded-full bg-foreground/20" />
              </div>

              {/* Header */}
              <div className="px-6 pb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <GiftIcon className="h-6 w-6 text-primary" />
                    Regalos Virtuales
                  </h2>
                  <p className="text-sm text-muted-foreground">Apoya al creador con regalos épicos</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 glass-tamv px-4 py-2 rounded-full">
                    <Coins className="h-5 w-5 text-yellow-400" />
                    <span className="font-bold text-yellow-400">{userBalance.toLocaleString()}</span>
                    <span className="text-sm text-muted-foreground">TAU</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={onClose}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Gifts Grid */}
              <div className="px-6 pb-4 max-h-[40vh] overflow-y-auto">
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                  {GIFTS.map((gift) => (
                    <motion.button
                      key={gift.id}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedGift(gift)}
                      className={`relative p-4 rounded-2xl border-2 transition-all ${
                        selectedGift?.id === gift.id 
                          ? 'border-primary bg-primary/20' 
                          : 'border-border/30 hover:border-primary/50'
                      }`}
                      style={{ 
                        background: selectedGift?.id === gift.id 
                          ? `linear-gradient(135deg, ${gift.color}30, transparent)`
                          : `linear-gradient(135deg, ${gift.color}10, transparent)`,
                      }}
                    >
                      {/* Popular Badge */}
                      {gift.cost >= 100 && (
                        <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-xs">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          HOT
                        </Badge>
                      )}
                      
                      {/* Premium Badge */}
                      {gift.cost >= 200 && (
                        <Crown className="absolute top-2 left-2 h-4 w-4 text-yellow-400" />
                      )}

                      <motion.span 
                        className="text-5xl block mb-2"
                        animate={{ 
                          y: [0, -5, 0],
                          rotate: selectedGift?.id === gift.id ? [0, 5, -5, 0] : 0
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity
                        }}
                      >
                        {gift.icon}
                      </motion.span>
                      
                      <p className="text-sm font-medium truncate">{gift.name}</p>
                      <p className="text-primary font-bold flex items-center justify-center gap-1">
                        <Coins className="h-3 w-3" />
                        {gift.cost}
                      </p>

                      {/* Glow effect when selected */}
                      {selectedGift?.id === gift.id && (
                        <motion.div
                          className="absolute inset-0 rounded-2xl pointer-events-none"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          style={{ 
                            boxShadow: `0 0 30px ${gift.color}60, inset 0 0 20px ${gift.color}20`
                          }}
                        />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Quantity & Send */}
              <AnimatePresence>
                {selectedGift && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 border-t border-border/50 bg-background/50">
                      <div className="flex items-center justify-between gap-4">
                        {/* Selected Gift Preview */}
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{selectedGift.icon}</span>
                          <div>
                            <p className="font-bold">{selectedGift.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Animación: {selectedGift.animation}
                            </p>
                          </div>
                        </div>

                        {/* Quantity Selector */}
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          >
                            -
                          </Button>
                          <span className="w-12 text-center font-bold text-xl">{quantity}</span>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => setQuantity(Math.min(10, quantity + 1))}
                          >
                            +
                          </Button>
                        </div>

                        {/* Total & Send */}
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Total</p>
                            <p className={`text-xl font-bold ${canAfford ? 'text-primary' : 'text-destructive'}`}>
                              {totalCost} TAU
                            </p>
                          </div>
                          <Button
                            onClick={handleSend}
                            disabled={!canAfford}
                            size="lg"
                            className="bg-gradient-to-r from-primary to-accent px-8 gap-2"
                          >
                            <Sparkles className="h-5 w-5" />
                            Enviar
                          </Button>
                        </div>
                      </div>

                      {!canAfford && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-destructive text-sm mt-2 text-center"
                        >
                          Saldo insuficiente. Necesitas {totalCost - userBalance} TAU más.
                        </motion.p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default GiftPanel;
