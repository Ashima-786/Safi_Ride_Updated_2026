import { motion } from "framer-motion";
import { Phone, X, Hand } from "lucide-react";

interface WearOSEmergencyScreenProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export const WearOSEmergencyScreen = ({ onCancel, onConfirm }: WearOSEmergencyScreenProps) => {
  return (
    <div className="flex flex-col h-full p-3 bg-background relative overflow-hidden">
      {/* Red pulse background */}
      <motion.div
        className="absolute inset-0 bg-destructive/10"
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ repeat: Infinity, duration: 1 }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        {/* SOS Icon */}
        <motion.div
          className="w-14 h-14 rounded-full bg-destructive flex items-center justify-center mb-3"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
        >
          <Phone className="text-destructive-foreground" size={24} />
        </motion.div>

        <span className="text-sm font-bold text-foreground mb-1">SOS</span>
        <span className="text-[10px] text-muted-foreground mb-4">Tap to activate</span>

        {/* Action buttons */}
        <div className="flex gap-4">
          <motion.button
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
            onClick={onCancel}
          >
            <X className="text-foreground" size={18} />
          </motion.button>
          <motion.button
            className="w-10 h-10 rounded-full bg-destructive flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
            onClick={onConfirm}
          >
            <Phone className="text-destructive-foreground" size={18} />
          </motion.button>
        </div>

        {/* Gesture hint */}
        <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1 text-muted-foreground">
          <Hand size={10} />
          <span className="text-[8px]">Hold crown 3s</span>
        </div>
      </div>
    </div>
  );
};
