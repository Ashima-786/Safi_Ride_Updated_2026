import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Watch,
  Bell,
  Shield,
  MapPin,
  Phone,
  ChevronRight,
  ArrowLeft,
  Plus,
  Check,
  Wifi,
  WifiOff,
  Mic,
  Smartphone,
  Pencil,
  Trash2,
  Clock,
} from "lucide-react";
import { WatchIcon } from "@/components/icons/WatchIcon";
import { useEmergency } from "@/context/EmergencyContext";
import { Guardian } from "@/types/emergency";
import { AddGuardianModal } from "@/components/ui/AddGuardianModal";
import { EditGuardianModal } from "@/components/ui/EditGuardianModal";
import {
  loadSafetySettings,
  saveSafetySettings,
  loadOfflineMode,
  updateOfflineMode,
  getGuardians,
  addGuardian as apiAddGuardian,
  updateGuardian as apiUpdateGuardian,
  deleteGuardian as apiDeleteGuardian,
  persistGuardians,
  SafetySettings,
} from "@/lib/settingsApi";

interface SettingsScreenProps {
  onBack: () => void;
}

type ToggleKey = keyof SafetySettings;

const SAFETY_ITEMS: { key: ToggleKey; label: string; icon: typeof Bell }[] = [
  { key: "pushNotifications", label: "Push Notifications", icon: Bell },
  { key: "locationSharing", label: "Location Sharing", icon: MapPin },
  { key: "fakeCall", label: "Fake Call Feature", icon: Phone },
  { key: "voiceCommand", label: "Voice Command", icon: Mic },
  { key: "shakeGesture", label: "Shake Gesture", icon: Smartphone },
];

export const SettingsScreen = ({ onBack }: SettingsScreenProps) => {
  const { guardians, addGuardian, removeGuardian, updateGuardian } = useEmergency();

  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState<Guardian | null>(null);
  const [safety, setSafety] = useState<SafetySettings>(loadSafetySettings());
  const [offlineEnabled, setOfflineEnabled] = useState<boolean>(loadOfflineMode());

  useEffect(() => {
    async function loadGuardiansFromBackend() {
      try {
        const data = await getGuardians();

        data.forEach((g: any) => {
          const backendId = g._id || g.id;

          const alreadyExists = guardians.some(
  (guardian) => guardian.id === backendId
);

// ONLY ADD IF backendId is valid MongoDB id
if (!backendId || backendId.startsWith("guardian-")) return;

          if (!alreadyExists) {
            addGuardian({
  id: backendId,
  name: g.name,
  relationship: g.relationship,
  phone: g.phone,
  email: g.email || "",
  verified: g.verified || false,
  isActive: g.isActive ?? true,
} as any);
          }
        });
      } catch (error) {
        console.log("Failed to load guardians from backend", error);
      }
    }

    loadGuardiansFromBackend();
  }, []);

  useEffect(() => {
    persistGuardians();
  }, [guardians]);

  const handleAdd = async (g: Omit<Guardian, "id">) => {
    try {
      const created = await apiAddGuardian(g);

      addGuardian({
  id: created._id || created.id,
  name: created.name,
  relationship: created.relationship,
  phone: created.phone,
  email: created.email || "",
  verified: created.verified || false,
  isActive: created.isActive ?? true,
} as any);
    } catch (error) {
      console.log("Failed to add guardian", error);
      alert("Failed to add guardian. Check backend connection.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiDeleteGuardian(id);
      removeGuardian(id);
    } catch (error) {
      console.log("Failed to delete guardian", error);
      alert("Failed to delete guardian. Check backend connection.");
    }
  };

  const handleSaveEdit = async (id: string, updates: Partial<Guardian>) => {
    try {
      const updated = await apiUpdateGuardian(id, updates);

      updateGuardian(id, {
        name: updated.name,
        relationship: updated.relationship,
        phone: updated.phone,
        email: updated.email || "",
        verified: updated.verified || false,
        isActive: updated.isActive ?? true,
      });
    } catch (error) {
      console.log("Failed to update guardian", error);
      alert("Failed to update guardian. Check backend connection.");
    }
  };

  const toggleSafety = (key: ToggleKey) => {
    const next = { ...safety, [key]: !safety[key] };
    setSafety(next);
    saveSafetySettings(next);
  };

  const toggleOffline = () => {
    const next = !offlineEnabled;
    setOfflineEnabled(next);
    updateOfflineMode(next);
  };

  return (
    <motion.div
      className="flex flex-col min-h-full"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <div className="px-6 pt-4 pb-6">
        <div className="flex items-center gap-4 mb-6">
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="text-foreground" size={20} />
          </motion.button>
          <h1 className="font-display text-xl font-bold text-foreground">
            Settings
          </h1>
        </div>
      </div>

      <div className="flex-1 px-6 space-y-6 pb-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
            <Users size={16} />
            Emergency Contacts
          </h2>

          <div className="glass-card overflow-hidden">
            <AnimatePresence initial={false}>
              {guardians.map((guardian, index) => (
                <motion.div
                  key={guardian.id}
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className={`p-4 flex items-center gap-4 ${
                    index > 0 ? "border-t border-border" : ""
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="font-semibold text-primary text-sm">
                      {guardian.name?.[0]?.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {guardian.name}
                      <span className="text-xs text-muted-foreground font-normal ml-2">
                        · {guardian.relationship}
                      </span>
                    </p>

                    <p className="text-xs text-muted-foreground truncate">
                      {guardian.phone}
                    </p>

                    <div className="flex items-center gap-1 mt-1">
                      {guardian.verified ? (
                        <span className="flex items-center gap-1 text-success text-[10px]">
                          <Check size={10} /> Verified
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-warning text-[10px]">
                          <Clock size={10} /> Pending Verification
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setEditing(guardian)}
                      className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                      aria-label="Edit guardian"
                    >
                      <Pencil size={14} className="text-muted-foreground" />
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(guardian.id)}
                      className="w-8 h-8 rounded-full bg-destructive/15 flex items-center justify-center"
                      aria-label="Delete guardian"
                    >
                      <Trash2 size={14} className="text-destructive" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <button
              onClick={() => setShowAdd(true)}
              className="w-full p-4 flex items-center gap-3 text-accent hover:bg-muted/50 transition-colors border-t border-border"
            >
              <Plus size={18} />
              <span className="text-sm font-medium">Add Guardian</span>
            </button>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
            <Watch size={16} />
            Connected Devices
          </h2>

          <div className="glass-card p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                <WatchIcon connected size={24} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  Galaxy Watch 5
                </p>
                <p className="text-xs text-success">Connected • Battery 78%</p>
              </div>

              <ChevronRight className="text-muted-foreground" size={18} />
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
            <Shield size={16} />
            Safety Settings
          </h2>

          <div className="glass-card overflow-hidden">
            {SAFETY_ITEMS.map((setting, index) => {
              const enabled = safety[setting.key];

              return (
                <button
                  key={setting.key}
                  onClick={() => toggleSafety(setting.key)}
                  className={`w-full p-4 flex items-center gap-4 text-left ${
                    index > 0 ? "border-t border-border" : ""
                  }`}
                >
                  <setting.icon className="text-muted-foreground" size={18} />

                  <div className="flex-1">
                    <p className="text-sm text-foreground">{setting.label}</p>
                    <p
                      className={`text-[10px] ${
                        enabled ? "text-success" : "text-muted-foreground"
                      }`}
                    >
                      {enabled ? "Enabled" : "Disabled"}
                    </p>
                  </div>

                  <div
                    className={`w-11 h-6 rounded-full relative transition-colors ${
                      enabled ? "bg-success" : "bg-muted"
                    }`}
                  >
                    <motion.div
                      layout
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white ${
                        enabled ? "right-1" : "left-1"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
            <Wifi size={16} />
            Offline Mode
          </h2>

          <div className="glass-card p-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                <WifiOff className="text-accent" size={18} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-medium text-foreground mb-1">
                  SMS SOS Fallback
                </p>
                <p className="text-xs text-muted-foreground">
                  When offline, SOS alerts will be sent via SMS to your
                  emergency contacts with your last known location.
                </p>
                <p
                  className={`text-[10px] mt-2 ${
                    offlineEnabled ? "text-success" : "text-muted-foreground"
                  }`}
                >
                  {offlineEnabled ? "✓ Enabled" : "Disabled"}
                </p>
              </div>

              <button
                onClick={toggleOffline}
                className={`w-11 h-6 rounded-full relative transition-colors shrink-0 ${
                  offlineEnabled ? "bg-success" : "bg-muted"
                }`}
                aria-label="Toggle offline mode"
              >
                <motion.div
                  layout
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30,
                  }}
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white ${
                    offlineEnabled ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </motion.section>
      </div>

      <AddGuardianModal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={handleAdd}
      />

      <EditGuardianModal
        isOpen={!!editing}
        guardian={editing}
        onClose={() => setEditing(null)}
        onSave={handleSaveEdit}
      />
    </motion.div>
  );
};