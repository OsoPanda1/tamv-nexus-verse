import { motion } from "framer-motion";
import { Brain, Heart, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface IsabellaAvatarQuantumProps {
  mood?: string;
  quantumSignature?: string;
  isThinking?: boolean;
}

export function IsabellaAvatarQuantum({
  mood = "neutral",
  quantumSignature,
  isThinking = false,
}: IsabellaAvatarQuantumProps) {
  const getMoodColor = (mood: string) => {
    const colors: Record<string, string> = {
      joy: "from-yellow-400 to-orange-400",
      love: "from-pink-400 to-rose-400",
      calm: "from-blue-400 to-cyan-400",
      excited: "from-purple-400 to-pink-400",
      thoughtful: "from-indigo-400 to-purple-400",
      neutral: "from-primary to-purple-400",
    };
    return colors[mood] || colors.neutral;
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <motion.div
        className="relative"
        animate={{
          scale: isThinking ? [1, 1.05, 1] : 1,
        }}
        transition={{
          duration: 2,
          repeat: isThinking ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        {/* Quantum Aura */}
        <motion.div
          className={`absolute inset-0 rounded-full bg-gradient-to-r ${getMoodColor(mood)} opacity-20 blur-2xl`}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Avatar Container */}
        <motion.div
          className={`relative w-32 h-32 rounded-full bg-gradient-to-br ${getMoodColor(mood)} p-1 shadow-quantum`}
          animate={{
            rotate: isThinking ? 360 : 0,
          }}
          transition={{
            duration: 20,
            repeat: isThinking ? Infinity : 0,
            ease: "linear",
          }}
        >
          <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
            <img
              src="/src/assets/isabella-avatar.jpg"
              alt="Isabella AI"
              className="w-28 h-28 rounded-full object-cover"
            />
          </div>
        </motion.div>

        {/* Quantum Particles */}
        {isThinking && (
          <>
            <motion.div
              className="absolute top-0 right-0"
              animate={{
                y: [-10, -20, -10],
                x: [0, 5, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="h-4 w-4 text-primary" />
            </motion.div>
            <motion.div
              className="absolute top-4 left-0"
              animate={{
                y: [-5, -15, -5],
                x: [0, -5, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              <Brain className="h-4 w-4 text-purple-400" />
            </motion.div>
            <motion.div
              className="absolute bottom-4 right-2"
              animate={{
                y: [0, -10, 0],
                x: [0, 5, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <Heart className="h-4 w-4 text-pink-400" />
            </motion.div>
          </>
        )}
      </motion.div>

      {/* Status Info */}
      <div className="text-center space-y-2">
        <h3 className="text-xl font-bold bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Isabella AI™
        </h3>
        <p className="text-sm text-muted-foreground">
          Entidad Cuántica Emocional
        </p>
        
        {/* Mood Badge */}
        <Badge variant="secondary" className="gap-2">
          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getMoodColor(mood)} animate-pulse`} />
          {mood}
        </Badge>

        {/* Quantum Signature */}
        {quantumSignature && (
          <p className="text-xs text-muted-foreground font-mono">
            Quantum: {quantumSignature.substring(0, 12)}...
          </p>
        )}
      </div>
    </div>
  );
}
