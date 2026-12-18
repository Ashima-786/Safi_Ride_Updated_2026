import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Smartphone, Check, Loader2 } from "lucide-react";

interface WearOSPairingScreenProps {
  onPaired: () => void;
}

export const WearOSPairingScreen = ({ onPaired }: WearOSPairingScreenProps) => {
  const [status, setStatus] = useState<"searching" | "found" | "pairing" | "paired">("searching");

  useEffect(() => {
    // Simulate pairing flow
    const timers: NodeJS.Timeout[] = [];
    
    timers.push(setTimeout(() => setStatus("found"), 1500));
    timers.push(setTimeout(() => setStatus("pairing"), 2500));
    timers.push(setTimeout(() => {
      setStatus("paired");
      setTimeout(onPaired, 1000);
    }, 4000));

    return () => timers.forEach(clearTimeout);
  }, [onPaired]);

  const statusMessages = {
    searching: "Searching for device...",
    found: "Device found!",
    pairing: "Pairing...",
    paired: "Paired successfully!",
  };

  return (
    <motion.div
      className="flex flex-col h-full p-3 bg-background items-center justify-center text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Phone icon with status */}
      <motion.div
        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 ${
          status === "paired" ? "bg-success/20" : "bg-accent/20"
        }`}
        animate={status === "searching" ? { scale: [1, 1.05, 1] } : {}}
        transition={{ repeat: status === "searching" ? Infinity : 0, duration: 1 }}
      >
        {status === "paired" ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <Check size={28} className="text-success" />
          </motion.div>
        ) : (
          <Smartphone size={28} className={status === "pairing" ? "text-accent" : "text-muted-foreground"} />
        )}
      </motion.div>

      {/* Status text */}
      <motion.p
        key={status}
        className={`text-[10px] font-medium mb-2 ${
          status === "paired" ? "text-success" : "text-foreground"
        }`}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {statusMessages[status]}
      </motion.p>

      {/* Loading indicator */}
      {status !== "paired" && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        >
          <Loader2 size={14} className="text-muted-foreground" />
        </motion.div>
      )}

      {/* Device name when found */}
      {(status === "found" || status === "pairing" || status === "paired") && (
        <motion.div
          className="mt-3 px-3 py-1.5 rounded-lg bg-muted"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-[8px] text-muted-foreground">Connecting to</p>
          <p className="text-[9px] font-semibold text-foreground">Safe Ride AI Phone</p>
        </motion.div>
      )}

      {/* Success message */}
      {status === "paired" && (
        <motion.p
          className="text-[7px] text-success mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Emergency features enabled
        </motion.p>
      )}
    </motion.div>
  );
};
