import { motion } from "framer-motion";
import { AlertTriangle, Car, Hand, Heart, X, Check } from "lucide-react";
import { EmergencyType, getEmergencyLabel } from "@/types/emergency";

interface WearOSAlertScreenProps {
  emergencyType: EmergencyType;
  onConfirm: () => void;
  onCancel: () => void;
}

const alertConfig: Record<EmergencyType, { icon: React.ElementType; color: string; bgColor: string }> = {
  crash: { icon: Car, color: "text-destructive", bgColor: "bg-destructive/20" },
  harassment: { icon: Hand, color: "text-warning", bgColor: "bg-warning/20" },
  health: { icon: Heart, color: "text-accent", bgColor: "bg-accent/20" },
};

export const WearOSAlertScreen = ({ emergencyType, onConfirm, onCancel }: WearOSAlertScreenProps) => {
  const config = alertConfig[emergencyType];
  const Icon = config.icon;

  return (
    <div className="flex flex-col h-full p-3 bg-background relative overflow-hidden">
      {/* Pulse background */}
      <motion.div
        className={`absolute inset-0 ${config.bgColor}`}
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ repeat: Infinity, duration: 1 }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        {/* Alert Icon */}
        <motion.div
          className={`w-14 h-14 rounded-full ${config.bgColor} flex items-center justify-center mb-3`}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
        >
          <Icon className={config.color} size={24} />
        </motion.div>

        <span className="text-sm font-bold text-foreground mb-1">
          {getEmergencyLabel(emergencyType)}
        </span>
        <span className="text-[10px] text-muted-foreground mb-4 text-center">
          Tap ✓ to send alert
        </span>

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
            className={`w-10 h-10 rounded-full ${config.bgColor} flex items-center justify-center`}
            whileTap={{ scale: 0.9 }}
            onClick={onConfirm}
          >
            <Check className={config.color} size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};
