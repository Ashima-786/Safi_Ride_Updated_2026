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
  GUARDIAN_TIMEOUT_MS,
} from "@/types/emergency";
import {
  getGuardians as apiGetGuardians,
  addGuardian as apiAddGuardian,
  updateGuardian as apiUpdateGuardian,
  deleteGuardian as apiDeleteGuardian,
} from "@/lib/settingsApi";

export interface UserProfile {
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
}

export interface LiveLocation {
  lat: number;
  lng: number;
  label: string;
  isLive: boolean;
}

export interface RideDestination {
  address: string;
  lat?: number;
  lng?: number;
}

export interface SelectedRouteInfo {
  type: "safest" | "balanced" | "fastest";
  label: string;
  safetyScore: number;
  time: string;
  distance: string;
}

export interface RecentRide {
  from: string;
  to: string;
  time: string;
  safe: boolean;
}

interface EmergencyContextType {
  // User management
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  updateUser: (updates: Partial<UserProfile>) => void;

  // Global location & ride state
  currentLocation: LiveLocation;
  refreshLocation: () => void;
  selectedDestination: RideDestination | null;
  setSelectedDestination: (dest: RideDestination | null) => void;
  selectedRoute: SelectedRouteInfo | null;
  setSelectedRoute: (route: SelectedRouteInfo | null) => void;
  recentRides: RecentRide[];
  addRecentRide: (ride: RecentRide) => void;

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

const GUARDIANS_STORAGE_KEY = "saferide.guardians";
const RECENT_RIDES_STORAGE_KEY = "saferide.recent_rides";

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

function mapBackendGuardian(g: any): Guardian {
  return {
    id: g._id || g.id,
    name: g.name,
    relationship: g.relationship,
    phone: g.phone,
    email: g.email || "",
    isActive: g.isActive ?? true,
  };
}

export const EmergencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const raw = localStorage.getItem("user");
      if (raw) return JSON.parse(raw) as UserProfile;
    } catch {
      /* ignore */
    }
    return null;
  });

  const [currentLocation, setCurrentLocation] = useState<LiveLocation>({
    lat: 0,
    lng: 0,
    label: "Detecting live GPS...",
    isLive: false,
  });
  const [selectedDestination, setSelectedDestination] = useState<RideDestination | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<SelectedRouteInfo | null>(null);
  const [recentRides, setRecentRides] = useState<RecentRide[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_RIDES_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as RecentRide[];
    } catch {
      /* ignore */
    }
    return [];
  });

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
      const raw = localStorage.getItem(GUARDIANS_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Guardian[];
    } catch {
      /* ignore */
    }
    return [];
  });

  const refreshLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setCurrentLocation({
        lat: 0,
        lng: 0,
        label: "Location unavailable",
        isLive: false,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const coordLabel = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;

        setCurrentLocation({
          lat,
          lng,
          label: `Live GPS (${coordLabel})`,
          isLive: true,
        });

        // Reverse geocode via Google Maps if loaded
        const googleMaps = (window as any).google?.maps;
        if (googleMaps?.Geocoder) {
          const geocoder = new googleMaps.Geocoder();
          geocoder.geocode({ location: { lat, lng } }, (results: any, status: string) => {
            if (status === "OK" && results?.[0]?.formatted_address) {
              setCurrentLocation({
                lat,
                lng,
                label: results[0].formatted_address,
                isLive: true,
              });
            }
          });
        }
      },
      () => {
        setCurrentLocation((prev) =>
          prev.isLive
            ? prev
            : {
                lat: 0,
                lng: 0,
                label: "GPS permission needed",
                isLive: false,
              }
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  useEffect(() => {
    refreshLocation();
  }, [refreshLocation]);

  // Persist guardians locally and load from backend on mount
  useEffect(() => {
    try {
      localStorage.setItem(GUARDIANS_STORAGE_KEY, JSON.stringify(guardians));
    } catch {
      /* ignore */
    }
  }, [guardians]);

  useEffect(() => {
    let active = true;
    apiGetGuardians()
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        const mapped = data.map(mapBackendGuardian).filter((g) => g.id);
        setGuardians(mapped);
      })
      .catch(() => {
        // Keep localStorage guardians when offline or backend unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const addRecentRide = useCallback((ride: RecentRide) => {
    setRecentRides((prev) => {
      const next = [ride, ...prev].slice(0, 5);
      try {
        localStorage.setItem(RECENT_RIDES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const respondingRoles = activeEmergency?.acknowledgedBy || [];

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
    setUser((prev) => {
      if (!prev) return null;
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem("user", JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const triggerEmergency = useCallback(
    (type: EmergencyType, source: "mobile" | "wearable") => {
      const newEmergency: Emergency = {
        id: `emergency-${Date.now()}`,
        type,
        status: "pending",
        triggeredAt: new Date(),
        triggeredBy: source,
        acknowledgedBy: [],
        riderName: user?.name || "Rider",
        location: currentLocation.isLive
          ? currentLocation.label
          : "Live GPS pending",
      };
      setActiveEmergency(newEmergency);
      setIsGuardianTimeout(false);
      setTimeUntilEscalation(GUARDIAN_TIMEOUT_MS);
    },
    [user, currentLocation]
  );

  const acknowledgeEmergency = useCallback(
    (role: UserRole) => {
      if (!activeEmergency) return;

      const rolesForEmergency = EMERGENCY_ROUTING[activeEmergency.type];
      if (!rolesForEmergency.includes(role)) return;

      setActiveEmergency((prev) => {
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
    },
    [activeEmergency]
  );

  const canResolve = useCallback(
    (role: UserRole): boolean => {
      if (!activeEmergency) return false;
      if (role === "rider") return false;
      if (role === PRIMARY_RESOLVER) return true;
      if (FALLBACK_RESOLVERS.includes(role)) {
        return isGuardianTimeout;
      }
      return false;
    },
    [activeEmergency, isGuardianTimeout]
  );

  const resolveEmergency = useCallback(
    (role: UserRole, isResolved: boolean): boolean => {
      if (!canResolve(role)) return false;

      if (isResolved) {
        const resolvedEmergency: Emergency = {
          ...activeEmergency!,
          status: "resolved",
          resolvedBy: role,
          resolvedAt: new Date(),
        };
        setEmergencyHistory((prev) => [...prev, resolvedEmergency]);
        setActiveEmergency(null);
        return true;
      }

      return false;
    },
    [activeEmergency, canResolve]
  );

  const cancelEmergency = useCallback(() => {
    setActiveEmergency(null);
    setIsGuardianTimeout(false);
  }, []);

  const addGuardian = useCallback(
    (guardian: Omit<Guardian, "id"> & { id?: string }) => {
      const tempId = guardian.id || `guardian-${Date.now()}`;
      const localGuardian: Guardian = { ...guardian, id: tempId };

      setGuardians((prev) => {
        if (prev.some((g) => g.id === tempId)) return prev;
        return [...prev, localGuardian];
      });

      // Only persist via API when adding a new guardian (not hydrating an existing DB record)
      if (!guardian.id) {
        apiAddGuardian({
          name: guardian.name,
          relationship: guardian.relationship,
          phone: guardian.phone,
          email: guardian.email || "",
        })
          .then((saved) => {
            const mapped = mapBackendGuardian(saved);
            setGuardians((prev) => prev.map((g) => (g.id === tempId ? mapped : g)));
          })
          .catch(() => {
            /* keep local record if backend unavailable */
          });
      }
    },
    []
  );

  const removeGuardian = useCallback((id: string) => {
    setGuardians((prev) => prev.filter((g) => g.id !== id));
    if (!id.startsWith("guardian-")) {
      apiDeleteGuardian(id).catch(() => {
        /* ignore offline failure */
      });
    }
  }, []);

  const toggleGuardianActive = useCallback(
    (id: string) => {
      const target = guardians.find((g) => g.id === id);
      const nextActive = target ? !target.isActive : true;
      setGuardians((prev) =>
        prev.map((g) => (g.id === id ? { ...g, isActive: nextActive } : g))
      );
      if (!id.startsWith("guardian-")) {
        apiUpdateGuardian(id, { isActive: nextActive }).catch(() => {
          /* ignore offline failure */
        });
      }
    },
    [guardians]
  );

  const updateGuardian = useCallback(
    (id: string, updates: Partial<Guardian>) => {
      setGuardians((prev) =>
        prev.map((g) => (g.id === id ? { ...g, ...updates } : g))
      );
      if (!id.startsWith("guardian-")) {
        apiUpdateGuardian(id, updates).catch(() => {
          /* ignore offline failure */
        });
      }
    },
    []
  );

  return (
    <EmergencyContext.Provider
      value={{
        user,
        setUser,
        updateUser,
        currentLocation,
        refreshLocation,
        selectedDestination,
        setSelectedDestination,
        selectedRoute,
        setSelectedRoute,
        recentRides,
        addRecentRide,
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
      }}
    >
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
