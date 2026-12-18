import { motion } from "framer-motion";
import { ShieldIcon } from "@/components/icons/ShieldIcon";
import { MapPin, Watch } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center min-h-full px-8 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Background glow effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-accent/10" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      {/* Floating icons background */}
      <motion.div
        className="absolute top-20 left-8 text-primary/20"
        animate={{ y: [-5, 5, -5], rotate: [-5, 5, -5] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <MapPin size={40} />
      </motion.div>
      <motion.div
        className="absolute top-32 right-12 text-accent/20"
        animate={{ y: [5, -5, 5], rotate: [5, -5, 5] }}
        transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
      >
        <Watch size={36} />
      </motion.div>

      {/* Main shield icon */}
      <motion.div
        className="relative z-10 mb-8"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.2 
        }}
      >
        <div className="relative">
          <ShieldIcon size={120} animated />
          {/* Pulse rings */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-accent/30"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
          />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/20"
            animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: 0.3 }}
          />
        </div>
      </motion.div>

      {/* App name */}
      <motion.h1
        className="font-display text-4xl font-bold gradient-text text-center mb-3 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        SAFE RIDE AI
      </motion.h1>

      {/* Tagline */}
      <motion.p
        className="text-muted-foreground text-center text-lg mb-12 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        Smart Safety for Secure Rides
      </motion.p>

      {/* Feature icons row */}
      <motion.div
        className="flex items-center gap-8 mb-12 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            <MapPin className="text-primary" size={20} />
          </div>
          <span className="text-xs text-muted-foreground">Safe Routes</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
            <Watch className="text-accent" size={20} />
          </div>
          <span className="text-xs text-muted-foreground">Wear OS</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center">
            <ShieldIcon size={20} />
          </div>
          <span className="text-xs text-muted-foreground">AI Safety</span>
        </div>
      </motion.div>

      {/* Continue button */}
      <motion.button
        className="btn-primary w-full max-w-xs py-4 rounded-2xl text-lg font-semibold relative z-10 overflow-hidden group"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        onClick={onComplete}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="relative z-10">Get Started</span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        />
      </motion.button>
    </motion.div>
  );
};
