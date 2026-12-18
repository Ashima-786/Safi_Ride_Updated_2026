import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X, Smartphone } from "lucide-react";

interface MobileSafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSafetyModal = ({ isOpen, onClose }: MobileSafetyModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 z-50 bg-background rounded-t-3xl p-6 shadow-xl"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center"
            >
              <X size={18} className="text-muted-foreground" />
            </button>
            
            {/* Icon and message */}
            <div className="flex items-start gap-4 mb-6">
              <motion.div
                className="w-14 h-14 rounded-2xl bg-warning/20 flex items-center justify-center flex-shrink-0"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: 3, duration: 0.5 }}
              >
                <AlertTriangle className="text-warning" size={28} />
              </motion.div>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground mb-1">
                  Smartwatch Disconnected
                </h3>
                <p className="text-sm text-muted-foreground">
                  Mobile-only safety mode activated. Emergency triggers are now available directly on your phone.
                </p>
              </div>
            </div>
            
            {/* Feature highlight */}
            <div className="bg-muted/50 rounded-xl p-4 flex items-center gap-3">
              <Smartphone className="text-primary" size={20} />
              <p className="text-sm text-foreground">
                You can trigger <span className="font-semibold text-primary">Crash</span>, <span className="font-semibold text-warning">Harassment</span>, or <span className="font-semibold text-accent">Health</span> alerts from the home screen.
              </p>
            </div>
            
            {/* Action button */}
            <motion.button
              className="w-full mt-6 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
            >
              Got it
            </motion.button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
