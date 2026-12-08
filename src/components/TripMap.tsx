"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import type { Coordinates, TripPlan } from "@/types/trip";

export interface MapMarkerItem {
  id: string;
  title: string;
  subtitle: string;
  category: "place" | "restaurant" | "activity";
  coordinates: Coordinates;
  label?: string;
}

interface TripMapProps {
  trip: TripPlan;
  markers: MapMarkerItem[];
  focusedCoordinates?: Coordinates | null;
  showRoutePolyline?: boolean;
}

declare global {
  interface Window {
    __googleMapsPromise?: Promise<typeof google>;
  }
}

function loadGoogleMaps(apiKey: string): Promise<typeof google> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Window unavailable"));
  }
  if (window.google?.maps) {
    return Promise.resolve(window.google);
  }
  if (window.__googleMapsPromise) {
    return window.__googleMapsPromise;
  }

  window.__googleMapsPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey
    )}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.google?.maps) {
        resolve(window.google);
      } else {
        reject(new Error("Google Maps failed to initialize."));
      }
    };
    script.onerror = () => {
      window.__googleMapsPromise = undefined;
      reject(new Error("Failed to load Google Maps script."));
    };
    document.head.appendChild(script);
  });

  return window.__googleMapsPromise;
}

export default function TripMap({
  trip,
  markers,
  focusedCoordinates,
  showRoutePolyline = false,
}: TripMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
  const isKeyConfigured =
    Boolean(apiKey) && apiKey !== "your_google_maps_api_key_here";

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markerInstancesRef = useRef<google.maps.Marker[]>([]);
  const polylineRef = useRef<google.maps.Polyline | null>(null);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);

  const [mapError, setMapError] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (!isKeyConfigured || !mapContainerRef.current) return;

    let cancelled = false;

    loadGoogleMaps(apiKey)
      .then((g) => {
        if (cancelled || !mapContainerRef.current) return;

        if (!mapInstanceRef.current) {
          mapInstanceRef.current = new g.maps.Map(mapContainerRef.current, {
            center: trip.centerCoordinates,
            zoom: 12,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: true,
          });
          infoWindowRef.current = new g.maps.InfoWindow();
        }
        setMapError(null);
        setMapReady(true);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setMapError(
            err instanceof Error
              ? err.message
              : "Could not load Google Maps."
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey, isKeyConfigured, trip.centerCoordinates]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const g = typeof window !== "undefined" ? window.google : undefined;
    if (!mapReady || !map || !g?.maps) return;

    markerInstancesRef.current.forEach((m) => m.setMap(null));
    markerInstancesRef.current = [];
    if (polylineRef.current) {
      polylineRef.current.setMap(null);
      polylineRef.current = null;
    }

    const bounds = new g.maps.LatLngBounds();
    const validMarkers = markers.filter(
      (m) =>
        Number.isFinite(m.coordinates?.lat) &&
        Number.isFinite(m.coordinates?.lng)
    );

    validMarkers.forEach((item) => {
      const color =
        item.category === "restaurant"
          ? "#d97706"
          : item.category === "activity"
          ? "#0f766e"
          : "#2563eb";

      const marker = new g.maps.Marker({
        position: item.coordinates,
        map,
        title: item.title,
        label: item.label
          ? { text: item.label, color: "#ffffff", fontWeight: "700", fontSize: "12px" }
          : undefined,
        icon: {
          path: g.maps.SymbolPath.CIRCLE,
          scale: item.label ? 12 : 9,
          fillColor: color,
          fillOpacity: 0.95,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        },
      });

      marker.addListener("click", () => {
        if (!infoWindowRef.current) return;
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${item.coordinates.lat},${item.coordinates.lng}`;
        const container = document.createElement("div");
        container.style.maxWidth = "220px";
        container.style.fontFamily = "system-ui, sans-serif";

        const titleEl = document.createElement("div");
        titleEl.style.fontWeight = "700";
        titleEl.style.fontSize = "14px";
        titleEl.style.color = "#0f172a";
        titleEl.textContent = item.title;

        const subEl = document.createElement("div");
        subEl.style.fontSize = "12px";
        subEl.style.color = "#475569";
        subEl.style.marginTop = "4px";
        subEl.textContent = item.subtitle;

        const linkEl = document.createElement("a");
        linkEl.href = mapsUrl;
        linkEl.target = "_blank";
        linkEl.rel = "noopener noreferrer";
        linkEl.style.display = "inline-block";
        linkEl.style.marginTop = "6px";
        linkEl.style.fontSize = "12px";
        linkEl.style.fontWeight = "600";
        linkEl.style.color = "#0f766e";
        linkEl.textContent = "Open in Google Maps →";

        container.appendChild(titleEl);
        container.appendChild(subEl);
        container.appendChild(linkEl);

        infoWindowRef.current.setContent(container);
        infoWindowRef.current.open(map, marker);
      });

      markerInstancesRef.current.push(marker);
      bounds.extend(item.coordinates);
    });

    if (showRoutePolyline && validMarkers.length > 1) {
      polylineRef.current = new g.maps.Polyline({
        path: validMarkers.map((m) => m.coordinates),
        geodesic: true,
        strokeColor: "#0f766e",
        strokeOpacity: 0.75,
        strokeWeight: 3,
      });
      polylineRef.current.setMap(map);
    }

    if (validMarkers.length > 1) {
      map.fitBounds(bounds, 48);
    } else if (validMarkers.length === 1) {
      map.setCenter(validMarkers[0].coordinates);
      map.setZoom(14);
    } else {
      map.setCenter(trip.centerCoordinates);
      map.setZoom(12);
    }
  }, [mapReady, markers, showRoutePolyline, trip.centerCoordinates]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!mapReady || !map || !focusedCoordinates) return;
    map.panTo(focusedCoordinates);
    map.setZoom(15);
  }, [focusedCoordinates, mapReady]);

  if (!isKeyConfigured || mapError) {
    const destinationQuery = encodeURIComponent(
      `${trip.destination} ${trip.country}`.trim()
    );
    return (
      <div className="relative flex h-[320px] flex-col justify-between overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-sky-50 via-white to-teal-50/60 p-5 shadow-sm">
        <div>
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-blue-700">
              <MapPin className="h-4 w-4" />
              <h3 className="text-sm font-bold">
                {trip.destination} Map Pins
              </h3>
            </div>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-500 shadow-2xs">
              {markers.length} stops
            </span>
          </div>
          <p className="text-xs text-slate-500">
            {mapError
              ? mapError
              : "Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in .env.local for the live embedded map."}
          </p>
          <div className="mt-3 max-h-40 space-y-1.5 overflow-y-auto pr-1">
            {markers.slice(0, 6).map((item) => (
              <a
                key={item.id}
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${item.title} ${trip.destination}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-white/90 px-3 py-2 text-xs transition hover:border-blue-300 hover:bg-blue-50/40"
              >
                <div className="min-w-0 pr-2">
                  <p className="truncate font-semibold text-slate-800">
                    {item.label ? `${item.label}. ` : ""}
                    {item.title}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {item.subtitle}
                  </p>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-blue-600" />
              </a>
            ))}
          </div>
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${destinationQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
        >
          <Navigation className="h-3.5 w-3.5 text-blue-600" />
          View on Google Maps ↗
        </a>
      </div>
    );
  }

  const destinationQuery = encodeURIComponent(
    `${trip.destination} ${trip.country}`.trim()
  );

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white shadow-sm">
      <div ref={mapContainerRef} className="h-[320px] w-full" />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${destinationQuery}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-11 left-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-md backdrop-blur-xs transition hover:bg-white"
      >
        <MapPin className="h-3.5 w-3.5 text-blue-600" />
        View on Google Maps ↗
      </a>
      <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 bg-white px-4 py-2 text-[11px] font-medium text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          Places
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-600" />
          Restaurants
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-teal-700" />
          Itinerary
        </span>
      </div>
    </div>
  );
}
