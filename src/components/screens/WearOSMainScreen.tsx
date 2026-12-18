import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Heart, Activity, Car, Hand, AlertTriangle } from "lucide-react";
import { useEmergency } from "@/context/EmergencyContext";
import { EmergencyType, getEmergencyLabel } from "@/types/emergency";
import { WearOSAlertScreen } from "./WearOSAlertScreen";
import { WearOSWelcomeScreen } from "./WearOSWelcomeScreen";
import { WearOSPairingScreen } from "./WearOSPairingScreen";

type WearScreen = "welcome" | "pairing" | "home" | "alert-select" | "alert-confirm" | "sos-active";

export const WearOSMainScreen = () => {
  const { triggerEmergency, activeEmergency, isWatchPaired, setIsWatchPaired, setIsWatchConnected } = useEmergency();
  const [screen, setScreen] = useState<WearScreen>(isWatchPaired ? "home" : "welcome");
  const [selectedAlert, setSelectedAlert] = useState<EmergencyType | null>(null);

  const handleStartPairing = () => {
    setScreen("pairing");
  };

  const handlePaired = () => {
    setIsWatchPaired(true);
    setIsWatchConnected(true);
    setScreen("home");
  };

  const handleSelectAlert = (type: EmergencyType) => {
    setSelectedAlert(type);
    setScreen("alert-confirm");
  };

  const handleConfirmAlert = () => {
    if (selectedAlert) {
      triggerEmergency(selectedAlert, "wearable");
      setScreen("sos-active");
    }
  };

  const handleCancel = () => {
    setSelectedAlert(null);
    setScreen("home");
  };

  const alertTypes: { type: EmergencyType; icon: React.ElementType; color: string }[] = [
    { type: "crash", icon: Car, color: "destructive" },
    { type: "harassment", icon: Hand, color: "warning" },
    { type: "health", icon: Heart, color: "accent" },
  ];

  // If there's an active emergency, show SOS active screen
  if (activeEmergency && screen !== "sos-active" && isWatchPaired) {
    setScreen("sos-active");
  }

  return (
    <AnimatePresence mode="wait">
      {screen === "welcome" && (
        <WearOSWelcomeScreen key="welcome" onPair={handleStartPairing} />
      )}

      {screen === "pairing" && (
        <WearOSPairingScreen key="pairing" onPaired={handlePaired} />
      )}

      {screen === "home" && (
        <motion.div
          key="home"
          className="flex flex-col h-full p-3 bg-background"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Status header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-success" />
              <span className="text-[8px] text-success font-medium">ACTIVE</span>
            </div>
            <span className="text-[8px] text-muted-foreground">9:41</span>
          </div>

          {/* Main shield icon */}
          <motion.div
            className="flex-1 flex flex-col items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="relative mb-2">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Shield className="text-accent" size={22} />
              </div>
              <motion.div
                className="absolute inset-0 rounded-full border border-accent/30"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>
            <span className="text-[10px] font-medium text-foreground">Ride Protected</span>
          </motion.div>

          {/* Health stats */}
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="flex items-center gap-1">
              <Heart className="text-destructive" size={10} />
              <span className="text-[8px] text-foreground">72</span>
            </div>
            <div className="flex items-center gap-1">
              <Activity className="text-success" size={10} />
              <span className="text-[8px] text-foreground">OK</span>
            </div>
          </div>

          {/* Alert trigger button */}
          <motion.button
            className="w-full py-2 rounded-xl bg-destructive/20 text-destructive text-[10px] font-semibold flex items-center justify-center gap-1"
            whileTap={{ scale: 0.95 }}
            onClick={() => setScreen("alert-select")}
          >
            <AlertTriangle size={10} />
            <span>Send Alert</span>
          </motion.button>

          {/* Gesture hint */}
          <p className="text-[6px] text-muted-foreground text-center mt-2">
            Tilt wrist 3x for quick SOS
          </p>
        </motion.div>
      )}

      {screen === "alert-select" && (
        <motion.div
          key="alert-select"
          className="flex flex-col h-full p-3 bg-background"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <p className="text-[10px] font-semibold text-foreground text-center mb-3">
            Select Alert Type
          </p>
          
          <div className="flex-1 flex flex-col gap-2">
            {alertTypes.map(({ type, icon: Icon, color }) => (
              <motion.button
                key={type}
                className={`flex-1 rounded-xl bg-${color}/20 flex items-center justify-center gap-2`}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelectAlert(type)}
              >
                <Icon className={`text-${color}`} size={16} />
                <span className={`text-[9px] font-semibold text-${color}`}>
                  {getEmergencyLabel(type).split(" ")[0]}
                </span>
              </motion.button>
            ))}
          </div>

          <motion.button
            className="mt-2 py-1.5 rounded-lg bg-muted text-[8px] text-muted-foreground"
            whileTap={{ scale: 0.95 }}
            onClick={handleCancel}
          >
            Cancel
          </motion.button>
        </motion.div>
      )}

      {screen === "alert-confirm" && selectedAlert && (
        <WearOSAlertScreen
          key="alert-confirm"
          emergencyType={selectedAlert}
          onConfirm={handleConfirmAlert}
          onCancel={handleCancel}
        />
      )}

      {screen === "sos-active" && activeEmergency && (
        <motion.div
          key="sos-active"
          className="flex flex-col h-full p-3 bg-background relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Pulse background */}
          <motion.div
            className="absolute inset-0 bg-accent/10"
            animate={{ opacity: [0.1, 0.2, 0.1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />

          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            <motion.div
              className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mb-3"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <Shield className="text-accent" size={24} />
            </motion.div>

            <span className="text-sm font-bold text-foreground mb-1">Help Coming</span>
            <span className="text-[9px] text-muted-foreground text-center mb-3">
              {getEmergencyLabel(activeEmergency.type)}
            </span>

            <div className="flex items-center gap-1 mb-2">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-success"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              />
              <span className="text-[8px] text-success">Location Sharing</span>
            </div>

            <motion.div
              className="text-[8px] text-muted-foreground"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              Vibrating silently...
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
