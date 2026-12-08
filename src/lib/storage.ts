import type { TripPlan } from "@/types/trip";

const STORAGE_KEY = "ai_travel_planner_saved_trips_v1";
const EMPTY_TRIPS: TripPlan[] = [];

let cachedRaw: string | null = null;
let cachedTrips: TripPlan[] = EMPTY_TRIPS;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

export function subscribeSavedTrips(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => {
    listeners.delete(listener);
  };
}

export function getSavedTripsSnapshot(): TripPlan[] {
  if (typeof window === "undefined") return EMPTY_TRIPS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedTrips;
    cachedRaw = raw;
    if (!raw) {
      cachedTrips = EMPTY_TRIPS;
      return cachedTrips;
    }
    const parsed = JSON.parse(raw);
    cachedTrips = Array.isArray(parsed) ? parsed : EMPTY_TRIPS;
    return cachedTrips;
  } catch {
    return EMPTY_TRIPS;
  }
}

export function getSavedTripsServerSnapshot(): TripPlan[] {
  return EMPTY_TRIPS;
}

export function saveTrip(trip: TripPlan): void {
  const existing = getSavedTripsSnapshot();
  const filtered = existing.filter((item) => item.id !== trip.id);
  const updated = [trip, ...filtered];
  if (typeof window !== "undefined") {
    const serialized = JSON.stringify(updated);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedTrips = updated;
    notifyListeners();
  }
}

export function deleteTrip(tripId: string): void {
  const existing = getSavedTripsSnapshot();
  const updated = existing.filter((item) => item.id !== tripId);
  if (typeof window !== "undefined") {
    const serialized = JSON.stringify(updated);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedTrips = updated;
    notifyListeners();
  }
}
