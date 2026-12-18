export type SafeRideRoute = {
  id: "safe" | "fast" | "avoid";
  label: "Safe Route" | "Fast Route" | "Avoid Route";
  color: string;
  strokeWeight: number;
  score: number;
  distance: string;
  time: string;
  path: string[];
  roadTypes: string[];
  riskFactors: string[];
  reason: string;
  waypoints: { lat: number; lng: number }[];
};

export const routesData: SafeRideRoute[] = [
  {
    id: "safe",
    label: "Safe Route",
    color: "#22c55e",
    strokeWeight: 8,
    score: 87,
    distance: "230 km",
    time: "4 hrs 30 min",
    path: [
      "Krishnan Koil",
      "Rajapalayam",
      "Virudhunagar",
      "Madurai",
      "Dindigul",
      "Palani",
      "Pollachi",
      "Coimbatore",
    ],
    roadTypes: ["NH 44", "NH 544", "Major town roads"],
    riskFactors: ["Slightly longer route", "Moderate highway traffic"],
    reason:
      "Recommended safer corridor through populated towns with better access to hospitals, petrol bunks, police support, and mobile connectivity.",
    waypoints: [
      { lat: 9.4516, lng: 77.5544 }, // Rajapalayam
      { lat: 9.9252, lng: 78.1198 }, // Madurai
      { lat: 10.3673, lng: 77.9803 }, // Dindigul
      { lat: 10.4500, lng: 77.5161 }, // Palani
      { lat: 10.6600, lng: 77.0100 }, // Pollachi
    ],
  },
  {
    id: "fast",
    label: "Fast Route",
    color: "#facc15",
    strokeWeight: 6,
    score: 68,
    distance: "212 km",
    time: "3 hrs 50 min",
    path: [
      "Krishnan Koil",
      "Virudhunagar",
      "Madurai Bypass",
      "Dindigul",
      "Palani",
      "Pollachi",
      "Coimbatore",
    ],
    roadTypes: ["NH 44", "NH 85", "NH 544"],
    riskFactors: [
      "High-speed highway traffic",
      "Truck movement near Madurai bypass",
      "Night visibility concern",
    ],
    reason:
      "Fastest practical route with reduced travel time, but it includes highway traffic and requires caution during night travel.",
    waypoints: [
      { lat: 9.5851, lng: 77.9579 }, // Virudhunagar
      { lat: 9.9252, lng: 78.1198 }, // Madurai
      { lat: 10.3673, lng: 77.9803 }, // Dindigul
      { lat: 10.4500, lng: 77.5161 }, // Palani
    ],
  },
  {
    id: "avoid",
    label: "Avoid Route",
    color: "#ef4444",
    strokeWeight: 4,
    score: 28,
    distance: "198 km",
    time: "4 hrs 10 min",
    path: [
      "Krishnan Koil",
      "Watrap",
      "Bodinayakanur",
      "Udumalpet",
      "Coimbatore",
    ],
    roadTypes: ["Forest road", "SH roads", "Local roads"],
    riskFactors: [
      "Isolated stretch",
      "Weak mobile signal",
      "Poor lighting",
      "Accident-prone curves",
      "Limited emergency support",
    ],
    reason:
      "Risk-prone alternative due to isolated stretches, weak network coverage, poor lighting, and reduced emergency accessibility.",
    waypoints: [
      { lat: 9.6355, lng: 77.6330 }, // Watrap
      { lat: 10.0100, lng: 77.3500 }, // Bodinayakanur
      { lat: 10.5855, lng: 77.2513 }, // Udumalpet
    ],
  },
];