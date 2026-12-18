import { motion } from "framer-motion";
import { Smartphone, Watch } from "lucide-react";
import { useEmergency } from "@/context/EmergencyContext";

export const ViewToggle = () => {
  const { viewMode, setViewMode } = useEmergency();

  return (
    <motion.div
      className="fixed bottom-4 left-4 z-50 flex items-center gap-1 p-1 bg-card border border-border rounded-full shadow-lg"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
    >
      <motion.button
        onClick={() => setViewMode("mobile")}
        className={`p-2 rounded-full transition-colors ${
          viewMode === "mobile" 
            ? "bg-primary text-primary-foreground" 
            : "text-muted-foreground hover:text-foreground"
        }`}
        whileTap={{ scale: 0.9 }}
        title="Mobile View"
      >
        <Smartphone size={16} />
      </motion.button>
      <motion.button
        onClick={() => setViewMode("wearable")}
        className={`p-2 rounded-full transition-colors ${
          viewMode === "wearable" 
            ? "bg-primary text-primary-foreground" 
            : "text-muted-foreground hover:text-foreground"
        }`}
        whileTap={{ scale: 0.9 }}
        title="Wear OS View"
      >
        <Watch size={16} />
      </motion.button>
    </motion.div>
  );
};
