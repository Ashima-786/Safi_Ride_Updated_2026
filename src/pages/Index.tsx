import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MobileFrame } from "@/components/ui/MobileFrame";
import { WatchFrame } from "@/components/ui/WatchFrame";
import { SplashScreen } from "@/components/screens/SplashScreen";
import { OnboardingScreen } from "@/components/screens/OnboardingScreen";
import { LoginScreen } from "@/components/screens/LoginScreen";
import { WatchPairingScreen } from "@/components/screens/WatchPairingScreen";
import { HomeScreen } from "@/components/screens/HomeScreen";
import { ProfileScreen } from "@/components/screens/ProfileScreen";
import { DestinationScreen } from "@/components/screens/DestinationScreen";
import { RouteAnalysisScreen } from "@/components/screens/RouteAnalysisScreen";
import { RideMonitoringScreen } from "@/components/screens/RideMonitoringScreen";
import { UnsafeZoneAlert } from "@/components/screens/UnsafeZoneAlert";
import { SOSCountdownScreen } from "@/components/screens/SOSCountdownScreen";
import { SOSActiveScreen } from "@/components/screens/SOSActiveScreen";
import { FakeCallScreen } from "@/components/screens/FakeCallScreen";
import { EmergencyResolvedScreen } from "@/components/screens/EmergencyResolvedScreen";
import { SettingsScreen } from "@/components/screens/SettingsScreen";
import { GuardianDashboard } from "@/components/screens/GuardianDashboard";
import { GuardiansScreen } from "@/components/screens/GuardiansScreen";
import { WearOSMainScreen } from "@/components/screens/WearOSMainScreen";
import { ViewToggle } from "@/components/ui/ViewToggle";
import { EmergencyStatusBanner } from "@/components/ui/EmergencyStatusBanner";
import { EmergencyProvider, useEmergency } from "@/context/EmergencyContext";
import { EmergencyType } from "@/types/emergency";
import { ArrowLeft } from "lucide-react";

type Screen = 
  | "splash"
  | "onboarding"
  | "login"
  | "watchPairing"
  | "home"
  | "profile"
  | "destination"
  | "routes"
  | "monitoring"
  | "unsafeAlert"
  | "sosCountdown"
  | "sosActive"
  | "fakeCall"
  | "resolved"
  | "settings"
  | "emergencySelect"
  | "guardians";

const IndexContent = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [loginMode, setLoginMode] = useState<"login" | "signup">("login");
  const [selectedEmergencyType, setSelectedEmergencyType] = useState<EmergencyType>("crash");
  
  const { 
    currentRole, 
    viewMode, 
    triggerEmergency, 
    activeEmergency,
    cancelEmergency,
    setUser
  } = useEmergency();
  
  const goToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleLoginComplete = (userData: { name: string; phone: string }) => {
    setUser(userData);
    goToScreen("watchPairing");
  };

  const handleLogout = () => {
    setUser(null);
    goToScreen("login");
  };

  const handleEmergencySelect = (type: EmergencyType) => {
    setSelectedEmergencyType(type);
    triggerEmergency(type, "mobile");
    goToScreen("sosActive");
  };

  const renderRiderScreen = () => {
    switch (currentScreen) {
      case "splash":
        return <SplashScreen onComplete={() => goToScreen("onboarding")} />;
      case "onboarding":
        return (
          <OnboardingScreen
            onComplete={(mode) => {
              setLoginMode(mode === "signup" ? "signup" : "login");
              goToScreen("login");
            }}
          />
        );
      case "login":
        return <LoginScreen onComplete={handleLoginComplete} initialMode={loginMode} />;
      case "watchPairing":
        return (
          <WatchPairingScreen 
            onComplete={() => goToScreen("home")} 
            onSkip={() => goToScreen("home")} 
          />
        );
      case "home":
        return (
          <HomeScreen 
            onNavigate={(screen) => goToScreen(screen as Screen)}
            onEmergencyTrigger={(type) => handleEmergencySelect(type)}
            onLogout={handleLogout}
          />
        );
      case "profile":
        return <ProfileScreen onBack={() => goToScreen("home")} />;
      case "guardians":
        return <GuardiansScreen onBack={() => goToScreen("home")} />;
      case "destination":
        return (
          <DestinationScreen 
            onBack={() => goToScreen("home")} 
            onSelect={() => goToScreen("routes")} 
          />
        );
      case "routes":
        return (
          <RouteAnalysisScreen 
            onBack={() => goToScreen("destination")} 
            onSelect={() => goToScreen("monitoring")} 
          />
        );
      case "monitoring":
        return (
          <RideMonitoringScreen 
            onAlert={() => goToScreen("unsafeAlert")} 
            onSOS={() => goToScreen("emergencySelect")}
            onBack={() => goToScreen("home")}
          />
        );
      case "unsafeAlert":
        return (
          <UnsafeZoneAlert 
            onDismiss={() => goToScreen("monitoring")} 
            onSOS={() => goToScreen("emergencySelect")}
            onBack={() => goToScreen("monitoring")}
          />
        );
      case "emergencySelect":
        return (
          <EmergencySelectScreen 
            onSelect={handleEmergencySelect}
            onCancel={() => goToScreen("monitoring")}
          />
        );
      case "sosCountdown":
        return (
          <SOSCountdownScreen 
            onCancel={() => {
              cancelEmergency();
              goToScreen("monitoring");
            }} 
            onConfirm={() => goToScreen("sosActive")} 
          />
        );
      case "sosActive":
        return (
          <SOSActiveScreen 
            onResolved={() => goToScreen("resolved")}
            onBack={() => goToScreen("home")}
          />
        );
      case "fakeCall":
        return <FakeCallScreen onEnd={() => goToScreen("resolved")} />;
      case "resolved":
        return <EmergencyResolvedScreen onHome={() => goToScreen("home")} />;
      case "settings":
        return <SettingsScreen onBack={() => goToScreen("home")} />;
      default:
        return null;
    }
  };

  const renderMobileContent = () => {
    if (currentRole === "rider") {
      return (
        <>
          {activeEmergency && currentScreen !== "sosActive" && currentScreen !== "sosCountdown" && (
            <div className="absolute top-20 left-0 right-0 z-40">
              <EmergencyStatusBanner />
            </div>
          )}
          {renderRiderScreen()}
        </>
      );
    } else {
      return <GuardianDashboard />;
    }
  };

  return (
    <div className="h-full w-full bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        {viewMode === "mobile" ? (
          <motion.div
            key="mobile"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <MobileFrame>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentScreen}-${currentRole}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="h-full relative"
                >
                  {renderMobileContent()}
                </motion.div>
              </AnimatePresence>
            </MobileFrame>
          </motion.div>
        ) : (
          <motion.div
            key="wearable"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <WatchFrame>
              <WearOSMainScreen />
            </WatchFrame>
          </motion.div>
        )}
      </AnimatePresence>
      <ViewToggle />
    </div>
  );
};

const EmergencySelectScreen = ({ 
  onSelect, 
  onCancel 
}: { 
  onSelect: (type: EmergencyType) => void;
  onCancel: () => void;
}) => {
  const emergencyTypes: { type: EmergencyType; label: string; icon: string; color: string; description: string }[] = [
    { type: "crash", label: "Crash Alert", icon: "🚗", color: "destructive", description: "Vehicle accident or crash detected" },
    { type: "harassment", label: "Harassment Alert", icon: "🛑", color: "warning", description: "Feeling unsafe or being harassed" },
    { type: "health", label: "Health Emergency", icon: "💓", color: "accent", description: "Medical emergency or health issue" },
  ];

  return (
    <motion.div 
      className="flex flex-col min-h-full bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="h-12 bg-background" />
      
      <div className="px-6 pt-4 pb-6 flex items-center gap-4">
        <motion.button
          onClick={onCancel}
          className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={20} className="text-foreground" />
        </motion.button>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Select Emergency Type
          </h1>
          <p className="text-sm text-muted-foreground">
            Choose to alert the right responders
          </p>
        </div>
      </div>

      <div className="px-6 space-y-4 flex-1">
        {emergencyTypes.map(({ type, label, icon, description }) => (
          <motion.button
            key={type}
            className="w-full p-5 rounded-2xl border-2 border-border bg-card text-left transition-all hover:border-accent/50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(type)}
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl">{icon}</span>
              <div>
                <p className="font-semibold text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="px-6 pb-8">
        <motion.button
          className="w-full py-4 bg-muted rounded-2xl text-muted-foreground font-medium"
          whileTap={{ scale: 0.98 }}
          onClick={onCancel}
        >
          Cancel
        </motion.button>
      </div>
    </motion.div>
  );
};

const Index = () => {
  return (
    <EmergencyProvider>
      <IndexContent />
    </EmergencyProvider>
  );
};

export default Index;
