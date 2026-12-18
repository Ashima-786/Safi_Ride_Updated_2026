import { motion } from "framer-motion";
import { Phone, X, Shield, Lock } from "lucide-react";

interface FakeCallScreenProps {
  onEnd: () => void;
}

export const FakeCallScreen = ({ onEnd }: FakeCallScreenProps) => {
  return (
    <motion.div 
      className="flex flex-col min-h-full bg-background relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Call background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-background to-background" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-full px-6">
        {/* Caller avatar */}
        <motion.div
          className="w-32 h-32 rounded-full bg-primary/30 flex items-center justify-center mb-6 relative"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <div className="w-24 h-24 rounded-full bg-primary/50 flex items-center justify-center">
            <Phone className="text-primary-foreground" size={40} />
          </div>
          {/* Ringing animation */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/50"
            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/30"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: 0.3 }}
          />
        </motion.div>

        {/* Caller info */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Emergency Support
          </h1>
          <p className="text-muted-foreground">Incoming Call...</p>
        </motion.div>

        {/* Hidden message for user only */}
        <motion.div
          className="glass-card p-4 mb-12 max-w-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-start gap-3">
            <Lock className="text-accent shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-xs text-accent font-medium mb-1">For your eyes only</p>
              <p className="text-xs text-muted-foreground">
                Emergency services have been notified. This call is designed to deter potential threats.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Call action buttons */}
        <motion.div
          className="flex items-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {/* Decline */}
          <motion.button
            className="w-16 h-16 rounded-full bg-destructive flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onEnd}
          >
            <X className="text-destructive-foreground" size={28} />
          </motion.button>

          {/* Accept */}
          <motion.button
            className="w-20 h-20 rounded-full bg-success flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            <Phone className="text-success-foreground" size={32} />
          </motion.button>
        </motion.div>

        {/* Slide to answer hint */}
        <motion.p
          className="text-sm text-muted-foreground mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Tap to answer
        </motion.p>
      </div>
    </motion.div>
  );
};
