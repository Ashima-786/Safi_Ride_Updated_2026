import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  MapPin, 
  Users, 
  Settings, 
  Clock, 
  Shield, 
  Navigation,
  ChevronRight,
  Menu,
  X,
  Bell,
  HelpCircle,
  LogOut,
  User,
  Watch,
  AlertTriangle
} from "lucide-react";
import { WatchIcon } from "@/components/icons/WatchIcon";
import { useEmergency } from "@/context/EmergencyContext";
import { WatchConnectionStatus } from "@/components/ui/WatchConnectionStatus";
import { RoleSwitcher } from "@/components/ui/RoleSwitcher";
import { MobileSafetyModal } from "@/components/ui/MobileSafetyModal";
import { MobileEmergencyTriggers } from "@/components/ui/MobileEmergencyTriggers";
import { EmergencyType } from "@/types/emergency";

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
  onEmergencyTrigger?: (type: EmergencyType) => void;
  onLogout?: () => void;
}

export const HomeScreen = ({ onNavigate, onEmergencyTrigger, onLogout }: HomeScreenProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDisconnectedModal, setShowDisconnectedModal] = useState(false);
  const {
    user,
    activeEmergency,
    isWatchConnected,
    setIsWatchConnected,
    triggerEmergency,
    currentLocation,
    recentRides,
  } = useEmergency();

  // Show modal when watch disconnects
  useEffect(() => {
    if (!isWatchConnected) {
      setShowDisconnectedModal(true);
    }
  }, [isWatchConnected]);

  const handleEmergencyTrigger = (type: EmergencyType) => {
    if (onEmergencyTrigger) {
      onEmergencyTrigger(type);
    } else {
      triggerEmergency(type, "mobile");
    }
  };

  const quickActions = [
    { icon: Users, label: "Guardians", color: "primary", action: () => onNavigate("guardians") },
    { icon: Shield, label: "Safety", color: "success", action: () => {} },
    { icon: Clock, label: "History", color: "accent", action: () => {} },
    { icon: Settings, label: "Settings", color: "muted-foreground", action: () => onNavigate("settings") },
  ];

  const menuItems = [
    { icon: User, label: "Profile", action: () => { setMenuOpen(false); onNavigate("profile"); } },
    { icon: Settings, label: "Settings", action: () => { setMenuOpen(false); onNavigate("settings"); } },
    { icon: Watch, label: "Pair Smartwatch", action: () => { setMenuOpen(false); onNavigate("watchPairing"); } },
    { icon: Bell, label: "Notifications", action: () => {} },
    { icon: HelpCircle, label: "Help & Support", action: () => {} },
    { icon: LogOut, label: "Logout", action: () => { setMenuOpen(false); onLogout?.(); }, danger: true },
  ];

  // Get first name for greeting
  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <motion.div 
      className="flex flex-col min-h-full relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Status bar area - will be replaced by real phone status bar on deployment */}
      <div className="h-8 bg-background" />

      {/* Watch Connection Status and Role Switcher */}
      <div className="px-6 py-2">
        <div className="flex items-center justify-between mb-2">
          <WatchConnectionStatus 
            isConnected={isWatchConnected} 
            onStatusClick={() => setIsWatchConnected(!isWatchConnected)}
          />
          <RoleSwitcher />
        </div>
      </div>

      {/* Header with Hamburger Menu */}
      <div className="px-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Hamburger Menu Button */}
            <motion.button
              onClick={() => setMenuOpen(true)}
              className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Menu className="text-foreground" size={20} />
            </motion.button>
            <div>
              <p className="text-muted-foreground text-sm">Good evening,</p>
              <h1 className="font-display text-2xl font-bold text-foreground">{firstName}</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Active Emergency Warning */}
      {activeEmergency && (
        <motion.div
          className="mx-6 mb-4 p-3 rounded-xl bg-destructive/10 border border-destructive/30 flex items-center gap-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AlertTriangle className="text-destructive" size={20} />
          <div className="flex-1">
            <p className="text-sm font-semibold text-destructive">Emergency Active</p>
            <p className="text-xs text-muted-foreground">Ride completion blocked</p>
          </div>
        </motion.div>
      )}

      {/* Mobile Emergency Triggers - shown when watch is disconnected */}
      {!isWatchConnected && !activeEmergency && (
        <MobileEmergencyTriggers onTrigger={handleEmergencyTrigger} />
      )}

      {/* Search bar */}
      <div className="px-6 pb-4">
        <motion.button
          className="w-full bg-card border border-border rounded-2xl px-4 py-4 flex items-center gap-3 group hover:border-accent/50 transition-colors"
          onClick={() => onNavigate("destination")}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <Search className="text-accent" size={18} />
          </div>
          <span className="text-muted-foreground text-left flex-1">Where would you like to go?</span>
          <ChevronRight className="text-muted-foreground group-hover:text-accent transition-colors" size={20} />
        </motion.button>
      </div>

      {/* Map preview */}
      <motion.div 
        className="relative mx-6 h-40 rounded-2xl overflow-hidden bg-card border border-border mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Simulated map with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-success/20" />
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 50% 50%, transparent 0%, hsl(var(--background)) 70%),
            linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px),
            linear-gradient(hsl(var(--border)) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 30px 30px, 30px 30px"
        }} />
        
        {/* Current location marker */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center">
                <Navigation className="text-background" size={14} />
              </div>
            </div>
            <div className="absolute -inset-3 rounded-full border border-accent/30 animate-ping" />
          </div>
        </motion.div>

        {/* Location label */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className="bg-card/90 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2">
            <MapPin className="text-accent shrink-0" size={16} />
            <div className="min-w-0">
              <p className="text-xs font-medium text-foreground truncate">
                {currentLocation.label}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick actions */}
      <div className="px-6 mb-4">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.label}
              className="flex flex-col items-center gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={action.action}
            >
              <div className={`w-12 h-12 rounded-2xl bg-${action.color}/20 flex items-center justify-center`}>
                <action.icon className={`text-${action.color}`} size={20} />
              </div>
              <span className="text-[10px] text-muted-foreground">{action.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Recent rides */}
      <div className="px-6 flex-1">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Recent Rides</h2>
        {recentRides.length > 0 ? (
          <div className="space-y-2">
            {recentRides.map((ride, index) => (
              <motion.div
                key={`${ride.to}-${index}`}
                className="glass-card p-3 flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.08 }}
              >
                <div className="w-9 h-9 rounded-full bg-success/20 flex items-center justify-center">
                  <Shield className="text-success" size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{ride.to}</p>
                  <p className="text-[10px] text-muted-foreground">{ride.time}</p>
                </div>
                <div className="flex items-center gap-1 text-success text-[10px]">
                  <span>{ride.safe ? "Safe" : "Caution"}</span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-4 text-center">
            <p className="text-xs text-muted-foreground">
              No recent rides yet. Enter a destination above to start a monitored ride.
            </p>
          </div>
        )}
      </div>

      {/* Bottom padding for home indicator */}
      <div className="h-4" />

      {/* Mobile Safety Mode Modal */}
      <MobileSafetyModal 
        isOpen={showDisconnectedModal} 
        onClose={() => setShowDisconnectedModal(false)} 
      />

      {/* Slide-out Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              className="absolute top-0 left-0 bottom-0 w-72 bg-background z-50 shadow-2xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Menu Header */}
              <div className="p-6 bg-gradient-to-br from-primary to-primary/80">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-xl font-bold text-primary-foreground">Safe Ride AI</h2>
                  <motion.button
                    onClick={() => setMenuOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="text-primary-foreground" size={18} />
                  </motion.button>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-xl font-bold text-primary-foreground">
                      {(user?.name || "U").charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-primary-foreground">{user?.name || "User"}</p>
                    <p className="text-xs text-primary-foreground/70">{user?.phone || "Not set"}</p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-4">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.label}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl mb-1 transition-colors ${
                      item.danger 
                        ? "text-destructive hover:bg-destructive/10" 
                        : "text-foreground hover:bg-muted"
                    }`}
                    onClick={item.action}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                ))}
              </div>

              {/* Version info */}
              <div className="absolute bottom-8 left-0 right-0 px-6">
                <p className="text-xs text-muted-foreground text-center">
                  Version 1.0.0 • Made with ❤️ for safety
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
