import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Watch, Bluetooth, CheckCircle, Search, Smartphone } from "lucide-react";
import { ShieldIcon } from "@/components/icons/ShieldIcon";

interface WatchPairingScreenProps {
  onComplete: () => void;
  onSkip: () => void;
}

export const WatchPairingScreen = ({ onComplete, onSkip }: WatchPairingScreenProps) => {
  const [stage, setStage] = useState<"intro" | "scanning" | "found" | "pairing" | "connected">("intro");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (stage === "scanning") {
      const timer = setTimeout(() => {
        setStage("found");
      }, 3000);
      return () => clearTimeout(timer);
    }
    
    if (stage === "pairing") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStage("connected");
            return 100;
          }
          return prev + 10;
        });
      }, 200);
      return () => clearInterval(interval);
    }

    if (stage === "connected") {
      const timer = setTimeout(() => {
        onComplete();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [stage, onComplete]);

  return (
    <div className="h-full bg-gradient-to-b from-primary/20 via-background to-background flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <motion.div 
          className="flex items-center justify-center gap-3 mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <ShieldIcon className="w-8 h-8 text-accent" />
          <span className="font-display text-xl font-bold text-foreground">SAFE RIDE AI</span>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <AnimatePresence mode="wait">
          {stage === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              {/* Watch illustration */}
              <div className="relative w-40 h-40 mx-auto mb-8">
                <motion.div
                  className="absolute inset-0 bg-accent/20 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="absolute inset-4 bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center">
                  <Watch className="w-16 h-16 text-primary-foreground" />
                </div>
                <motion.div
                  className="absolute -right-2 -bottom-2 w-12 h-12 bg-accent rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Bluetooth className="w-6 h-6 text-accent-foreground" />
                </motion.div>
              </div>

              <h2 className="font-display text-2xl font-bold text-foreground mb-3">
                Pair Your Smartwatch
              </h2>
              <p className="text-muted-foreground text-sm mb-8 max-w-xs mx-auto">
                Connect your Wear OS smartwatch for enhanced safety features like gesture SOS and health monitoring
              </p>

              <div className="space-y-3">
                <motion.button
                  onClick={() => setStage("scanning")}
                  className="w-full py-4 bg-accent text-accent-foreground font-semibold rounded-2xl flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Bluetooth className="w-5 h-5" />
                  Scan for Devices
                </motion.button>
                
                <motion.button
                  onClick={onSkip}
                  className="w-full py-3 text-muted-foreground text-sm hover:text-foreground transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Skip for now
                </motion.button>
              </div>
            </motion.div>
          )}

          {stage === "scanning" && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              {/* Scanning animation */}
              <div className="relative w-48 h-48 mx-auto mb-8">
                {[1, 2, 3].map((ring) => (
                  <motion.div
                    key={ring}
                    className="absolute inset-0 border-2 border-accent/30 rounded-full"
                    animate={{ 
                      scale: [1, 2],
                      opacity: [0.6, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: ring * 0.4
                    }}
                  />
                ))}
                <div className="absolute inset-1/4 bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Search className="w-12 h-12 text-primary-foreground" />
                  </motion.div>
                </div>
              </div>

              <h2 className="font-display text-xl font-bold text-foreground mb-2">
                Scanning for Devices...
              </h2>
              <p className="text-muted-foreground text-sm">
                Make sure your smartwatch is nearby and Bluetooth is enabled
              </p>
            </motion.div>
          )}

          {stage === "found" && (
            <motion.div
              key="found"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center w-full"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-success/20 to-success/5 rounded-full flex items-center justify-center">
                <Watch className="w-10 h-10 text-success" />
              </div>

              <h2 className="font-display text-xl font-bold text-foreground mb-2">
                Device Found!
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                We detected a compatible smartwatch nearby
              </p>

              {/* Device card */}
              <motion.div
                className="bg-card border border-border rounded-2xl p-4 mb-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Watch className="w-7 h-7 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold text-foreground">Galaxy Watch 5</p>
                    <p className="text-xs text-muted-foreground">Wear OS • Ready to pair</p>
                  </div>
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                </div>
              </motion.div>

              <motion.button
                onClick={() => setStage("pairing")}
                className="w-full py-4 bg-accent text-accent-foreground font-semibold rounded-2xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Pair Device
              </motion.button>
            </motion.div>
          )}

          {stage === "pairing" && (
            <motion.div
              key="pairing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center w-full"
            >
              {/* Connection animation */}
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Smartphone className="w-8 h-8 text-primary" />
                </div>
                
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((dot) => (
                    <motion.div
                      key={dot}
                      className="w-2 h-2 bg-accent rounded-full"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: dot * 0.15 }}
                    />
                  ))}
                </div>
                
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Watch className="w-8 h-8 text-primary" />
                </div>
              </div>

              <h2 className="font-display text-xl font-bold text-foreground mb-2">
                Pairing...
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                Establishing secure connection
              </p>

              {/* Progress bar */}
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">{progress}%</p>
            </motion.div>
          )}

          {stage === "connected" && (
            <motion.div
              key="connected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              <motion.div
                className="w-24 h-24 mx-auto mb-6 bg-success/20 rounded-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <CheckCircle className="w-12 h-12 text-success" />
              </motion.div>

              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                Connected!
              </h2>
              <p className="text-muted-foreground text-sm mb-4">
                Your smartwatch is now paired with Safe Ride AI
              </p>

              <div className="bg-success/10 border border-success/20 rounded-xl p-4 text-left">
                <p className="text-success font-medium text-sm mb-2">Enhanced safety enabled:</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Gesture-based SOS trigger</li>
                  <li>• Heart rate monitoring</li>
                  <li>• Fall detection alerts</li>
                  <li>• Haptic feedback for warnings</li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
