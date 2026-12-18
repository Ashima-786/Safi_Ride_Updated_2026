import { ReactNode } from "react";
import { motion } from "framer-motion";

interface MobileFrameProps {
  children: ReactNode;
  className?: string;
}

export const MobileFrame = ({ children, className = "" }: MobileFrameProps) => {
  return (
    <div className={`relative w-screen h-screen overflow-hidden ${className}`}>
      {/* Full screen container for Android WebView */}
      <div className="relative w-full h-full bg-background overflow-hidden">
        {/* Screen content - edge-to-edge */}
        <motion.div 
          className="w-full h-full overflow-y-auto overflow-x-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};
