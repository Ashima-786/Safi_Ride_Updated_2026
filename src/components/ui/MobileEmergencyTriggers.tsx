import { motion } from "framer-motion";
import { AlertTriangle, ShieldAlert, Heart } from "lucide-react";
import { EmergencyType } from "@/types/emergency";

interface MobileEmergencyTriggersProps {
  onTrigger: (type: EmergencyType) => void;
}

export const MobileEmergencyTriggers = ({ onTrigger }: MobileEmergencyTriggersProps) => {
  const emergencyButtons = [
    { 
      type: "crash" as EmergencyType, 
      label: "Crash", 
      icon: AlertTriangle, 
      bgColor: "bg-destructive/20",
      iconColor: "text-destructive",
      borderColor: "border-destructive/30"
    },
    { 
      type: "harassment" as EmergencyType, 
      label: "Harassment", 
      icon: ShieldAlert, 
      bgColor: "bg-warning/20",
      iconColor: "text-warning",
      borderColor: "border-warning/30"
    },
    { 
      type: "health" as EmergencyType, 
      label: "Health", 
      icon: Heart, 
      bgColor: "bg-accent/20",
      iconColor: "text-accent",
      borderColor: "border-accent/30"
    },
  ];

  return (
    <motion.div 
      className="px-6 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-warning animate-pulse" />
        <h2 className="text-sm font-semibold text-muted-foreground">Mobile Emergency Triggers</h2>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {emergencyButtons.map(({ type, label, icon: Icon, bgColor, iconColor, borderColor }, index) => (
          <motion.button
            key={type}
            className={`flex flex-col items-center gap-2 p-4 rounded-2xl ${bgColor} border ${borderColor} transition-all`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            whileHover={{ scale: 1.05, borderWidth: 2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onTrigger(type)}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2, delay: index * 0.3 }}
            >
              <Icon className={iconColor} size={24} />
            </motion.div>
            <span className="text-xs font-medium text-foreground">{label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};
