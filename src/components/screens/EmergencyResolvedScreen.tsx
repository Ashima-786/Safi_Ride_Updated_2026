import { motion } from "framer-motion";
import { Shield, CheckCircle, MapPin, Home } from "lucide-react";
import { ShieldIcon } from "@/components/icons/ShieldIcon";

interface EmergencyResolvedScreenProps {
  onHome: () => void;
}

export const EmergencyResolvedScreen = ({ onHome }: EmergencyResolvedScreenProps) => {
  return (
    <motion.div 
      className="flex flex-col min-h-full relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Success gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-success/20 via-background to-background" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-full px-6">
        {/* Success icon */}
        <motion.div
          className="w-32 h-32 rounded-full bg-success/20 flex items-center justify-center mb-8 relative"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <CheckCircle className="text-success" size={60} />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-success/30"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
          />
        </motion.div>

        {/* Main message */}
        <motion.h1
          className="font-display text-3xl font-bold text-foreground text-center mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          You're Safe
        </motion.h1>
        <motion.p
          className="text-muted-foreground text-center mb-8 max-w-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Emergency resolved. Your guardians and emergency services have been notified.
        </motion.p>

        {/* Status summary */}
        <motion.div
          className="w-full max-w-sm glass-card p-5 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                <Shield className="text-success" size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Ride Completed Safely</p>
                <p className="text-xs text-muted-foreground">Cyber Hub, Gurugram</p>
              </div>
            </div>
            <div className="h-px bg-border" />
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-display font-bold text-foreground">94%</p>
                <p className="text-xs text-muted-foreground">Safety Score</p>
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">32 min</p>
                <p className="text-xs text-muted-foreground">Duration</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feedback */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-muted-foreground mb-3">How was your experience?</p>
          <div className="flex gap-2 justify-center">
            {["😊", "😐", "😟"].map((emoji, i) => (
              <motion.button
                key={emoji}
                className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-2xl hover:bg-muted/80 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {emoji}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Home button */}
        <motion.button
          className="btn-primary w-full max-w-xs py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onHome}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Home size={20} />
          <span>Return Home</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
