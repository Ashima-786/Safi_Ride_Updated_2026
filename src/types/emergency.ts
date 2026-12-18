// Emergency Types and Role-Based System

export type UserRole = "rider" | "guardian" | "police" | "ambulance";

export type EmergencyType = "crash" | "harassment" | "health";

export type EmergencyStatus = "pending" | "acknowledged" | "resolved";

// Guardian contact information
export interface Guardian {
  id: string;
  name: string;
  phone: string;
  email?: string;
  relationship: string;
  isActive: boolean;
  verified?: boolean;
}

export interface Emergency {
  id: string;
  type: EmergencyType;
  status: EmergencyStatus;
  triggeredAt: Date;
  triggeredBy: "mobile" | "wearable";
  acknowledgedBy?: UserRole[];
  resolvedBy?: UserRole;
  resolvedAt?: Date;
  riderName: string;
  location: string;
}

// Emergency routing logic - which roles receive which alerts
export const EMERGENCY_ROUTING: Record<EmergencyType, UserRole[]> = {
  crash: ["guardian", "police", "ambulance"],
  harassment: ["guardian", "police"],
  health: ["guardian", "ambulance"],
};

// Roles that can resolve emergencies (guardian is primary, others are fallback)
export const PRIMARY_RESOLVER: UserRole = "guardian";
export const FALLBACK_RESOLVERS: UserRole[] = ["police", "ambulance"];
export const GUARDIAN_TIMEOUT_MS = 60000; // 60 seconds (1 minute) before escalation

export const getEmergencyLabel = (type: EmergencyType): string => {
  switch (type) {
    case "crash": return "Crash Alert";
    case "harassment": return "Harassment Alert";
    case "health": return "Health Emergency";
  }
};

export const getEmergencyColor = (type: EmergencyType): string => {
  switch (type) {
    case "crash": return "destructive";
    case "harassment": return "warning";
    case "health": return "accent";
  }
};
