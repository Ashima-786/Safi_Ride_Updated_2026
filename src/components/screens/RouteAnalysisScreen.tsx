import { motion } from "framer-motion";
import { 
  Shield, 
  Clock, 
  AlertTriangle, 
  ChevronRight,
  ArrowLeft,
  Route,
  Zap,
  MapPin
} from "lucide-react";

interface RouteAnalysisScreenProps {
  onBack: () => void;
  onSelect: () => void;
}

const routes = [
  {
    type: "safest",
    label: "Safest Route (Well-Lit Roads)",
    badge: "Recommended",
    safetyScore: 94,
    time: "18 min",
    distance: "8.2 km",
    color: "success",
    icon: Shield,
    risks: [],
    features: ["Well-lit NH roads", "Near Police Station", "Main road coverage"],
  },
  {
    type: "balanced",
    label: "Fastest Route",
    badge: null,
    safetyScore: 78,
    time: "12 min",
    distance: "6.5 km",
    color: "warning",
    icon: Zap,
    risks: ["1 low-visibility stretch"],
    features: ["Via Coimbatore Town", "Moderate traffic"],
  },
  {
    type: "fastest",
    label: "Avoid Route (Isolated Area)",
    badge: null,
    safetyScore: 52,
    time: "10 min",
    distance: "5.8 km",
    color: "primary",
    icon: Route,
    risks: ["Isolated stretch", "Low lighting", "No CCTV"],
    features: ["Shortcut via backroads"],
  },
];

export const RouteAnalysisScreen = ({ onBack, onSelect }: RouteAnalysisScreenProps) => {
  return (
    <motion.div 
      className="flex flex-col min-h-full"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
    >
      {/* Header */}
      <div className="px-6 pt-4 pb-4">
        <div className="flex items-center gap-4 mb-4">
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="text-foreground" size={20} />
          </motion.button>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">Route Analysis</h1>
            <p className="text-sm text-muted-foreground">Safety-first recommendations</p>
          </div>
        </div>

        {/* Destination summary */}
        <div className="glass-card p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <MapPin className="text-accent" size={18} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">From: Current Live Location, Coimbatore</p>
            <p className="text-sm font-medium text-foreground">To: Coimbatore</p>
          </div>
        </div>
      </div>

      {/* Route cards */}
      <div className="px-6 flex-1 space-y-4 pb-8">
        {routes.map((route, index) => (
          <motion.button
            key={route.type}
            className={`w-full glass-card p-5 text-left relative overflow-hidden ${
              route.type === "safest" ? "border-success/50" : ""
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSelect}
          >
            {/* Recommended badge */}
            {route.badge && (
              <div className="absolute top-0 right-0 bg-success text-success-foreground text-xs font-semibold px-3 py-1 rounded-bl-xl">
                {route.badge}
              </div>
            )}

            {/* Header row */}
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-12 h-12 rounded-xl bg-${route.color}/20 flex items-center justify-center`}>
                <route.icon className={`text-${route.color}`} size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-semibold text-foreground text-lg">{route.label}</h3>
                <div className="flex items-center gap-4 mt-1">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock size={14} />
                    <span className="text-sm">{route.time}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{route.distance}</span>
                </div>
              </div>
            </div>

            {/* Safety score */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Safety Score</span>
                <span className={`font-bold text-${route.color}`}>{route.safetyScore}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full bg-${route.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${route.safetyScore}%` }}
                  transition={{ delay: 0.3 + index * 0.15, duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-3">
              {route.features.map((feature) => (
                <span
                  key={feature}
                  className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground"
                >
                  {feature}
                </span>
              ))}
            </div>

            {/* Risks */}
            {route.risks.length > 0 && (
              <div className="flex items-center gap-2 pt-3 border-t border-border">
                <AlertTriangle className="text-warning" size={14} />
                <span className="text-xs text-warning">{route.risks.join(" • ")}</span>
              </div>
            )}

            {/* Arrow */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <ChevronRight className="text-muted-foreground" size={20} />
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};
