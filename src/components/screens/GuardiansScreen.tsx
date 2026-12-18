import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ChevronLeft, 
  UserPlus, 
  Phone, 
  Mail, 
  User, 
  Shield,
  MoreVertical,
  Trash2,
  ToggleLeft,
  ToggleRight
} from "lucide-react";
import { useEmergency } from "@/context/EmergencyContext";
import { AddGuardianModal } from "@/components/ui/AddGuardianModal";
import { Guardian } from "@/types/emergency";

interface GuardiansScreenProps {
  onBack: () => void;
}

export const GuardiansScreen = ({ onBack }: GuardiansScreenProps) => {
  const { guardians, addGuardian, removeGuardian, toggleGuardianActive } = useEmergency();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedGuardian, setSelectedGuardian] = useState<string | null>(null);

  const handleAddGuardian = (guardian: Omit<Guardian, "id">) => {
    addGuardian(guardian);
  };

  return (
    <motion.div 
      className="flex flex-col min-h-full bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Status bar area */}
      <div className="h-12 bg-background" />

      {/* Header */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-4 mb-4">
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="text-foreground" size={20} />
          </motion.button>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">My Guardians</h1>
            <p className="text-xs text-muted-foreground">
              {guardians.filter(g => g.isActive).length} active guardian{guardians.filter(g => g.isActive).length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Info Card */}
      <div className="mx-6 mb-4">
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex items-start gap-3">
          <Shield className="text-primary flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Emergency Alerts</p>
            <p className="text-xs text-muted-foreground">
              Active guardians will receive real-time alerts during emergencies and can resolve incidents.
            </p>
          </div>
        </div>
      </div>

      {/* Guardians List */}
      <div className="flex-1 px-6">
        <div className="space-y-3">
          {guardians
  .filter((g) => g.id && !g.id.startsWith("guardian-"))
  .map((guardian, index) => (
            <motion.div
              key={guardian.id}
              className={`glass-card p-4 ${!guardian.isActive ? 'opacity-60' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  guardian.isActive ? 'bg-primary/20' : 'bg-muted'
                }`}>
                  <User className={guardian.isActive ? 'text-primary' : 'text-muted-foreground'} size={22} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-foreground">{guardian.name}</p>
                    <div className="flex items-center gap-2">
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
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">{guardian.relationship}</p>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Phone size={12} />
                      <span>{guardian.phone}</span>
                    </div>
                    {guardian.email && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Mail size={12} />
                        <span>{guardian.email}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2 mt-4 pt-3 border-t border-border">
                <motion.button
                  className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 ${
                    guardian.isActive 
                      ? 'bg-warning/10 text-warning' 
                      : 'bg-success/10 text-success'
                  }`}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleGuardianActive(guardian.id)}
                >
                  {guardian.isActive ? (
                    <>
                      <ToggleRight size={14} />
                      <span className="text-xs font-medium">Deactivate</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft size={14} />
                      <span className="text-xs font-medium">Activate</span>
                    </>
                  )}
                </motion.button>
                <motion.button
                  className="flex-1 py-2 bg-destructive/10 text-destructive rounded-lg flex items-center justify-center gap-2"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => removeGuardian(guardian.id)}
                >
                  <Trash2 size={14} />
                  <span className="text-xs font-medium">Remove</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {guardians.length === 0 && (
          <motion.div
            className="flex flex-col items-center justify-center py-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <User className="text-muted-foreground" size={28} />
            </div>
            <h3 className="font-semibold text-foreground mb-1">No Guardians Added</h3>
            <p className="text-sm text-muted-foreground text-center mb-4">
              Add trusted contacts who will be notified during emergencies.
            </p>
          </motion.div>
        )}
      </div>

      {/* Add Guardian Button */}
      <div className="px-6 pb-8 mt-4">
        <motion.button
          className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddModal(true)}
        >
          <UserPlus size={20} />
          Add New Guardian
        </motion.button>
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
