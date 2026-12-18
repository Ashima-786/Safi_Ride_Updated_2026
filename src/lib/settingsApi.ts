import { API_ROOT } from "@/lib/apiConfig";

const API_BASE = `${API_ROOT}/api/guardians`;

// GET guardians
export async function getGuardians() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error("Failed to fetch guardians");
  return res.json();
}

// ADD guardian
export async function addGuardian(data: any) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) throw new Error(result.message);
  return result;
}

// UPDATE guardian
export async function updateGuardian(id: string, updates: any) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  const result = await res.json();

  if (!res.ok) throw new Error(result.message);
  return result;
}

// DELETE guardian
export async function deleteGuardian(id: string) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });

  const result = await res.json();

  if (!res.ok) throw new Error(result.message);
  return result;
}

// ---------- LOCAL SETTINGS (keep same) ----------

export type SafetySettings = {
  pushNotifications: boolean;
  locationSharing: boolean;
  fakeCall: boolean;
  voiceCommand: boolean;
  shakeGesture: boolean;
};

const SETTINGS_KEY = "safety_settings";
const OFFLINE_KEY = "offline_mode";

export function loadSafetySettings(): SafetySettings {
  const data = localStorage.getItem(SETTINGS_KEY);
  return data
    ? JSON.parse(data)
    : {
        pushNotifications: true,
        locationSharing: true,
        fakeCall: false,
        voiceCommand: true,
        shakeGesture: true,
      };
}

export function saveSafetySettings(settings: SafetySettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadOfflineMode(): boolean {
  const data = localStorage.getItem(OFFLINE_KEY);
  return data ? JSON.parse(data) : true;
}

export function updateOfflineMode(value: boolean) {
  localStorage.setItem(OFFLINE_KEY, JSON.stringify(value));
}

// optional
export function persistGuardians() {
  // no-op now since backend handles it
}