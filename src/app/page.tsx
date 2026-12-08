"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import Sidebar, { type NavSection } from "@/components/Sidebar";
import TripDashboard from "@/components/TripDashboard";
import TripPlannerForm from "@/components/TripPlannerForm";
import { SAMPLE_JAIPUR_TRIP } from "@/lib/sample-trip";
import type { TripPlan, TripRequestInput } from "@/types/trip";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<NavSection>("plan");
  const [activeTrip, setActiveTrip] = useState<TripPlan | null>(null);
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

  const handleUpdateBudget = (newBudget: number) => {
    if (!activeTrip) return;
    setActiveTrip({
      ...activeTrip,
      budgetAmount: newBudget,
    });
  };

  return (
    <div className="min-h-screen bg-[#edf3fb] p-3 sm:p-5 lg:p-6">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 lg:flex-row">
        {/* Left Sidebar */}
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />

        {/* Main Workspace */}
        <main className="min-w-0 flex-1 space-y-5">
          {/* Top Hero Banner */}
          <HeroBanner
            trip={activeTrip}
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

          {activeTrip ? (
            <TripDashboard
              trip={activeTrip}
              onUpdateBudget={handleUpdateBudget}
            />
          ) : (
            <TripPlannerForm
              onGenerate={handleGenerate}
              onLoadSample={handleLoadSample}
              isLoading={isLoading}
            />
          )}
        </main>
      </div>
    </div>
  );
}
