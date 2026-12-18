import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { 
  UserRole, 
  Emergency, 
  EmergencyType, 
  EmergencyStatus,
  Guardian,
  EMERGENCY_ROUTING,
  PRIMARY_RESOLVER,
  FALLBACK_RESOLVERS,
  GUARDIAN_TIMEOUT_MS
} from "@/types/emergency";

// User profile information
export interface UserProfile {
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
}

interface EmergencyContextType {
  // User management
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  updateUser: (updates: Partial<UserProfile>) => void;
  
  // Role management
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  
  // Emergency state
  activeEmergency: Emergency | null;
  emergencyHistory: Emergency[];
  
  // Emergency actions
  triggerEmergency: (type: EmergencyType, source: "mobile" | "wearable") => void;
  acknowledgeEmergency: (role: UserRole) => void;
  resolveEmergency: (role: UserRole, isResolved: boolean) => boolean;
  cancelEmergency: () => void;
  
  // Status helpers
  canResolve: (role: UserRole) => boolean;
  isGuardianTimeout: boolean;
  respondingRoles: UserRole[];
  timeUntilEscalation: number;
  
  // View toggle
  viewMode: "mobile" | "wearable";
  setViewMode: (mode: "mobile" | "wearable") => void;
  
  // Watch connection state
  isWatchConnected: boolean;
  setIsWatchConnected: (connected: boolean) => void;
  isWatchPaired: boolean;
  setIsWatchPaired: (paired: boolean) => void;
  
  // Guardian management
  guardians: Guardian[];
  addGuardian: (guardian: Omit<Guardian, "id"> & { id?: string }) => void;
  removeGuardian: (id: string) => void;
  toggleGuardianActive: (id: string) => void;
  updateGuardian: (id: string, updates: Partial<Guardian>) => void;
}

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export const EmergencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentRole, setCurrentRole] = useState<UserRole>("rider");
  const [activeEmergency, setActiveEmergency] = useState<Emergency | null>(null);
  const [emergencyHistory, setEmergencyHistory] = useState<Emergency[]>([]);
  const [isGuardianTimeout, setIsGuardianTimeout] = useState(false);
  const [timeUntilEscalation, setTimeUntilEscalation] = useState(GUARDIAN_TIMEOUT_MS);
  const [viewMode, setViewMode] = useState<"mobile" | "wearable">("mobile");
  const [isWatchConnected, setIsWatchConnected] = useState(true);
  const [isWatchPaired, setIsWatchPaired] = useState(false);
  const [guardians, setGuardians] = useState<Guardian[]>(() => {
    try {
      const raw = localStorage.getItem("saferide.guardians");
      if (raw) return JSON.parse(raw) as Guardian[];
    } catch { /* ignore */ }
    return [];
  });

  // Track which roles have acknowledged
  const respondingRoles = activeEmergency?.acknowledgedBy || [];

  // Guardian timeout logic with countdown
  useEffect(() => {
    if (activeEmergency && activeEmergency.status === "pending") {
      const startTime = Date.now();
      
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, GUARDIAN_TIMEOUT_MS - elapsed);
        setTimeUntilEscalation(remaining);
        
        if (remaining === 0 && !activeEmergency.acknowledgedBy?.includes("guardian")) {
          setIsGuardianTimeout(true);
          clearInterval(interval);
        }
      }, 1000);

      return () => clearInterval(interval);
    } else {
      setIsGuardianTimeout(false);
      setTimeUntilEscalation(GUARDIAN_TIMEOUT_MS);
    }
  }, [activeEmergency]);

  const updateUser = useCallback((updates: Partial<UserProfile>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  }, []);

  const triggerEmergency = useCallback((type: EmergencyType, source: "mobile" | "wearable") => {
    const newEmergency: Emergency = {
      id: `emergency-${Date.now()}`,
      type,
      status: "pending",
      triggeredAt: new Date(),
      triggeredBy: source,
      acknowledgedBy: [],
      riderName: user?.name || "Rider",
      location: "Connaught Place, Delhi",
    };
    setActiveEmergency(newEmergency);
    setIsGuardianTimeout(false);
    setTimeUntilEscalation(GUARDIAN_TIMEOUT_MS);
  }, [user]);

  const acknowledgeEmergency = useCallback((role: UserRole) => {
    if (!activeEmergency) return;
    
    const rolesForEmergency = EMERGENCY_ROUTING[activeEmergency.type];
    if (!rolesForEmergency.includes(role)) return;

    setActiveEmergency(prev => {
      if (!prev) return null;
      const newAcknowledged = [...(prev.acknowledgedBy || [])];
      if (!newAcknowledged.includes(role)) {
        newAcknowledged.push(role);
      }
      return {
        ...prev,
        status: "acknowledged" as EmergencyStatus,
        acknowledgedBy: newAcknowledged,
      };
    });
  }, [activeEmergency]);

  const canResolve = useCallback((role: UserRole): boolean => {
    if (!activeEmergency) return false;
    
    // Rider can never resolve
    if (role === "rider") return false;
    
    // Guardian is primary resolver
    if (role === PRIMARY_RESOLVER) return true;
    
    // Fallback resolvers can only resolve if guardian is unreachable
    if (FALLBACK_RESOLVERS.includes(role)) {
      return isGuardianTimeout;
    }
    
    return false;
  }, [activeEmergency, isGuardianTimeout]);

  const resolveEmergency = useCallback((role: UserRole, isResolved: boolean): boolean => {
    if (!canResolve(role)) return false;
    
    if (isResolved) {
      const resolvedEmergency: Emergency = {
        ...activeEmergency!,
        status: "resolved",
        resolvedBy: role,
        resolvedAt: new Date(),
      };
      setEmergencyHistory(prev => [...prev, resolvedEmergency]);
      setActiveEmergency(null);
      return true;
    }
    
    // If "NO" is selected, the emergency continues
    return false;
  }, [activeEmergency, canResolve]);

  const cancelEmergency = useCallback(() => {
    setActiveEmergency(null);
    setIsGuardianTimeout(false);
  }, []);

  const addGuardian = useCallback((guardian: Omit<Guardian, "id"> & { id?: string }) => {
  const newGuardian: Guardian = {
    ...guardian,
    id: guardian.id || `guardian-${Date.now()}`,
  };

  setGuardians(prev => {
    const exists = prev.some(g => g.id === newGuardian.id);
    if (exists) return prev;
    return [...prev, newGuardian];
  });
}, []);

  const removeGuardian = useCallback((id: string) => {
    setGuardians(prev => prev.filter(g => g.id !== id));
  }, []);

  const toggleGuardianActive = useCallback((id: string) => {
    setGuardians(prev => prev.map(g => 
      g.id === id ? { ...g, isActive: !g.isActive } : g
    ));
  }, []);

  const updateGuardian = useCallback((id: string, updates: Partial<Guardian>) => {
    setGuardians(prev => prev.map(g => 
      g.id === id ? { ...g, ...updates } : g
    ));
  }, []);

  return (
    <EmergencyContext.Provider value={{
      user,
      setUser,
      updateUser,
      currentRole,
      setCurrentRole,
      activeEmergency,
      emergencyHistory,
      triggerEmergency,
      acknowledgeEmergency,
      resolveEmergency,
      cancelEmergency,
      canResolve,
      isGuardianTimeout,
      respondingRoles,
      timeUntilEscalation,
      viewMode,
      setViewMode,
      isWatchConnected,
      setIsWatchConnected,
      isWatchPaired,
      setIsWatchPaired,
      guardians,
      addGuardian,
      removeGuardian,
      toggleGuardianActive,
      updateGuardian,
    }}>
      {children}
    </EmergencyContext.Provider>
  );
};

export const useEmergency = () => {
  const context = useContext(EmergencyContext);
  if (!context) {
    throw new Error("useEmergency must be used within an EmergencyProvider");
  }
  return context;
};
