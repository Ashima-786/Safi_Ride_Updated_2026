import { motion } from "framer-motion";
import { AlertTriangle, Users, Shield, Clock, CheckCircle } from "lucide-react";
import { useEmergency } from "@/context/EmergencyContext";
import { getEmergencyLabel, EMERGENCY_ROUTING } from "@/types/emergency";

export const EmergencyStatusBanner = () => {
  const { activeEmergency, isGuardianTimeout, respondingRoles, currentRole } = useEmergency();

  if (!activeEmergency) return null;

  const rolesForEmergency = EMERGENCY_ROUTING[activeEmergency.type];
  const isReceivingRole = rolesForEmergency.includes(currentRole) || currentRole === "rider";

  if (!isReceivingRole) return null;

  return (
    <motion.div
      className={`mx-4 mt-2 p-3 rounded-xl border ${
        activeEmergency.status === "resolved" 
          ? "bg-success/10 border-success/30"
          : activeEmergency.status === "acknowledged"
          ? "bg-warning/10 border-warning/30"
          : "bg-destructive/10 border-destructive/30"
      }`}
      initial={{ opacity: 0, y: -20, height: 0 }}
      animate={{ opacity: 1, y: 0, height: "auto" }}
      exit={{ opacity: 0, y: -20, height: 0 }}
    >
      {/* Emergency Type Header */}
      <div className="flex items-center gap-2 mb-2">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          <AlertTriangle 
            size={16} 
            className={
              activeEmergency.status === "resolved" ? "text-success" :
              activeEmergency.status === "acknowledged" ? "text-warning" : 
              "text-destructive"
            } 
          />
        </motion.div>
        <span className="text-xs font-semibold text-foreground">
          {getEmergencyLabel(activeEmergency.type)}
        </span>
        <span className={`ml-auto text-[10px] px-2 py-0.5 rounded-full font-medium ${
          activeEmergency.status === "resolved" 
            ? "bg-success/20 text-success"
            : activeEmergency.status === "acknowledged"
            ? "bg-warning/20 text-warning"
            : "bg-destructive/20 text-destructive"
        }`}>
          {activeEmergency.status.toUpperCase()}
        </span>
      </div>

      {/* Status Details */}
      <div className="space-y-1.5">
        {/* Responding Roles */}
        <div className="flex items-center gap-2 text-[10px]">
          <Users size={12} className="text-muted-foreground" />
          <span className="text-muted-foreground">Responding:</span>
          <span className="text-foreground">
            {respondingRoles.length > 0 
              ? respondingRoles.map(r => r.charAt(0).toUpperCase() + r.slice(1)).join(", ")
              : "Waiting..."}
          </span>
        </div>

        {/* Resolution Authority */}
        <div className="flex items-center gap-2 text-[10px]">
          <Shield size={12} className="text-muted-foreground" />
          <span className="text-muted-foreground">Resolution:</span>
          <span className={`${isGuardianTimeout ? "text-warning" : "text-foreground"}`}>
            {isGuardianTimeout 
              ? "Escalated to Police/Ambulance" 
              : activeEmergency.resolvedBy
              ? `Resolved by ${activeEmergency.resolvedBy}`
              : "Waiting for Guardian"}
          </span>
        </div>

        {/* Timeout Warning */}
        {!isGuardianTimeout && activeEmergency.status !== "resolved" && (
          <div className="flex items-center gap-2 text-[10px]">
            <Clock size={12} className="text-muted-foreground" />
            <motion.span 
              className="text-muted-foreground"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              Guardian has 30s to respond...
            </motion.span>
          </div>
        )}

        {activeEmergency.status === "resolved" && (
          <div className="flex items-center gap-2 text-[10px]">
            <CheckCircle size={12} className="text-success" />
            <span className="text-success font-medium">
              Emergency resolved by {activeEmergency.resolvedBy}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
