import { ReactNode } from "react";
import { motion } from "framer-motion";

interface WatchFrameProps {
  children: ReactNode;
  className?: string;
}

export const WatchFrame = ({ children, className = "" }: WatchFrameProps) => {
  return (
    <div className={`relative w-screen h-screen flex items-center justify-center bg-background ${className}`}>
      {/* Watch body - centered in viewport */}
      <div className="w-[200px] h-[240px] relative">
        {/* Top band */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-7 bg-muted rounded-t-lg" />
        
        {/* Bottom band */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-7 bg-muted rounded-b-lg" />
        
        {/* Watch case */}
        <div className="absolute top-7 left-1/2 -translate-x-1/2 w-[180px] h-[200px] bg-gradient-to-b from-muted to-border rounded-[40px] p-1 shadow-2xl">
          {/* Screen bezel */}
          <div className="w-full h-full bg-background rounded-[36px] overflow-hidden">
            {/* Screen content */}
            <motion.div 
              className="w-full h-full flex flex-col overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </div>
        </div>

        {/* Crown button */}
        <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-3 h-9 bg-muted rounded-r-md" />
      </div>
    </div>
  );
};
