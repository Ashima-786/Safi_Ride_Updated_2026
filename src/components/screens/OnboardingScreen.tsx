import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldIcon } from "@/components/icons/ShieldIcon";
import { MapPin, Heart, Bell, ChevronRight, Shield, Users } from "lucide-react";

interface OnboardingScreenProps {
  onComplete: (mode?: "login" | "signup") => void;
}

const slides = [
  {
    icon: Shield,
    title: "Your Safety, Our Priority",
    description: "Advanced AI analyzes routes in real-time to keep you safe on every journey.",
    color: "primary",
  },
  {
    icon: MapPin,
    title: "Smart Route Analysis",
    description: "We evaluate safety factors, not just distance. Choose routes with confidence.",
    color: "accent",
  },
  {
    icon: Heart,
    title: "Health Monitoring",
    description: "Wear OS integration detects emergencies through heart rate and motion sensors.",
    color: "success",
  },
  {
    icon: Users,
    title: "Guardian Network",
    description: "Your trusted contacts receive real-time updates and can track your journey.",
    color: "secondary",
  },
];

export const OnboardingScreen = ({ onComplete }: OnboardingScreenProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const CurrentIcon = slides[currentSlide].icon;

  return (
    <motion.div 
      className="flex flex-col min-h-full px-6 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Skip button */}
      <div className="flex justify-end mb-8">
        <button 
          onClick={() => onComplete()}
          className="text-muted-foreground text-sm hover:text-foreground transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Slide content */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center"
          >
            {/* Icon container with glow */}
            <motion.div
              className={`w-32 h-32 rounded-full flex items-center justify-center mb-8 relative bg-${slides[currentSlide].color}/20`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <CurrentIcon 
                size={56} 
                className={`text-${slides[currentSlide].color}`}
              />
              <motion.div
                className={`absolute inset-0 rounded-full border border-${slides[currentSlide].color}/30`}
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </motion.div>

            {/* Title */}
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              {slides[currentSlide].title}
            </h2>

            {/* Description */}
            <p className="text-muted-foreground text-base leading-relaxed max-w-xs">
              {slides[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress indicators */}
      <div className="flex justify-center gap-2 mb-8">
        {slides.map((_, index) => (
          <motion.div
            key={index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? "w-8 bg-accent" : "w-1.5 bg-muted"
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
          />
        ))}
      </div>

      {/* Continue button(s) */}
      {currentSlide === slides.length - 1 ? (
        <div className="space-y-3">
          <motion.button
            className="btn-primary w-full py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-2 group"
            onClick={() => onComplete()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Login</span>
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
          <motion.button
            className="w-full py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-2 border-2 border-accent/50 bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
            onClick={() => onComplete("signup")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>New User Signup</span>
          </motion.button>
        </div>
      ) : (
        <motion.button
          className="btn-primary w-full py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-2 group"
          onClick={nextSlide}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>Next</span>
          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>
      )}
    </motion.div>
  );
};
