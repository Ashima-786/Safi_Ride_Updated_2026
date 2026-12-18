import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Search, 
  MapPin, 
  Clock, 
  Home, 
  Briefcase, 
  ChevronRight,
  ArrowLeft,
  Shield
} from "lucide-react";

interface DestinationScreenProps {
  onBack: () => void;
  onSelect: () => void;
}

const savedPlaces = [
  { icon: Home, label: "Current Location", address: "Krishnan Koil, Srivilliputhur 626126" },
  { icon: Briefcase, label: "Destination", address: "Coimbatore, Tamil Nadu" },
];

const recentSearches = [
  { address: "Coimbatore, Tamil Nadu", time: "Selected route" },
  { address: "Madurai to Coimbatore", time: "Demo route" },
  { address: "Srivilliputhur to Coimbatore", time: "Nearby live-location route" },
  { address: "Pollachi, Tamil Nadu", time: "Alternative nearby stop" },
  { address: "Coimbatore Railway Station", time: "Destination landmark" },
];

export const DestinationScreen = ({ onBack, onSelect }: DestinationScreenProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <motion.div 
      className="flex flex-col min-h-full"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
    >
      {/* Header */}
      <div className="px-6 pt-4 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="text-foreground" size={20} />
          </motion.button>
          <h1 className="font-display text-xl font-bold text-foreground">Enter Destination</h1>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search destination, e.g., Coimbatore"
            className="w-full bg-card border border-border rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
            autoFocus
          />
        </div>

        {/* Safety hint */}
        <div className="flex items-center gap-2 mt-3 px-1">
          <Shield className="text-accent" size={14} />
          <p className="text-xs text-muted-foreground">
            We analyze safety, not just distance
          </p>
        </div>
      </div>

      {/* Saved places */}
      <div className="px-6 mb-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Saved Places</h2>
        <div className="grid grid-cols-2 gap-3">
          {savedPlaces.map((place, index) => (
            <motion.button
              key={place.label}
              className="glass-card p-4 flex flex-col items-start gap-2 hover:border-accent/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onSelect}
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <place.icon className="text-primary" size={18} />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-foreground">{place.label}</p>
                <p className="text-xs text-muted-foreground truncate max-w-full">{place.address}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Recent searches */}
      <div className="px-6 flex-1">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Recent Searches</h2>
        <div className="space-y-2">
          {recentSearches.map((search, index) => (
            <motion.button
              key={search.address}
              className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors group"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              onClick={onSelect}
            >
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <Clock className="text-muted-foreground" size={18} />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">{search.address}</p>
                <p className="text-xs text-muted-foreground">{search.time}</p>
              </div>
              <ChevronRight className="text-muted-foreground group-hover:text-accent transition-colors" size={18} />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Search on map button */}
      <div className="px-6 pb-8">
        <motion.button
          className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-border hover:border-accent/50 transition-colors"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <MapPin className="text-accent" size={20} />
          <span className="text-foreground font-medium">Choose on map</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
