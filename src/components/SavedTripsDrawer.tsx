"use client";

import { Bookmark, Calendar, Trash2, X, ArrowRight } from "lucide-react";
import type { TripPlan } from "@/types/trip";

interface SavedTripsDrawerProps {
  isOpen: boolean;
  trips: TripPlan[];
  onClose: () => void;
  onSelectTrip: (trip: TripPlan) => void;
  onDeleteTrip: (tripId: string) => void;
}

export default function SavedTripsDrawer({
  isOpen,
  trips,
  onClose,
  onSelectTrip,
  onDeleteTrip,
}: SavedTripsDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/40 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <Bookmark className="h-5 w-5 text-teal-700" />
            <h2 className="text-lg font-bold text-stone-900">
              Saved Trips ({trips.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved trips"
            className="rounded-lg p-1.5 text-stone-500 transition hover:bg-stone-100 hover:text-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {trips.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-stone-200 p-6 text-center">
              <Bookmark className="h-8 w-8 text-stone-300" />
              <p className="mt-3 text-sm font-semibold text-stone-700">
                No saved trips yet
              </p>
              <p className="mt-1 text-xs text-stone-500">
                Generate a trip and click &ldquo;Save Trip&rdquo; to keep it
                here for later.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {trips.map((trip) => (
                <div
                  key={trip.id}
                  className="rounded-2xl border border-stone-200 bg-stone-50/50 p-4 transition hover:border-teal-300 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-stone-900">
                        {trip.destination}
                        {trip.country ? `, ${trip.country}` : ""}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {trip.days} days
                        </span>
                        <span>•</span>
                        <span>
                          {trip.currency === "INR" ? "₹" : `${trip.currency} `}
                          {trip.budgetAmount.toLocaleString("en-IN")}
                        </span>
                        <span>•</span>
                        <span className="capitalize">{trip.budgetTier}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteTrip(trip.id)}
                      aria-label={`Delete ${trip.destination}`}
                      className="rounded-lg p-1.5 text-stone-400 transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs text-stone-600">
                    {trip.overview}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectTrip(trip);
                      onClose();
                    }}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
                  >
                    Open Itinerary
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
