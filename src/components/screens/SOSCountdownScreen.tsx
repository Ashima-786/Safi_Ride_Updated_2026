import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AlertCircle, X, Shield } from "lucide-react";

interface SOSCountdownScreenProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export const SOSCountdownScreen = ({ onCancel, onConfirm }: SOSCountdownScreenProps) => {
  const [countdown, setCountdown] = useState(15);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onConfirm();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onConfirm]);

  const progress = ((15 - countdown) / 15) * 100;

  return (
    <motion.div 
      className="flex flex-col min-h-full relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Red gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-destructive/20 via-background to-background" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-full px-6">
        {/* Countdown circle */}
        <motion.div
          className="relative w-48 h-48 mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          {/* Background circle */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="8"
            />
            <motion.circle
              cx="96"
              cy="96"
              r="88"
              fill="none"
              stroke="hsl(var(--destructive))"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={553}
              strokeDashoffset={553 - (553 * progress) / 100}
              transition={{ duration: 0.5 }}
            />
          </svg>
          
          {/* Countdown number */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              key={countdown}
              className="font-display text-6xl font-bold text-destructive"
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {countdown}
            </motion.span>
            <span className="text-sm text-muted-foreground">seconds</span>
          </div>
        </motion.div>

        {/* Question */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <AlertCircle className="text-destructive" size={24} />
            <h1 className="font-display text-2xl font-bold text-foreground">
              Are You OK?
            </h1>
          </div>
          <p className="text-muted-foreground max-w-xs">
            If you don't respond, emergency services and your guardians will be alerted automatically.
          </p>
        </motion.div>

        {/* Cancel button */}
        <motion.button
          className="w-full max-w-xs btn-primary py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onCancel}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <X size={20} />
          <span>I'm OK - Cancel SOS</span>
        </motion.button>

        {/* Info text */}
        <motion.p
          className="text-xs text-muted-foreground text-center mt-6 max-w-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Press the button above to cancel. No response will trigger silent emergency alert.
        </motion.p>
      </div>
    </motion.div>
  );
};
