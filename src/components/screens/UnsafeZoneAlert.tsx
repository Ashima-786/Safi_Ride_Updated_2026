import { motion } from "framer-motion";
import { AlertTriangle, X, Shield, Phone, ArrowLeft } from "lucide-react";
import { WatchIcon } from "@/components/icons/WatchIcon";

interface UnsafeZoneAlertProps {
  onDismiss: () => void;
  onSOS: () => void;
  onBack?: () => void;
}

export const UnsafeZoneAlert = ({ onDismiss, onSOS, onBack }: UnsafeZoneAlertProps) => {
  return (
    <motion.div 
      className="flex flex-col min-h-full relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Amber gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-warning/20 via-background to-background" />
      
      {/* Pulsing warning indicator */}
      <motion.div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-warning/10"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-full px-6 pt-8">
        {/* Back/Close button */}
        <div className="flex justify-between mb-4">
          {onBack && (
            <motion.button
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowLeft size={20} className="text-foreground" />
            </motion.button>
          )}
          <div className="flex-1" />
          <motion.button
            onClick={onDismiss}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={20} className="text-foreground" />
          </motion.button>
        </div>

        {/* Main alert content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <motion.div
            className="w-24 h-24 rounded-full bg-warning/20 flex items-center justify-center mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <motion.div
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 0.5 }}
            >
              <AlertTriangle className="text-warning" size={48} />
            </motion.div>
          </motion.div>

          <motion.h1
            className="font-display text-2xl font-bold text-foreground mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Entering High-Risk Area
          </motion.h1>

          <motion.p
            className="text-muted-foreground mb-8 max-w-xs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            This area has lower safety ratings. We're increasing monitoring and alerting your guardians.
          </motion.p>

          {/* Status indicators */}
          <motion.div
            className="glass-card p-4 w-full max-w-sm mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <WatchIcon connected size={16} />
                </div>
                <span className="text-sm text-foreground flex-1">Wear OS vibration sent</span>
                <div className="w-2 h-2 rounded-full bg-success" />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Shield className="text-primary" size={16} />
                </div>
                <span className="text-sm text-foreground flex-1">Enhanced monitoring active</span>
                <div className="w-2 h-2 rounded-full bg-success" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Action buttons */}
        <motion.div
          className="pb-8 space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            className="btn-warning w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onDismiss}
          >
            <span>I Acknowledge</span>
          </motion.button>
          <motion.button
            className="btn-danger w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSOS}
          >
            <Phone size={20} />
            <span>Emergency SOS</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};
