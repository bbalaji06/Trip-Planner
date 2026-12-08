"use client";

import { ArrowRight, Bookmark, Calendar, MapPin, Users } from "lucide-react";
import type { TripPlan } from "@/types/trip";

interface HeroBannerProps {
  trip: TripPlan | null;
  savedCount: number;
  onOpenSaved: () => void;
  onPlanAnother: () => void;
}

export default function HeroBanner({
  trip,
  savedCount,
  onOpenSaved,
  onPlanAnother,
}: HeroBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-r from-sky-100 via-blue-50 to-indigo-100 shadow-sm">
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-sky-200/50 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 right-24 h-36 w-36 rounded-full bg-blue-200/50 blur-2xl" />

      <div className="relative z-10 flex flex-col justify-between gap-6 p-6 sm:p-8">
        {/* Top-right Controls */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {trip ? (
                <>
                  Discover{" "}
                  <span className="font-serif italic text-blue-600">
                    {trip.destination}
                  </span>
                </>
              ) : (
                <>
                  Discover{" "}
                  <span className="font-serif italic text-blue-600">
                    India &amp; Beyond
                  </span>
                </>
              )}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-slate-600 sm:text-base">
              Your AI travel buddy, crafting the perfect trip for you ✨
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSaved}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/90 bg-white/95 px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-sm transition hover:bg-white sm:text-sm"
          >
            <Bookmark className="h-4 w-4 text-blue-600" />
            <span className="hidden sm:inline">Saved Trips</span>
            {savedCount > 0 && (
              <span className="rounded-full bg-blue-50 px-1.5 py-0.5 text-[11px] font-bold text-blue-700">
                {savedCount}
              </span>
            )}
          </button>
        </div>

        {/* Floating Summary / Action Pill Bar */}
        {trip && (
          <div className="inline-flex w-fit flex-wrap items-center gap-2 rounded-2xl border border-white/90 bg-white/95 p-2 shadow-md backdrop-blur-sm">
            <div className="flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-blue-600" />
              {trip.destination}
            </div>
            <div className="flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
              <Calendar className="h-3.5 w-3.5 text-blue-600" />
              {trip.days} {trip.days === 1 ? "Day" : "Days"}
            </div>
            <div className="flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
              <Users className="h-3.5 w-3.5 text-blue-600" />
              {trip.travelers}{" "}
              {trip.travelers === 1 ? "Traveller" : "Travellers"}
            </div>
            <button
              type="button"
              onClick={onPlanAnother}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
            >
              Plan Another Trip
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
