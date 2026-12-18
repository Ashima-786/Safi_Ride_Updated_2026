import { motion } from "framer-motion";
import { Shield, Smartphone, ChevronRight } from "lucide-react";

interface WearOSWelcomeScreenProps {
  onPair: () => void;
}

export const WearOSWelcomeScreen = ({ onPair }: WearOSWelcomeScreenProps) => {
  return (
    <motion.div
      className="flex flex-col h-full p-3 bg-background items-center justify-center text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Logo */}
      <motion.div
        className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mb-3"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <Shield className="text-accent" size={24} />
      </motion.div>

      {/* Welcome text */}
      <motion.h1
        className="text-sm font-bold text-foreground mb-1"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Safe Ride AI
      </motion.h1>
      
      <motion.p
        className="text-[8px] text-muted-foreground mb-4 px-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Pair with your phone to enable emergency features
      </motion.p>

      {/* Phone pairing illustration */}
      <motion.div
        className="flex items-center gap-2 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <motion.div
          className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center"
          animate={{ x: [0, 3, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Smartphone size={14} className="text-muted-foreground" />
        </motion.div>
        
        <motion.div
          className="flex gap-0.5"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1 h-1 rounded-full bg-accent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            />
          ))}
        </motion.div>
        
        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
          <Shield size={14} className="text-accent" />
        </div>
      </motion.div>

      {/* Pair button */}
      <motion.button
        className="w-full py-2 rounded-xl bg-accent text-background text-[10px] font-semibold flex items-center justify-center gap-1"
        whileTap={{ scale: 0.95 }}
        onClick={onPair}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span>Pair Now</span>
        <ChevronRight size={12} />
      </motion.button>

      {/* Skip info */}
      <motion.p
        className="text-[6px] text-muted-foreground mt-2 px-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Emergency features require mobile pairing
      </motion.p>
    </motion.div>
  );
};
