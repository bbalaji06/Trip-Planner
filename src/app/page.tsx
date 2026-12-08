"use client";

import { useState, useSyncExternalStore } from "react";
import { AlertCircle, Bookmark, Trash2 } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import SavedTripsDrawer from "@/components/SavedTripsDrawer";
import Sidebar, { type NavSection } from "@/components/Sidebar";
import TripDashboard from "@/components/TripDashboard";
import TripPlannerForm from "@/components/TripPlannerForm";
import { SAMPLE_JAIPUR_TRIP } from "@/lib/sample-trip";
import {
  deleteTrip,
  getSavedTripsServerSnapshot,
  getSavedTripsSnapshot,
  saveTrip,
  subscribeSavedTrips,
} from "@/lib/storage";
import type { TripPlan, TripRequestInput } from "@/types/trip";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<NavSection>("plan");
  const [activeTrip, setActiveTrip] = useState<TripPlan | null>(null);
  const savedTrips = useSyncExternalStore(
    subscribeSavedTrips,
    getSavedTripsSnapshot,
    getSavedTripsServerSnapshot
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async (input: TripRequestInput) => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate trip plan.");
      }
      setActiveTrip(data.trip);
      setActiveSection("plan");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadSample = () => {
    setErrorMsg(null);
    setActiveTrip(SAMPLE_JAIPUR_TRIP);
    setActiveSection("plan");
  };

  const handleToggleSave = (trip: TripPlan) => {
    const alreadySaved = savedTrips.some((t) => t.id === trip.id);
    if (alreadySaved) {
      deleteTrip(trip.id);
    } else {
      saveTrip(trip);
    }
  };

  const handleDeleteSaved = (tripId: string) => {
    deleteTrip(tripId);
  };

  const handleUpdateBudget = (newBudget: number) => {
    if (!activeTrip) return;
    const updated: TripPlan = {
      ...activeTrip,
      budgetAmount: newBudget,
    };
    setActiveTrip(updated);
    if (savedTrips.some((t) => t.id === updated.id)) {
      saveTrip(updated);
    }
  };

  const isCurrentTripSaved = activeTrip
    ? savedTrips.some((t) => t.id === activeTrip.id)
    : false;

  return (
    <div className="min-h-screen bg-[#edf3fb] p-3 sm:p-5 lg:p-6">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 lg:flex-row">
        {/* Left Sidebar */}
        <Sidebar
          activeSection={activeSection}
          savedCount={savedTrips.length}
          onSelectSection={setActiveSection}
        />

        {/* Main Workspace */}
        <main className="min-w-0 flex-1 space-y-5">
          {/* Top Hero Banner */}
          <HeroBanner
            trip={activeSection === "plan" ? activeTrip : null}
            savedCount={savedTrips.length}
            onOpenSaved={() => setIsDrawerOpen(true)}
            onPlanAnother={() => {
              setActiveTrip(null);
              setActiveSection("plan");
              setErrorMsg(null);
            }}
          />

          {errorMsg && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 shadow-xs">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{errorMsg}</span>
              </div>
              <button
                type="button"
                onClick={handleLoadSample}
                className="rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-rose-800 shadow-2xs transition hover:bg-rose-100"
              >
                Preview Jaipur Sample Trip
              </button>
            </div>
          )}

          {/* Section: Plan Trip / Active Trip Dashboard */}
          {activeSection === "plan" &&
            (activeTrip ? (
              <TripDashboard
                trip={activeTrip}
                isSaved={isCurrentTripSaved}
                onToggleSave={handleToggleSave}
                onUpdateBudget={handleUpdateBudget}
              />
            ) : (
              <TripPlannerForm
                onGenerate={handleGenerate}
                onLoadSample={handleLoadSample}
                isLoading={isLoading}
              />
            ))}

          {/* Section: Saved Trips */}
          {activeSection === "saved" && (
            <div className="rounded-3xl border border-white/80 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <Bookmark className="h-5 w-5 text-blue-600" />
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Saved Trips ({savedTrips.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTrip(null);
                    setActiveSection("plan");
                  }}
                  className="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  + Plan New Trip
                </button>
              </div>

              {savedTrips.length === 0 ? (
                <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 py-14 text-center">
                  <Bookmark className="h-9 w-9 text-slate-300" />
                  <p className="mt-3 text-sm font-bold text-slate-700">
                    No saved trips yet
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Click the heart icon on any trip overview to save it for
                    later.
                  </p>
                </div>
              ) : (
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {savedTrips.map((trip) => (
                    <div
                      key={trip.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 transition hover:border-blue-200 hover:bg-white"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-slate-900">
                              {trip.destination}
                              {trip.country ? `, ${trip.country}` : ""}
                            </h3>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {trip.days} Days &bull;{" "}
                              {trip.currency === "INR"
                                ? `₹${trip.budgetAmount.toLocaleString("en-IN")}`
                                : `${trip.currency} ${trip.budgetAmount.toLocaleString()}`}{" "}
                              &bull;{" "}
                              <span className="capitalize">
                                {trip.budgetTier}
                              </span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteSaved(trip.id)}
                            aria-label={`Delete ${trip.destination}`}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs text-slate-600">
                          {trip.overview}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTrip(trip);
                          setActiveSection("plan");
                        }}
                        className="mt-4 w-fit rounded-xl bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
                      >
                        Open Itinerary &rarr;
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      <SavedTripsDrawer
        isOpen={isDrawerOpen}
        trips={savedTrips}
        onClose={() => setIsDrawerOpen(false)}
        onSelectTrip={(trip) => {
          setErrorMsg(null);
          setActiveTrip(trip);
          setActiveSection("plan");
        }}
        onDeleteTrip={handleDeleteSaved}
      />
    </div>
  );
}
