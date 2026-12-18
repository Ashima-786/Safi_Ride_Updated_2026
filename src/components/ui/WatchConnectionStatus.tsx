import { motion, AnimatePresence } from "framer-motion";
import { Watch, WifiOff } from "lucide-react";
import { WatchIcon } from "@/components/icons/WatchIcon";

interface WatchConnectionStatusProps {
  isConnected: boolean;
  onStatusClick?: () => void;
}

export const WatchConnectionStatus = ({ isConnected, onStatusClick }: WatchConnectionStatusProps) => {
  return (
    <motion.button
      onClick={onStatusClick}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-colors ${
        isConnected 
          ? "bg-success/20 text-success" 
          : "bg-destructive/20 text-destructive"
      }`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {isConnected ? (
        <>
          <WatchIcon connected size={16} />
          <span className="text-xs font-medium">Wear OS Connected</span>
        </>
      ) : (
        <>
          <WifiOff size={14} />
          <span className="text-xs font-medium">Wear OS Disconnected</span>
        </>
      )}
    </motion.button>
  );
};
