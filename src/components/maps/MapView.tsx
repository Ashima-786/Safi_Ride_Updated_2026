import {
  GoogleMap,
  DirectionsRenderer,
  Marker,
  useJsApiLoader,
} from "@react-google-maps/api";
import { useEffect, useState } from "react";

const containerStyle = { width: "100%", height: "100%" };

const coimbatore = { lat: 11.0168, lng: 76.9558 };

// Used only if browser GPS fails
const fallbackLocation = { lat: 9.5209, lng: 77.6333 };

type RouteData = {
  label: "Safe Route" | "Fast Route" | "Avoid Route";
  color: string;
  score: number;
  reason: string;
  directions: google.maps.DirectionsResult | null;
};

export default function MapView() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  const [currentLocation, setCurrentLocation] = useState(fallbackLocation);
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [selectedRoute, setSelectedRoute] =
    useState<"Safe Route" | "Fast Route" | "Avoid Route">("Safe Route");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        console.log("GPS permission denied. Using fallback location.");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    );
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const service = new google.maps.DirectionsService();

    const routeConfigs = [
  {
    label: "Safe Route" as const,
    color: "#22c55e",
    score: 87,
    reason: "Safer route via better-connected highway corridor",
    waypoints: [
      { location: { lat: 10.3673, lng: 77.9803 }, stopover: false }, // Dindigul only
    ],
  },
  {
    label: "Fast Route" as const,
    color: "#facc15",
    score: 68,
    reason: "Fastest route selected by Google",
    waypoints: [], // 🔥 let Google decide
  },
  {
    label: "Avoid Route" as const,
    color: "#ef4444",
    score: 28,
    reason: "Forest/ghat risk zone",
    waypoints: [
      { location: { lat: 10.0100, lng: 77.3500 }, stopover: false }, // Bodinayakanur
    ],
  },
];

    Promise.all(
      routeConfigs.map(
        (config) =>
          new Promise<RouteData>((resolve) => {
            service.route(
              {
                origin: currentLocation, // ✅ LIVE LOCATION START
                destination: coimbatore,
                travelMode: google.maps.TravelMode.DRIVING,
                waypoints: config.waypoints,
              },
              (result, status) => {
                resolve({
                  label: config.label,
                  color: config.color,
                  score: config.score,
                  reason: config.reason,
                  directions: status === "OK" && result ? result : null,
                });
              }
            );
          })
      )
    ).then((data) => {
      setRoutes(data.filter((route) => route.directions));
    });
  }, [isLoaded, currentLocation]);

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-card text-xs text-muted-foreground">
        Loading map...
      </div>
    );
  }

  const safe = routes.find((r) => r.label === "Safe Route");
  const fast = routes.find((r) => r.label === "Fast Route");
  const avoid = routes.find((r) => r.label === "Avoid Route");

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={currentLocation}
        zoom={8}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
        }}
      >
        <Marker position={currentLocation} label="You" />
        <Marker position={coimbatore} label="CBE" />

        {avoid?.directions && (
          <DirectionsRenderer
            directions={avoid.directions}
            options={{
              suppressMarkers: true,
              preserveViewport: true,
              polylineOptions: {
                strokeColor: avoid.color,
                strokeWeight: selectedRoute === "Avoid Route" ? 5 : 3,
                strokeOpacity: selectedRoute === "Avoid Route" ? 0.75 : 0.45,
                zIndex: 1,
              },
            }}
          />
        )}

        {fast?.directions && (
          <DirectionsRenderer
            directions={fast.directions}
            options={{
              suppressMarkers: true,
              preserveViewport: true,
              polylineOptions: {
                strokeColor: fast.color,
                strokeWeight: selectedRoute === "Fast Route" ? 7 : 5,
                strokeOpacity: selectedRoute === "Fast Route" ? 1 : 0.85,
                zIndex: 2,
              },
            }}
          />
        )}

        {safe?.directions && (
          <DirectionsRenderer
            directions={safe.directions}
            options={{
              suppressMarkers: true,
              preserveViewport: true,
              polylineOptions: {
                strokeColor: safe.color,
                strokeWeight: selectedRoute === "Safe Route" ? 8 : 6,
                strokeOpacity: selectedRoute === "Safe Route" ? 1 : 0.9,
                zIndex: 3,
              },
            }}
          />
        )}
      </GoogleMap>

      <div className="absolute left-3 right-3 bottom-3 flex gap-2">
        {routes.map((route) => (
          <button
            key={route.label}
            onClick={() => setSelectedRoute(route.label)}
            className={`flex-1 rounded-xl px-2 py-2 text-[10px] font-semibold border ${
              selectedRoute === route.label
                ? "bg-card text-foreground border-accent"
                : "bg-card/75 text-muted-foreground border-border"
            }`}
          >
            <div className="flex items-center justify-center gap-1">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: route.color }}
              />
              <span>{route.label}</span>
            </div>
            <p className="text-[9px] mt-1">Score {route.score}%</p>
          </button>
        ))}
      </div>
    </div>
  );
}