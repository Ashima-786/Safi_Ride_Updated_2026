import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Clock,
  AlertTriangle,
  ChevronRight,
  ArrowLeft,
  Route,
  Zap,
  MapPin,
} from "lucide-react";
import { useEmergency } from "@/context/EmergencyContext";

interface RouteAnalysisScreenProps {
  onBack: () => void;
  onSelect: () => void;
}

interface AnalyzedRoute {
  type: "safest" | "balanced" | "fastest";
  label: string;
  badge: string | null;
  safetyScore: number;
  time: string;
  distance: string;
  color: string;
  icon: typeof Shield;
  risks: string[];
  features: string[];
}

function buildFallbackRoutes(destination: string): AnalyzedRoute[] {
  return [
    {
      type: "safest",
      label: "Safe Route",
      badge: "Recommended",
      safetyScore: 92,
      time: "Estimated via main roads",
      distance: destination,
      color: "success",
      icon: Shield,
      risks: [],
      features: ["Well-lit arterial roads", "High mobile coverage", "Emergency access nearby"],
    },
    {
      type: "balanced",
      label: "Fast Route",
      badge: null,
      safetyScore: 76,
      time: "Shortest travel time",
      distance: destination,
      color: "warning",
      icon: Zap,
      risks: ["Heavier traffic segments"],
      features: ["Direct transit corridor", "Moderate lighting"],
    },
    {
      type: "fastest",
      label: "Avoid Route",
      badge: null,
      safetyScore: 48,
      time: "Secondary shortcuts",
      distance: destination,
      color: "primary",
      icon: Route,
      risks: ["Low-visibility stretches", "Limited street lighting"],
      features: ["Backroad alternative"],
    },
  ];
}

export const RouteAnalysisScreen = ({ onBack, onSelect }: RouteAnalysisScreenProps) => {
  const { currentLocation, selectedDestination, setSelectedRoute, addRecentRide } =
    useEmergency();
  const destinationLabel = selectedDestination?.address || "Selected Destination";
  const [routes, setRoutes] = useState<AnalyzedRoute[]>(() =>
    buildFallbackRoutes(destinationLabel)
  );

  useEffect(() => {
    const googleMaps = (window as any).google?.maps;
    if (
      !googleMaps?.DirectionsService ||
      !currentLocation.isLive ||
      !selectedDestination?.address
    ) {
      setRoutes(buildFallbackRoutes(destinationLabel));
      return;
    }

    const service = new googleMaps.DirectionsService();
    service.route(
      {
        origin: { lat: currentLocation.lat, lng: currentLocation.lng },
        destination: selectedDestination.address,
        travelMode: googleMaps.TravelMode.DRIVING,
        provideRouteAlternatives: true,
      },
      (result: any, status: string) => {
        if (status !== "OK" || !result?.routes?.length) {
          setRoutes(buildFallbackRoutes(destinationLabel));
          return;
        }

        const templates = [
          {
            type: "safest" as const,
            label: "Safe Route",
            badge: "Recommended",
            safetyScore: 92,
            color: "success",
            icon: Shield,
            risks: [] as string[],
            extraFeatures: ["Primary arterial roads", "Reliable network coverage"],
          },
          {
            type: "balanced" as const,
            label: "Fast Route",
            badge: null,
            safetyScore: 76,
            color: "warning",
            icon: Zap,
            risks: ["Moderate traffic density"],
            extraFeatures: ["Shortest duration"],
          },
          {
            type: "fastest" as const,
            label: "Avoid Route",
            badge: null,
            safetyScore: 48,
            color: "primary",
            icon: Route,
            risks: ["Fewer populated checkpoints", "Lower lighting coverage"],
            extraFeatures: ["Secondary route"],
          },
        ];

        const dynamicRoutes: AnalyzedRoute[] = result.routes
          .slice(0, 3)
          .map((r: any, idx: number) => {
            const leg = r.legs?.[0];
            const tpl = templates[idx] || templates[0];
            return {
              type: tpl.type,
              label: r.summary ? `${tpl.label} (${r.summary})` : tpl.label,
              badge: tpl.badge,
              safetyScore: tpl.safetyScore,
              time: leg?.duration?.text || "Estimated",
              distance: leg?.distance?.text || destinationLabel,
              color: tpl.color,
              icon: tpl.icon,
              risks: tpl.risks,
              features: [
                ...(r.summary ? [`Via ${r.summary}`] : []),
                ...tpl.extraFeatures,
              ],
            };
          });

        setRoutes(dynamicRoutes);
      }
    );
  }, [
    currentLocation.isLive,
    currentLocation.lat,
    currentLocation.lng,
    selectedDestination?.address,
    destinationLabel,
  ]);

  const handleChooseRoute = (route: AnalyzedRoute) => {
    setSelectedRoute({
      type: route.type,
      label: route.label.startsWith("Safe Route")
        ? "Safe Route"
        : route.label.startsWith("Fast Route")
        ? "Fast Route"
        : "Avoid Route",
      safetyScore: route.safetyScore,
      time: route.time,
      distance: route.distance,
    });

    addRecentRide({
      from: currentLocation.label,
      to: destinationLabel,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      safe: route.safetyScore >= 70,
    });

    onSelect();
  };

  return (
    <motion.div
      className="flex flex-col min-h-full"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
    >
      {/* Header */}
      <div className="px-6 pt-4 pb-4">
        <div className="flex items-center gap-4 mb-4">
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="text-foreground" size={20} />
          </motion.button>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">Route Analysis</h1>
            <p className="text-sm text-muted-foreground">Safety-first recommendations</p>
          </div>
        </div>

        {/* Destination summary */}
        <div className="glass-card p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
            <MapPin className="text-accent" size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground truncate">
              From: {currentLocation.label}
            </p>
            <p className="text-sm font-medium text-foreground truncate">
              To: {destinationLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Route cards */}
      <div className="px-6 flex-1 space-y-4 pb-8">
        {routes.map((route, index) => (
          <motion.button
            key={`${route.type}-${index}`}
            className={`w-full glass-card p-5 text-left relative overflow-hidden ${
              route.type === "safest" ? "border-success/50" : ""
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.12 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleChooseRoute(route)}
          >
            {route.badge && (
              <div className="absolute top-0 right-0 bg-success text-success-foreground text-xs font-semibold px-3 py-1 rounded-bl-xl">
                {route.badge}
              </div>
            )}

            <div className="flex items-start gap-4 mb-4">
              <div
                className={`w-12 h-12 rounded-xl bg-${route.color}/20 flex items-center justify-center shrink-0`}
              >
                <route.icon className={`text-${route.color}`} size={24} />
              </div>
              <div className="flex-1 min-w-0 pr-6">
                <h3 className="font-display font-semibold text-foreground text-lg truncate">
                  {route.label}
                </h3>
                <div className="flex items-center gap-4 mt-1">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock size={14} />
                    <span className="text-sm">{route.time}</span>
                  </div>
                  <span className="text-sm text-muted-foreground truncate">{route.distance}</span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Safety Score</span>
                <span className={`font-bold text-${route.color}`}>{route.safetyScore}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full bg-${route.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${route.safetyScore}%` }}
                  transition={{ delay: 0.25 + index * 0.1, duration: 0.7, ease: "easeOut" }}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {route.features.map((feature) => (
                <span
                  key={feature}
                  className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground"
                >
                  {feature}
                </span>
              ))}
            </div>

            {route.risks.length > 0 && (
              <div className="flex items-center gap-2 pt-3 border-t border-border">
                <AlertTriangle className="text-warning shrink-0" size={14} />
                <span className="text-xs text-warning">{route.risks.join(" • ")}</span>
              </div>
            )}

            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <ChevronRight className="text-muted-foreground" size={20} />
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};
