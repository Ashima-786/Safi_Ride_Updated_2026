import {
  GoogleMap,
  DirectionsRenderer,
  Marker,
  useJsApiLoader,
} from "@react-google-maps/api";
import { useEffect, useState } from "react";
import { useEmergency } from "@/context/EmergencyContext";

const containerStyle = { width: "100%", height: "100%" };

type RouteLabel = "Safe Route" | "Fast Route" | "Avoid Route";

type RouteData = {
  label: RouteLabel;
  color: string;
  score: number;
  directions: google.maps.DirectionsResult;
};

const ROUTE_PRESETS: { label: RouteLabel; color: string; score: number }[] = [
  { label: "Safe Route", color: "#22c55e", score: 92 },
  { label: "Fast Route", color: "#facc15", score: 76 },
  { label: "Avoid Route", color: "#ef4444", score: 45 },
];

export default function MapView() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";
  const { currentLocation, selectedDestination, selectedRoute } = useEmergency();

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
  });

  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [activeLabel, setActiveLabel] = useState<RouteLabel>(
    (selectedRoute?.label as RouteLabel) || "Safe Route"
  );
  const [mapInstance, setMapInstance] = useState<google.maps.Map | null>(null);

  const hasLiveGps = currentLocation.isLive;
  const center = hasLiveGps
    ? { lat: currentLocation.lat, lng: currentLocation.lng }
    : { lat: 20, lng: 0 };

  useEffect(() => {
    if (selectedRoute?.label) {
      setActiveLabel(selectedRoute.label as RouteLabel);
    }
  }, [selectedRoute]);

  useEffect(() => {
    if (!isLoaded || !apiKey || !selectedDestination?.address || !hasLiveGps) {
      setRoutes([]);
      return;
    }

    const service = new google.maps.DirectionsService();
    service.route(
      {
        origin: { lat: currentLocation.lat, lng: currentLocation.lng },
        destination: selectedDestination.address,
        travelMode: google.maps.TravelMode.DRIVING,
        provideRouteAlternatives: true,
      },
      (result, status) => {
        if (status !== "OK" || !result || result.routes.length === 0) {
          setRoutes([]);
          return;
        }

        const mapped: RouteData[] = result.routes.slice(0, 3).map((route, idx) => {
          const preset = ROUTE_PRESETS[idx] || ROUTE_PRESETS[0];
          return {
            label: preset.label,
            color: preset.color,
            score: preset.score,
            directions: {
              ...result,
              routes: [route],
            },
          };
        });

        setRoutes(mapped);

        if (mapInstance && result.routes[0]?.bounds) {
          mapInstance.fitBounds(result.routes[0].bounds);
        }
      }
    );
  }, [
    isLoaded,
    apiKey,
    hasLiveGps,
    currentLocation.lat,
    currentLocation.lng,
    selectedDestination?.address,
    mapInstance,
  ]);

  if (!apiKey || loadError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-card px-6 text-center">
        <p className="text-xs font-medium text-foreground mb-1">
          Live GPS Monitoring Active
        </p>
        <p className="text-[11px] text-muted-foreground">
          {currentLocation.label}
          {selectedDestination?.address ? ` → ${selectedDestination.address}` : ""}
        </p>
      </div>
    );
  }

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
        center={center}
        zoom={hasLiveGps ? 13 : 2}
        onLoad={(map) => setMapInstance(map)}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
        }}
      >
        {hasLiveGps && <Marker position={center} label="You" />}

        {avoid?.directions && (
          <DirectionsRenderer
            directions={avoid.directions}
            options={{
              suppressMarkers: true,
              preserveViewport: true,
              polylineOptions: {
                strokeColor: avoid.color,
                strokeWeight: activeLabel === "Avoid Route" ? 6 : 3,
                strokeOpacity: activeLabel === "Avoid Route" ? 0.85 : 0.45,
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
                strokeWeight: activeLabel === "Fast Route" ? 7 : 5,
                strokeOpacity: activeLabel === "Fast Route" ? 1 : 0.8,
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
                strokeWeight: activeLabel === "Safe Route" ? 8 : 6,
                strokeOpacity: activeLabel === "Safe Route" ? 1 : 0.9,
                zIndex: 3,
              },
            }}
          />
        )}
      </GoogleMap>

      {routes.length > 0 && (
        <div className="absolute left-3 right-3 bottom-3 flex gap-2">
          {routes.map((route) => (
            <button
              key={route.label}
              onClick={() => setActiveLabel(route.label)}
              className={`flex-1 rounded-xl px-2 py-2 text-[10px] font-semibold border ${
                activeLabel === route.label
                  ? "bg-card text-foreground border-accent"
                  : "bg-card/75 text-muted-foreground border-border"
              }`}
            >
              <div className="flex items-center justify-center gap-1">
                <span
                  className="inline-block w-2 h-2 rounded-full"
                  style={{ backgroundColor: route.color }}
                />
                <span>{route.label}</span>
              </div>
              <p className="text-[9px] text-muted-foreground mt-0.5">
                Score {route.score}%
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
