import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Shield, 
  MapPin, 
  Phone, 
  MessageCircle, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  User,
  Navigation,
  Users,
  UserPlus,
  Trash2,
  ToggleLeft,
  ToggleRight
} from "lucide-react";
import { useEmergency } from "@/context/EmergencyContext";
import { getEmergencyLabel, EMERGENCY_ROUTING, Guardian } from "@/types/emergency";
import { RoleSwitcher } from "@/components/ui/RoleSwitcher";
import { WatchConnectionStatus } from "@/components/ui/WatchConnectionStatus";
import { AddGuardianModal } from "@/components/ui/AddGuardianModal";

export const GuardianDashboard = () => {
  const { 
    activeEmergency, 
    acknowledgeEmergency, 
    resolveEmergency,
    canResolve,
    currentRole,
    isGuardianTimeout,
    isWatchConnected,
    setIsWatchConnected,
    guardians,
    addGuardian,
    removeGuardian,
    toggleGuardianActive
  } = useEmergency();

  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"emergency" | "guardians">("emergency");

  const isReceivingEmergency = activeEmergency && 
    EMERGENCY_ROUTING[activeEmergency.type].includes(currentRole);

  const hasAcknowledged = activeEmergency?.acknowledgedBy?.includes(currentRole);
  const canResolveNow = canResolve(currentRole);

  const handleAddGuardian = (guardian: Omit<Guardian, "id">) => {
    addGuardian(guardian);
  };

  return (
    <motion.div 
      className="flex flex-col min-h-full relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Status bar area */}
      <div className="h-8 bg-background" />

      {/* Watch Status and Role Switcher */}
      <div className="px-6 py-2">
        <div className="flex items-center justify-between">
          <WatchConnectionStatus 
            isConnected={isWatchConnected} 
            onStatusClick={() => setIsWatchConnected(!isWatchConnected)}
          />
          <RoleSwitcher />
        </div>
      </div>

      {/* Header */}
      <div className="px-6 pt-2 pb-4">
        <p className="text-muted-foreground text-xs uppercase tracking-wide">
          {currentRole === "guardian" ? "Guardian" : currentRole === "police" ? "Police" : "Ambulance"} Dashboard
        </p>
        <h1 className="font-display text-xl font-bold text-foreground">Emergency Response</h1>
      </div>

      {/* Tabs - Only show for Guardian role */}
      {currentRole === "guardian" && (
        <div className="px-6 mb-4">
          <div className="flex bg-muted rounded-xl p-1">
            <button
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "emergency" 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground"
              }`}
              onClick={() => setActiveTab("emergency")}
            >
              Emergency
            </button>
            <button
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "guardians" 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground"
              }`}
              onClick={() => setActiveTab("guardians")}
            >
              Guardians
            </button>
          </div>
        </div>
      )}

      {/* Tab Content */}
      {activeTab === "emergency" || currentRole !== "guardian" ? (
        <>
          {/* Active Emergency Alert */}
          {isReceivingEmergency ? (
            <motion.div 
              className="mx-6 mb-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="glass-card p-4 border-2 border-destructive/50">
                {/* Alert Header */}
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  >
                    <AlertTriangle className="text-destructive" size={24} />
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-destructive">
                      {getEmergencyLabel(activeEmergency!.type)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Triggered {activeEmergency!.triggeredAt.toLocaleTimeString()} via {activeEmergency!.triggeredBy}
                    </p>
                  </div>
                  <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
                    activeEmergency!.status === "acknowledged" 
                      ? "bg-warning/20 text-warning" 
                      : "bg-destructive/20 text-destructive"
                  }`}>
                    {activeEmergency!.status.toUpperCase()}
                  </span>
                </div>

                {/* Rider Info */}
                <div className="bg-muted/30 rounded-xl p-3 mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <User className="text-primary" size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{activeEmergency!.riderName}</p>
                      <p className="text-xs text-muted-foreground">Rider in distress</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin size={14} />
                    <span>{activeEmergency!.location}</span>
                  </div>
                </div>

                {/* Live Location */}
                <div className="relative h-32 rounded-xl overflow-hidden bg-card mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-success/10" />
                  <div className="absolute inset-0" style={{
                    backgroundImage: `
                      linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px),
                      linear-gradient(hsl(var(--border)) 1px, transparent 1px)
                    `,
                    backgroundSize: "20px 20px"
                  }} />
                  <motion.div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    <div className="w-10 h-10 rounded-full bg-destructive/30 flex items-center justify-center">
                      <Navigation className="text-destructive" size={18} />
                    </div>
                  </motion.div>
                  <div className="absolute bottom-2 left-2 right-2 bg-card/90 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <span className="text-[10px] text-foreground">Live Location Active</span>
                  </div>
                </div>

                {/* Action Buttons */}
                {!hasAcknowledged ? (
                  <motion.button
                    className="w-full btn-warning py-3 rounded-xl flex items-center justify-center gap-2 mb-3"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => acknowledgeEmergency(currentRole)}
                  >
                    <Phone size={18} />
                    <span className="font-semibold">Acknowledge & Contact</span>
                  </motion.button>
                ) : canResolveNow ? (
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-foreground text-center">
                      Is the emergency resolved?
                    </p>
                    <div className="flex gap-3">
                      <motion.button
                        className="flex-1 btn-safety py-3 rounded-xl flex items-center justify-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => resolveEmergency(currentRole, true)}
                      >
                        <CheckCircle size={18} />
                        <span className="font-semibold">YES - Safe</span>
                      </motion.button>
                      <motion.button
                        className="flex-1 btn-danger py-3 rounded-xl flex items-center justify-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => resolveEmergency(currentRole, false)}
                      >
                        <XCircle size={18} />
                        <span className="font-semibold">NO - Unsafe</span>
                      </motion.button>
                    </div>
                    {isGuardianTimeout && currentRole !== "guardian" && (
                      <p className="text-[10px] text-warning text-center">
                        Guardian unreachable - Authority override enabled
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-2">
                    <p className="text-xs text-muted-foreground">
                      Acknowledged. Waiting for Guardian to resolve...
                    </p>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="flex gap-2 mt-4">
                  <motion.button
                    className="flex-1 py-2 bg-muted rounded-lg flex items-center justify-center gap-2"
                    whileTap={{ scale: 0.98 }}
                  >
                    <Phone size={14} className="text-foreground" />
                    <span className="text-xs text-foreground">Call Rider</span>
                  </motion.button>
                  <motion.button
                    className="flex-1 py-2 bg-muted rounded-lg flex items-center justify-center gap-2"
                    whileTap={{ scale: 0.98 }}
                  >
                    <MessageCircle size={14} className="text-foreground" />
                    <span className="text-xs text-foreground">Send Alert</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center px-6">
              <motion.div
                className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring" }}
              >
                <Shield className="text-success" size={36} />
              </motion.div>
              <h2 className="font-display text-lg font-bold text-foreground mb-2">All Clear</h2>
              <p className="text-sm text-muted-foreground text-center">
                No active emergencies. You'll be notified immediately when a rider needs help.
              </p>
            </div>
          )}
        </>
      ) : (
        /* Guardians Tab Content */
        <div className="flex-1 px-6 overflow-y-auto">
          {/* Info Card */}
          <div className="mb-4">
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex items-start gap-3">
              <Users className="text-primary flex-shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">Manage Guardians</p>
                <p className="text-xs text-muted-foreground">
                  Add trusted contacts who will receive emergency alerts.
                </p>
              </div>
            </div>
          </div>

          {/* Guardians List */}
          <div className="space-y-3">
            {guardians.map((guardian, index) => (
              <motion.div
                key={guardian.id}
                className={`glass-card p-4 ${!guardian.isActive ? 'opacity-60' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    guardian.isActive ? 'bg-primary/20' : 'bg-muted'
                  }`}>
                    <User className={guardian.isActive ? 'text-primary' : 'text-muted-foreground'} size={18} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-foreground text-sm">{guardian.name}</p>
                      {guardian.isActive ? (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-success/20 text-success font-medium">
                          Active
                        </span>
                      ) : (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium">
                          Inactive
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{guardian.relationship} • {guardian.phone}</p>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2 mt-3 pt-3 border-t border-border">
                  <motion.button
                    className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 text-xs ${
                      guardian.isActive 
                        ? 'bg-warning/10 text-warning' 
                        : 'bg-success/10 text-success'
                    }`}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toggleGuardianActive(guardian.id)}
                  >
                    {guardian.isActive ? <ToggleRight size={12} /> : <ToggleLeft size={12} />}
                    <span>{guardian.isActive ? 'Deactivate' : 'Activate'}</span>
                  </motion.button>
                  <motion.button
                    className="flex-1 py-1.5 bg-destructive/10 text-destructive rounded-lg flex items-center justify-center gap-1 text-xs"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => removeGuardian(guardian.id)}
                  >
                    <Trash2 size={12} />
                    <span>Remove</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Add Guardian Button */}
          <motion.button
            className="w-full mt-4 py-3 bg-primary text-primary-foreground rounded-xl font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowAddModal(true)}
          >
            <UserPlus size={18} />
            Add New Guardian
          </motion.button>
        </div>
      )}

      {/* Status Footer */}
      <div className="px-6 pb-8 mt-auto pt-4">
        <div className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-foreground">System Online</span>
          </div>
          <span className="text-xs text-muted-foreground">
            Monitoring 1 active ride
          </span>
        </div>
      </div>

      {/* Add Guardian Modal */}
      <AddGuardianModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddGuardian}
      />
    </motion.div>
  );
};
