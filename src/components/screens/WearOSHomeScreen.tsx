import { motion } from "framer-motion";
import { Shield, Heart, Activity, Hand } from "lucide-react";

interface WearOSHomeScreenProps {
  onSOS: () => void;
}

export const WearOSHomeScreen = ({ onSOS }: WearOSHomeScreenProps) => {
  return (
    <div className="flex flex-col h-full p-4 bg-background">
      {/* Status header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-success" />
          <span className="text-[10px] text-success font-medium">ACTIVE</span>
        </div>
        <span className="text-[10px] text-muted-foreground">9:41</span>
      </div>

      {/* Main shield icon */}
      <motion.div
        className="flex-1 flex flex-col items-center justify-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <div className="relative mb-3">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
            <Shield className="text-accent" size={28} />
          </div>
          <motion.div
            className="absolute inset-0 rounded-full border border-accent/30"
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </div>
        <span className="text-xs font-medium text-foreground">Ride Protected</span>
      </motion.div>

      {/* Health stats */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="flex items-center gap-1">
          <Heart className="text-destructive" size={12} />
          <span className="text-[10px] text-foreground">72</span>
        </div>
        <div className="flex items-center gap-1">
          <Activity className="text-success" size={12} />
          <span className="text-[10px] text-foreground">OK</span>
        </div>
      </div>

      {/* SOS button */}
      <motion.button
        className="w-full py-2 rounded-xl bg-destructive/20 text-destructive text-xs font-semibold flex items-center justify-center gap-1"
        whileTap={{ scale: 0.95 }}
        onClick={onSOS}
      >
        <Hand size={12} />
        <span>Hold for SOS</span>
      </motion.button>

      {/* Gesture hint */}
      <p className="text-[8px] text-muted-foreground text-center mt-2">
        Tilt wrist 3x for quick SOS
      </p>
    </div>
  );
};
