import { motion } from "framer-motion";

interface WatchIconProps {
  className?: string;
  connected?: boolean;
  size?: number;
}

export const WatchIcon = ({ className = "", connected = true, size = 24 }: WatchIconProps) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <rect
        x="6"
        y="4"
        width="12"
        height="16"
        rx="3"
        stroke={connected ? "hsl(173 58% 39%)" : "hsl(215 20% 65%)"}
        strokeWidth="2"
      />
      <rect
        x="9"
        y="1"
        width="6"
        height="3"
        rx="1"
        fill={connected ? "hsl(173 58% 39%)" : "hsl(215 20% 65%)"}
      />
      <rect
        x="9"
        y="20"
        width="6"
        height="3"
        rx="1"
        fill={connected ? "hsl(173 58% 39%)" : "hsl(215 20% 65%)"}
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke={connected ? "hsl(158 64% 52%)" : "hsl(215 20% 65%)"}
        strokeWidth="1.5"
      />
      {connected && (
        <motion.circle
          cx="12"
          cy="12"
          r="2"
          fill="hsl(158 64% 52%)"
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      )}
    </motion.svg>
  );
};
