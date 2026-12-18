import { motion } from "framer-motion";
import { Shield, Users, Phone, MapPin, MessageCircle, AlertTriangle, CheckCircle, ArrowLeft, Clock } from "lucide-react";
import { WatchIcon } from "@/components/icons/WatchIcon";
import { useEmergency } from "@/context/EmergencyContext";
import { getEmergencyLabel, EMERGENCY_ROUTING, GUARDIAN_TIMEOUT_MS } from "@/types/emergency";

interface SOSActiveScreenProps {
  onResolved: () => void;
  onBack?: () => void;
}

export const SOSActiveScreen = ({ onResolved, onBack }: SOSActiveScreenProps) => {
  const { activeEmergency, respondingRoles, isGuardianTimeout, timeUntilEscalation } = useEmergency();

  // Watch for resolution
  if (!activeEmergency) {
    onResolved();
    return null;
  }

  const emergencyType = activeEmergency?.type || "crash";
  const rolesNotified = EMERGENCY_ROUTING[emergencyType];
  const secondsRemaining = Math.ceil(timeUntilEscalation / 1000);

  const notifications = [
    { 
      icon: Users, 
      text: rolesNotified.includes("guardian") ? "Guardian notified" : "Guardian not needed", 
      status: respondingRoles.includes("guardian") ? "active" : rolesNotified.includes("guardian") ? "connecting" : "inactive"
    },
    { 
      icon: Phone, 
      text: rolesNotified.includes("police") ? "Police alerted" : "Police not needed", 
      status: respondingRoles.includes("police") ? "active" : rolesNotified.includes("police") ? "connecting" : "inactive"
    },
    { 
      icon: Shield, 
      text: rolesNotified.includes("ambulance") ? "Ambulance dispatched" : "Ambulance not needed", 
      status: respondingRoles.includes("ambulance") ? "active" : rolesNotified.includes("ambulance") ? "connecting" : "inactive"
    },
    { icon: MapPin, text: "Live location sharing active", status: "active" },
    { icon: MessageCircle, text: "Silent alert mode enabled", status: "active" },
  ];

  return (
    <motion.div 
      className="flex flex-col min-h-full relative overflow-hidden bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Subtle, non-alarming background */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />

      {/* Back button */}
      {onBack && (
        <motion.div
          className="absolute top-4 left-4 z-20"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-muted/80 backdrop-blur-sm flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="text-foreground" size={20} />
          </motion.button>
        </motion.div>
      )}

      {/* Content - designed to be discreet */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-full px-6">
        {/* Emergency type badge */}
        <motion.div
          className="mb-4 px-4 py-1.5 rounded-full bg-destructive/20 border border-destructive/30"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-xs font-semibold text-destructive">
            {getEmergencyLabel(emergencyType)}
          </span>
        </motion.div>

        {/* Shield icon with subtle pulse */}
        <motion.div
          className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-8 relative"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Shield className="text-accent" size={40} />
          <motion.div
            className="absolute inset-0 rounded-full border border-accent/30"
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
          />
        </motion.div>

        {/* Main message - calm and reassuring */}
        <motion.h1
          className="font-display text-2xl font-bold text-foreground text-center mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Help is on the way
        </motion.h1>
        <motion.p
          className="text-muted-foreground text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Stay calm. Your safety is our priority.
        </motion.p>

        {/* Status updates - minimal and discreet */}
        <motion.div
          className="w-full max-w-sm space-y-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {notifications.filter(n => n.status !== "inactive").map((item, index) => (
            <motion.div
              key={item.text}
              className="glass-card p-4 flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <item.icon className="text-accent" size={18} />
              </div>
              <span className="text-sm text-foreground flex-1">{item.text}</span>
              {item.status === "active" && (
                <motion.div
                  className="w-2 h-2 rounded-full bg-success"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
              )}
              {item.status === "connecting" && (
                <motion.span
                  className="text-xs text-warning"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  ...
                </motion.span>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Resolution status with countdown */}
        <motion.div
          className="w-full max-w-sm glass-card p-4 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <div className="flex items-center gap-3">
            {isGuardianTimeout ? (
              <AlertTriangle size={18} className="text-warning" />
            ) : (
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              >
                <Clock size={18} className="text-muted-foreground" />
              </motion.div>
            )}
            <div className="flex-1">
              <p className="text-xs text-foreground font-medium">
                {isGuardianTimeout 
                  ? "Escalated to emergency services" 
                  : `Waiting for Guardian response...`}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {isGuardianTimeout 
                  ? "Police/Ambulance can now resolve" 
                  : `Escalates in ${secondsRemaining}s if no response`}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Watch status */}
        <motion.div
          className="flex items-center gap-2 text-muted-foreground mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <WatchIcon connected size={16} />
          <span className="text-xs">Wear OS vibrating silently</span>
        </motion.div>
      </div>
    </motion.div>
  );
};
