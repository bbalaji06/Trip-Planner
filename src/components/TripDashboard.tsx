"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  Heart,
  Lightbulb,
  Map as MapIcon,
  MapPin,
  Pencil,
  Ticket,
  Utensils,
  Wallet,
} from "lucide-react";
import type { Coordinates, TripPlan } from "@/types/trip";
import TripMap, { type MapMarkerItem } from "./TripMap";

interface TripDashboardProps {
  trip: TripPlan;
  isSaved: boolean;
  onToggleSave: (trip: TripPlan) => void;
  onUpdateBudget: (newBudget: number) => void;
}

type ActiveTab = "overview" | "itinerary" | "places" | "restaurants";

function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${Math.round(amount).toLocaleString("en-IN")}`;
  }
}

export default function TripDashboard({
  trip,
  isSaved,
  onToggleSave,
  onUpdateBudget,
}: TripDashboardProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [selectedDay, setSelectedDay] = useState<number | "all">(
    trip.itinerary[0]?.dayNumber ?? "all"
  );
  const [focusedCoordinates, setFocusedCoordinates] =
    useState<Coordinates | null>(null);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [budgetDraft, setBudgetDraft] = useState(String(trip.budgetAmount));

  const mapMarkers: MapMarkerItem[] = useMemo(() => {
    if (activeTab === "places") {
      return trip.placesToVisit.map((p) => ({
        id: p.id,
        title: p.name,
        subtitle: `${p.category} • ${p.duration}`,
        category: "place",
        coordinates: p.coordinates,
      }));
    }

    if (activeTab === "restaurants") {
      return trip.restaurants.map((r) => ({
        id: r.id,
        title: r.name,
        subtitle: `${r.cuisine} (${r.priceLevel}) • ${r.signatureDish}`,
        category: "restaurant",
        coordinates: r.coordinates,
      }));
    }

    if (activeTab === "overview") {
      return trip.placesToVisit.slice(0, 6).map((p, idx) => ({
        id: p.id,
        title: p.name,
        subtitle: `${p.category} • ${p.duration}`,
        category: "place",
        coordinates: p.coordinates,
        label: String(idx + 1),
      }));
    }

    const daysToShow =
      selectedDay === "all"
        ? trip.itinerary
        : trip.itinerary.filter((d) => d.dayNumber === selectedDay);

    const markers: MapMarkerItem[] = [];
    daysToShow.forEach((day) => {
      day.activities.forEach((act, index) => {
        markers.push({
          id: `day_${day.dayNumber}_${index}`,
          title: act.locationName || act.title,
          subtitle: `Day ${day.dayNumber} • ${act.timeSlot} — ${act.title}`,
          category: act.type === "food" ? "restaurant" : "activity",
          coordinates: act.coordinates,
          label: selectedDay === "all" ? `${day.dayNumber}` : `${index + 1}`,
        });
      });
    });
    return markers;
  }, [activeTab, selectedDay, trip]);

  const budgetPercent = Math.min(
    Math.round(
      (trip.budgetBreakdown.totalEstimated / Math.max(trip.budgetAmount, 1)) *
        100
    ),
    100
  );
  const isOverBudget =
    trip.budgetBreakdown.totalEstimated > trip.budgetAmount;

  const handleSaveBudget = () => {
    const parsed = Number(budgetDraft);
    if (Number.isFinite(parsed) && parsed >= 500) {
      onUpdateBudget(parsed);
    }
    setIsEditingBudget(false);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Column: Tabs + Content */}
      <div className="space-y-6 lg:col-span-8">
        {/* Tabs + Main Panel */}
        <div className="rounded-3xl border border-white/80 bg-white p-5 shadow-sm sm:p-6">
          {/* Tab Bar */}
          <div className="flex flex-wrap items-center gap-1 border-b border-slate-100 pb-3 sm:gap-2">
            {[
              { id: "overview" as const, label: "Overview", icon: MapIcon },
              {
                id: "itinerary" as const,
                label: `Itinerary (${trip.itinerary.length}d)`,
                icon: CalendarDays,
              },
              {
                id: "places" as const,
                label: `Places (${trip.placesToVisit.length})`,
                icon: Compass,
              },
              {
                id: "restaurants" as const,
                label: `Restaurants (${trip.restaurants.length})`,
                icon: Utensils,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-blue-50/80 text-blue-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      active ? "text-blue-600" : "text-slate-400"
                    }`}
                  />
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-3 h-0.5 rounded-full bg-blue-600" />
                  )}
                </button>
              );
            })}
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="mt-6 space-y-5">
              {/* Destination Intro + Scenic Card */}
              <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12">
                <div className="md:col-span-7">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                      {trip.destination}
                    </h2>
                    {trip.tripScope && (
                      <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                        {trip.tripScope === "domestic"
                          ? "India"
                          : "International"}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {trip.overview}
                  </p>
                </div>

                <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 p-4 md:col-span-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-blue-700 shadow-2xs">
                      {trip.country || "Destination"}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(trip)}
                      aria-label={isSaved ? "Remove from saved trips" : "Save trip"}
                      className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition ${
                        isSaved
                          ? "bg-rose-500 text-white"
                          : "bg-white/95 text-slate-600 hover:text-rose-500"
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                      />
                    </button>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-600">
                      {trip.days} Days &bull; {trip.placesToVisit.length} Places &bull;{" "}
                      {trip.restaurants.length} Dining Spots
                    </p>
                  </div>
                </div>
              </div>

              {/* Two Tip Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50/90 to-orange-50/40 p-4">
                  <div className="flex items-center gap-2 text-amber-800">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <Lightbulb className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-bold">
                      Travel &amp; Season Tip
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-amber-900/80">
                    {trip.bestSeasonTip}
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50/90 to-blue-50/50 p-4">
                  <div className="flex items-center gap-2 text-blue-800">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-sky-100 text-blue-700">
                      <Compass className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-bold">Getting Around</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-blue-900/80">
                    {trip.localTransitTip}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ITINERARY TAB */}
          {activeTab === "itinerary" && (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedDay("all")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedDay === "all"
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  All Days
                </button>
                {trip.itinerary.map((day) => (
                  <button
                    key={day.dayNumber}
                    type="button"
                    onClick={() => setSelectedDay(day.dayNumber)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      selectedDay === day.dayNumber
                        ? "bg-blue-600 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    Day {day.dayNumber}
                  </button>
                ))}
              </div>

              {(selectedDay === "all"
                ? trip.itinerary
                : trip.itinerary.filter((d) => d.dayNumber === selectedDay)
              ).map((day) => (
                <div
                  key={day.dayNumber}
                  className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4"
                >
                  <div className="border-b border-slate-200/70 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Day {day.dayNumber}
                    </span>
                    <h3 className="mt-0.5 text-base font-bold text-slate-900">
                      {day.theme}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{day.summary}</p>
                  </div>

                  <div className="mt-3 space-y-3">
                    {day.activities.map((act, idx) => (
                      <div
                        key={`${day.dayNumber}_${idx}`}
                        className="flex gap-3 rounded-2xl border border-slate-200/70 bg-white p-3.5 transition hover:border-blue-200"
                      >
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                          {idx + 1}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                              <Clock className="h-3.5 w-3.5" />
                              {act.timeSlot}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                              {act.estimatedCost > 0
                                ? formatMoney(act.estimatedCost, trip.currency)
                                : "Free"}
                            </span>
                          </div>
                          <h4 className="mt-1 font-bold text-slate-900">
                            {act.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {act.description}
                          </p>
                          {act.tips && (
                            <p className="mt-1.5 text-xs font-medium text-amber-700">
                              Tip: {act.tips}
                            </p>
                          )}
                          <div className="mt-2.5 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setFocusedCoordinates(act.coordinates)
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                            >
                              <MapPin className="h-3.5 w-3.5" />
                              Locate on Map
                            </button>
                            <a
                              href={`https://www.google.com/maps/search/?api=1&query=${act.coordinates.lat},${act.coordinates.lng}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800"
                            >
                              Open in Google Maps
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PLACES TAB */}
          {activeTab === "places" && (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {trip.placesToVisit.map((place) => (
                <div
                  key={place.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/40 p-4 transition hover:bg-white"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                        {place.category}
                      </span>
                      <span className="text-xs font-bold text-slate-800">
                        {place.estimatedCost > 0
                          ? formatMoney(place.estimatedCost, trip.currency)
                          : "Free"}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-bold text-slate-900">
                      {place.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {place.description}
                    </p>
                    <div className="mt-3 space-y-1 text-xs text-slate-500">
                      <p>Duration: {place.duration}</p>
                      <p>Best time: {place.bestTime}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/60 pt-3">
                    <button
                      type="button"
                      onClick={() => setFocusedCoordinates(place.coordinates)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Locate on Map
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${place.name} ${trip.destination}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800"
                    >
                      Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* RESTAURANTS TAB */}
          {activeTab === "restaurants" && (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {trip.restaurants.map((rest) => (
                <div
                  key={rest.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/40 p-4 transition hover:bg-white"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        {rest.cuisine}
                      </span>
                      <span className="text-xs font-bold text-slate-800">
                        {rest.priceLevel} •{" "}
                        {formatMoney(
                          rest.estimatedCostPerPerson,
                          trip.currency
                        )}
                        /person
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-bold text-slate-900">
                      {rest.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-blue-700">
                      Must try: {rest.signatureDish}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {rest.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/60 pt-3">
                    <button
                      type="button"
                      onClick={() => setFocusedCoordinates(rest.coordinates)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Locate on Map
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${rest.name} ${trip.destination}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800"
                    >
                      Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Preview Card on Overview: Your Trip Plan */}
        {activeTab === "overview" && (
          <div className="rounded-3xl border border-white/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  Your Trip Plan
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedDay("all");
                  setActiveTab("itinerary");
                }}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                View Full Itinerary &rarr;
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {trip.itinerary.map((day) => {
                const firstStop = day.activities[0];
                return (
                  <button
                    key={day.dayNumber}
                    type="button"
                    onClick={() => {
                      setSelectedDay(day.dayNumber);
                      setActiveTab("itinerary");
                    }}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5 text-left transition hover:border-blue-200 hover:bg-blue-50/30"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shadow-2xs">
                        {day.dayNumber}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Day {day.dayNumber}
                        </div>
                        <div className="truncate text-sm font-bold text-slate-900">
                          {day.theme}
                        </div>
                        {firstStop && (
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3 text-slate-400" />
                              {day.activities.length} stops
                            </span>
                            <span className="inline-flex items-center gap-1 truncate">
                              <MapPin className="h-3 w-3 text-blue-500" />
                              {firstStop.locationName}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Budget Breakdown + Google Map */}
      <div className="space-y-6 lg:col-span-4">
        {/* Budget Breakdown Card */}
        <div className="rounded-3xl border border-white/80 bg-gradient-to-b from-emerald-50/80 via-white to-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Wallet className="h-4 w-4 text-emerald-600" />
              Budget Breakdown
            </h2>
            {isEditingBudget ? (
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min={500}
                  step={500}
                  value={budgetDraft}
                  onChange={(e) => setBudgetDraft(e.target.value)}
                  className="w-24 rounded-lg border border-emerald-300 bg-white px-2 py-1 text-xs font-semibold text-slate-800 outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveBudget}
                  className="rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700"
                  aria-label="Apply budget"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setBudgetDraft(String(trip.budgetAmount));
                  setIsEditingBudget(true);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-700 shadow-2xs transition hover:bg-emerald-50"
              >
                <Pencil className="h-3 w-3" />
                Edit Budget
              </button>
            )}
          </div>

          <div className="mt-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                {formatMoney(trip.budgetBreakdown.totalEstimated, trip.currency)}
              </span>
              <span className="text-xs font-medium text-slate-500">
                of {formatMoney(trip.budgetAmount, trip.currency)} target
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-emerald-100">
              <div
                className={`h-full rounded-full transition-all ${
                  isOverBudget ? "bg-rose-500" : "bg-emerald-600"
                }`}
                style={{ width: `${budgetPercent}%` }}
              />
            </div>
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-2 text-slate-600">
                <BedDouble className="h-4 w-4 text-slate-400" />
                Accommodation
              </dt>
              <dd className="font-bold text-slate-900">
                {formatMoney(trip.budgetBreakdown.accommodation, trip.currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-2 text-slate-600">
                <Utensils className="h-4 w-4 text-slate-400" />
                Food &amp; Dining
              </dt>
              <dd className="font-bold text-slate-900">
                {formatMoney(trip.budgetBreakdown.food, trip.currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-2 text-slate-600">
                <Ticket className="h-4 w-4 text-slate-400" />
                Activities &amp; Tickets
              </dt>
              <dd className="font-bold text-slate-900">
                {formatMoney(trip.budgetBreakdown.activities, trip.currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-2 text-slate-600">
                <Car className="h-4 w-4 text-slate-400" />
                Local Transport
              </dt>
              <dd className="font-bold text-slate-900">
                {formatMoney(
                  trip.budgetBreakdown.localTransport,
                  trip.currency
                )}
              </dd>
            </div>
          </dl>
        </div>

        {/* Google Map Card */}
        <TripMap
          trip={trip}
          markers={mapMarkers}
          focusedCoordinates={focusedCoordinates}
          showRoutePolyline={
            activeTab === "itinerary" && selectedDay !== "all"
          }
        />
      </div>
    </div>
  );
}
