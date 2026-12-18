import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, User, Shield, Siren, Heart } from "lucide-react";
import { UserRole } from "@/types/emergency";
import { useEmergency } from "@/context/EmergencyContext";

const roleConfig: Record<UserRole, { icon: React.ElementType; label: string; color: string }> = {
  rider: { icon: User, label: "Rider", color: "primary" },
  guardian: { icon: Shield, label: "Guardian", color: "accent" },
  police: { icon: Siren, label: "Police", color: "warning" },
  ambulance: { icon: Heart, label: "Ambulance", color: "destructive" },
};

export const RoleSwitcher = () => {
  const { currentRole, setCurrentRole } = useEmergency();
  const [isOpen, setIsOpen] = useState(false);

  const currentConfig = roleConfig[currentRole];
  const Icon = currentConfig.icon;

  return (
    <div className="relative z-50">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-full text-xs font-medium"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className={`w-5 h-5 rounded-full bg-${currentConfig.color}/20 flex items-center justify-center`}>
          <Icon className={`text-${currentConfig.color}`} size={12} />
        </div>
        <span className="text-foreground">{currentConfig.label}</span>
        <ChevronDown 
          size={14} 
          className={`text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} 
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown */}
            <motion.div
              className="absolute right-0 mt-2 w-40 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50"
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
            >
              <div className="p-1">
                <p className="px-3 py-1.5 text-[10px] text-muted-foreground uppercase font-semibold">
                  Switch View Role
                </p>
                {(Object.keys(roleConfig) as UserRole[]).map((role) => {
                  const config = roleConfig[role];
                  const RoleIcon = config.icon;
                  const isActive = role === currentRole;
                  
                  return (
                    <motion.button
                      key={role}
                      onClick={() => {
                        setCurrentRole(role);
                        setIsOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-colors ${
                        isActive 
                          ? `bg-${config.color}/20 text-${config.color}` 
                          : 'hover:bg-muted text-foreground'
                      }`}
                      whileTap={{ scale: 0.98 }}
                    >
                      <RoleIcon size={14} />
                      <span className="text-xs font-medium">{config.label}</span>
                      {isActive && (
                        <motion.div 
                          className={`ml-auto w-1.5 h-1.5 rounded-full bg-${config.color}`}
                          layoutId="activeRole"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
