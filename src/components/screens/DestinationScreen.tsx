import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Clock,
  Navigation,
  ChevronRight,
  ArrowLeft,
  Shield,
} from "lucide-react";
import { useEmergency } from "@/context/EmergencyContext";

interface DestinationScreenProps {
  onBack: () => void;
  onSelect: () => void;
}

const RECENT_SEARCHES_KEY = "saferide.recent_searches";

interface RecentSearch {
  address: string;
  time: string;
}

function loadRecentSearches(): RecentSearch[] {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (raw) return JSON.parse(raw) as RecentSearch[];
  } catch {
    /* ignore */
  }
  return [];
}

export const DestinationScreen = ({ onBack, onSelect }: DestinationScreenProps) => {
  const { currentLocation, refreshLocation, setSelectedDestination } = useEmergency();
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>(loadRecentSearches);

  const chooseDestination = (address: string) => {
    const trimmed = address.trim();
    if (!trimmed) return;

    setSelectedDestination({ address: trimmed });

    const next = [
      { address: trimmed, time: "Recent search" },
      ...recentSearches.filter((item) => item.address.toLowerCase() !== trimmed.toLowerCase()),
    ].slice(0, 5);

    setRecentSearches(next);
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }

    onSelect();
  };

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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            chooseDestination(searchQuery);
          }}
          className="relative"
        >
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={20}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any city, address, or landmark"
            className="w-full bg-card border border-border rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
            autoFocus
          />
        </form>

        {/* Safety hint */}
        <div className="flex items-center gap-2 mt-3 px-1">
          <Shield className="text-accent" size={14} />
          <p className="text-xs text-muted-foreground">
            We analyze safety, not just distance
          </p>
        </div>
      </div>

      {/* Current location */}
      <div className="px-6 mb-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Starting Point</h2>
        <motion.button
          type="button"
          className="w-full glass-card p-4 flex items-center gap-3 hover:border-accent/50 transition-colors text-left"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={refreshLocation}
        >
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <Navigation className="text-primary" size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">Current Live Location</p>
            <p className="text-xs text-muted-foreground truncate">{currentLocation.label}</p>
          </div>
          <span className="text-[10px] text-accent font-medium shrink-0">Refresh</span>
        </motion.button>
      </div>

      {/* Recent searches */}
      <div className="px-6 flex-1">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Recent Searches</h2>
        {recentSearches.length > 0 ? (
          <div className="space-y-2">
            {recentSearches.map((search, index) => (
              <motion.button
                key={search.address}
                className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                onClick={() => chooseDestination(search.address)}
              >
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <Clock className="text-muted-foreground" size={18} />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{search.address}</p>
                  <p className="text-xs text-muted-foreground">{search.time}</p>
                </div>
                <ChevronRight
                  className="text-muted-foreground group-hover:text-accent transition-colors shrink-0"
                  size={18}
                />
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="glass-card p-4 text-center">
            <p className="text-xs text-muted-foreground">
              Enter any destination worldwide above to compare safe routes.
            </p>
          </div>
        )}
      </div>

      {/* Continue button */}
      <div className="px-6 pb-8 pt-4">
        <motion.button
          type="button"
          disabled={!searchQuery.trim()}
          onClick={() => chooseDestination(searchQuery)}
          className="w-full btn-primary flex items-center justify-center gap-3 py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: searchQuery.trim() ? 1.01 : 1 }}
          whileTap={{ scale: searchQuery.trim() ? 0.99 : 1 }}
        >
          <MapPin size={20} />
          <span className="font-medium">Analyze Safe Routes</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
