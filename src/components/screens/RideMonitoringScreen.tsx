import { motion } from "framer-motion";
import { Shield, Users, AlertTriangle, Phone, ArrowLeft } from "lucide-react";
import { WatchIcon } from "@/components/icons/WatchIcon";
import MapView from "@/components/maps/MapView";
import { useEmergency } from "@/context/EmergencyContext";

interface RideMonitoringScreenProps {
  onAlert: () => void;
  onSOS: () => void;
  onBack?: () => void;
}

export const RideMonitoringScreen = ({
  onAlert,
  onSOS,
  onBack,
}: RideMonitoringScreenProps) => {
  const { selectedDestination, selectedRoute, guardians, isWatchConnected } =
    useEmergency();

  const activeGuardianCount = guardians.filter((g) => g.isActive).length;
  const safetyScore = selectedRoute?.safetyScore ?? 92;
  const etaText = selectedRoute?.time || "Live ETA";
  const destinationText = selectedDestination?.address || "Destination";

  return (
    <motion.div
      className="flex flex-col min-h-full relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* REAL GOOGLE MAP BACKGROUND */}
      <div className="absolute inset-0">
        <MapView />

        {/* Overlay to match UI theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background pointer-events-none" />
      </div>

      {/* Back button */}
      {onBack && (
        <motion.div
          className="absolute top-4 left-4 z-20"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm shadow-lg flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="text-foreground" size={20} />
          </motion.button>
        </motion.div>
      )}

      {/* Top status */}
      <motion.div
        className="relative z-10 mx-6 mt-14"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="glass-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                <Shield className="text-success" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Ride Actively Monitored
                </p>
                <p className="text-xs text-muted-foreground">
                  Safety score: {safetyScore}%
                </p>
              </div>
            </div>

            <motion.div
              className="flex items-center gap-2"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="text-xs text-success font-medium">LIVE</span>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Connection status */}
      <motion.div
        className="relative z-10 mx-6 mt-4 flex gap-3"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="glass-card p-3 flex-1 flex items-center gap-2">
          <WatchIcon connected={isWatchConnected} size={18} />
          <span className="text-xs text-foreground">
            {isWatchConnected ? "Wear OS Active" : "Mobile Safety"}
          </span>
        </div>

        <div className="glass-card p-3 flex-1 flex items-center gap-2">
          <Users className="text-primary" size={18} />
          <span className="text-xs text-foreground">
            {activeGuardianCount} Guardian{activeGuardianCount !== 1 ? "s" : ""}
          </span>
        </div>
      </motion.div>

      <div className="flex-1" />

      {/* ETA */}
      <motion.div
        className="relative z-10 mx-6 mb-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="glass-card p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="shrink-0">
              <p className="text-xs text-muted-foreground">Arriving in</p>
              <p className="text-xl font-display font-bold text-foreground">
                {etaText}
              </p>
            </div>

            <div className="text-right min-w-0">
              <p className="text-xs text-muted-foreground">Destination</p>
              <p className="text-sm font-medium text-foreground truncate">
                {destinationText}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Buttons */}
      <motion.div
        className="relative z-10 px-6 pb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="flex gap-3">
          <motion.button
            className="flex-1 btn-warning py-4 rounded-2xl flex items-center justify-center gap-2"
            whileTap={{ scale: 0.98 }}
            onClick={onAlert}
          >
            <AlertTriangle size={20} />
            <span className="font-semibold">I Feel Unsafe</span>
          </motion.button>

          <motion.button
            className="w-16 btn-danger py-4 rounded-2xl flex items-center justify-center"
            whileTap={{ scale: 0.95 }}
            onClick={onSOS}
          >
            <Phone size={24} />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};
