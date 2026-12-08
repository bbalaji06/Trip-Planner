"use client";

import { useState } from "react";
import {
  Calendar,
  Compass,
  Globe,
  IndianRupee,
  Loader2,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import type { BudgetTier, TripRequestInput, TripScope } from "@/types/trip";

interface TripPlannerFormProps {
  onGenerate: (input: TripRequestInput) => Promise<void>;
  onLoadSample: () => void;
  isLoading: boolean;
}

const DOMESTIC_DESTINATIONS = [
  "Jaipur, Rajasthan",
  "Goa",
  "Manali, Himachal Pradesh",
  "Udaipur, Rajasthan",
  "Munnar & Alleppey, Kerala",
  "Varanasi, Uttar Pradesh",
];

const INTERNATIONAL_DESTINATIONS = [
  "Bali, Indonesia",
  "Bangkok & Phuket, Thailand",
  "Dubai, UAE",
  "Singapore",
  "Vietnam (Hanoi & Ha Long)",
  "Tokyo, Japan",
];

const INTEREST_OPTIONS = [
  "Culture & History",
  "Food & Street Eats",
  "Nature & Scenic",
  "Hidden Gems",
  "Art & Museums",
  "Shopping",
  "Nightlife",
  "Relaxation",
];

const BUDGET_TIERS: {
  id: BudgetTier;
  label: string;
  desc: string;
  domesticPerDayInr: number;
  internationalPerDayInr: number;
}[] = [
  {
    id: "budget",
    label: "Budget",
    desc: "Hostels, street food, public transit",
    domesticPerDayInr: 2500,
    internationalPerDayInr: 7000,
  },
  {
    id: "moderate",
    label: "Moderate",
    desc: "3-4 star stays & local dining",
    domesticPerDayInr: 6000,
    internationalPerDayInr: 15000,
  },
  {
    id: "luxury",
    label: "Luxury",
    desc: "5-star resorts & fine dining",
    domesticPerDayInr: 15000,
    internationalPerDayInr: 35000,
  },
];

function getSuggestedBudgetInr(
  tier: BudgetTier,
  scope: TripScope,
  days: number
): number {
  const info = BUDGET_TIERS.find((t) => t.id === tier);
  if (!info) return 24000;
  const perDay =
    scope === "domestic" ? info.domesticPerDayInr : info.internationalPerDayInr;
  return perDay * days;
}

export default function TripPlannerForm({
  onGenerate,
  onLoadSample,
  isLoading,
}: TripPlannerFormProps) {
  const [tripScope, setTripScope] = useState<TripScope>("domestic");
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(4);
  const [travelers, setTravelers] = useState(2);
  const [budgetTier, setBudgetTier] = useState<BudgetTier>("moderate");
  const [budgetAmount, setBudgetAmount] = useState(24000);
  const [currency, setCurrency] = useState("INR");
  const [interests, setInterests] = useState<string[]>([
    "Culture & History",
    "Food & Street Eats",
  ]);

  const handleScopeChange = (nextScope: TripScope) => {
    setTripScope(nextScope);
    setDestination("");
    if (currency === "INR") {
      setBudgetAmount(getSuggestedBudgetInr(budgetTier, nextScope, days));
    }
  };

  const handleTierChange = (tier: BudgetTier) => {
    setBudgetTier(tier);
    if (currency === "INR") {
      setBudgetAmount(getSuggestedBudgetInr(tier, tripScope, days));
    }
  };

  const handleDaysChange = (nextDays: number) => {
    const clamped = Math.min(Math.max(nextDays, 1), 14);
    setDays(clamped);
    if (currency === "INR") {
      setBudgetAmount(getSuggestedBudgetInr(budgetTier, tripScope, clamped));
    }
  };

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim() || isLoading) return;
    await onGenerate({
      destination: destination.trim(),
      tripScope,
      days,
      budgetAmount,
      currency,
      budgetTier,
      travelers,
      interests,
    });
  };

  const quickDestinations =
    tripScope === "domestic"
      ? DOMESTIC_DESTINATIONS
      : INTERNATIONAL_DESTINATIONS;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
            Plan your next journey
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Choose India or International, set your budget in ₹, and let Gemini
            craft your route.
          </p>
        </div>
        <button
          type="button"
          onClick={onLoadSample}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-100 disabled:opacity-50"
        >
          <Compass className="h-3.5 w-3.5" />
          Try Sample Trip (Jaipur)
        </button>
      </div>

      {/* Trip Scope: Domestic (India) vs International */}
      <div className="mb-6">
        <span className="mb-2 block text-sm font-semibold text-stone-800">
          Trip Type
        </span>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleScopeChange("domestic")}
            className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
              tripScope === "domestic"
                ? "border-teal-700 bg-teal-700 text-white shadow-xs"
                : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
            }`}
          >
            <MapPin className="h-4 w-4" />
            National (India)
          </button>
          <button
            type="button"
            onClick={() => handleScopeChange("international")}
            className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
              tripScope === "international"
                ? "border-teal-700 bg-teal-700 text-white shadow-xs"
                : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
            }`}
          >
            <Globe className="h-4 w-4" />
            International
          </button>
        </div>
      </div>

      {/* Destination */}
      <div className="space-y-3">
        <label
          htmlFor="destination-input"
          className="block text-sm font-semibold text-stone-800"
        >
          Where do you want to go?
        </label>
        <div className="relative">
          <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            id="destination-input"
            type="text"
            required
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder={
              tripScope === "domestic"
                ? "e.g., Jaipur, Goa, Manali, Udaipur, Rishikesh..."
                : "e.g., Bali, Dubai, Thailand, Singapore, Paris..."
            }
            className="w-full rounded-xl border border-stone-300 bg-stone-50/50 py-3 pl-10 pr-4 text-sm text-stone-900 placeholder-stone-400 outline-none transition focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-600/15"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {quickDestinations.map((place) => (
            <button
              key={place}
              type="button"
              onClick={() => setDestination(place)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                destination === place
                  ? "border-teal-700 bg-teal-700 text-white"
                  : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:bg-stone-100"
              }`}
            >
              {place}
            </button>
          ))}
        </div>
      </div>

      {/* Days, Travelers, Currency + Budget Amount */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="days-input"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-stone-800"
          >
            <Calendar className="h-4 w-4 text-teal-700" />
            Trip Duration (Days)
          </label>
          <input
            id="days-input"
            type="number"
            min={1}
            max={14}
            value={days}
            onChange={(e) => handleDaysChange(Number(e.target.value))}
            className="w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-600/15"
          />
        </div>

        <div>
          <label
            htmlFor="travelers-input"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-stone-800"
          >
            <Users className="h-4 w-4 text-teal-700" />
            Travelers
          </label>
          <input
            id="travelers-input"
            type="number"
            min={1}
            max={20}
            value={travelers}
            onChange={(e) =>
              setTravelers(Math.min(Math.max(Number(e.target.value) || 1, 1), 20))
            }
            className="w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-600/15"
          />
        </div>

        <div>
          <label
            htmlFor="budget-input"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-stone-800"
          >
            <IndianRupee className="h-4 w-4 text-teal-700" />
            Total Budget
          </label>
          <div className="flex overflow-hidden rounded-xl border border-stone-300 bg-stone-50/50 focus-within:border-teal-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-600/15">
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="border-r border-stone-300 bg-stone-100 px-2.5 py-2.5 text-xs font-semibold text-stone-700 outline-none"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="AED">AED</option>
              <option value="THB">THB</option>
            </select>
            <input
              id="budget-input"
              type="number"
              min={500}
              step={500}
              value={budgetAmount}
              onChange={(e) =>
                setBudgetAmount(Math.max(Number(e.target.value) || 1000, 500))
              }
              className="w-full bg-transparent px-3 py-2.5 text-sm text-stone-900 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Budget Tier */}
      <div className="mt-6">
        <span className="mb-2 block text-sm font-semibold text-stone-800">
          Travel Style & Comfort
        </span>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {BUDGET_TIERS.map((tier) => {
            const active = budgetTier === tier.id;
            const perDay =
              tripScope === "domestic"
                ? tier.domesticPerDayInr
                : tier.internationalPerDayInr;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => handleTierChange(tier.id)}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  active
                    ? "border-teal-700 bg-teal-50/70 ring-1 ring-teal-700"
                    : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-sm font-bold ${
                      active ? "text-teal-900" : "text-stone-900"
                    }`}
                  >
                    {tier.label}
                  </span>
                  <span className="text-xs font-medium text-stone-500">
                    ~₹{perDay.toLocaleString("en-IN")}/day
                  </span>
                </div>
                <p className="mt-1 text-xs text-stone-500">{tier.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interests */}
      <div className="mt-6">
        <span className="mb-2 block text-sm font-semibold text-stone-800">
          What do you enjoy?
        </span>
        <div className="flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map((interest) => {
            const selected = interests.includes(interest);
            return (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  selected
                    ? "border-amber-600 bg-amber-50 text-amber-900"
                    : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                }`}
              >
                {interest}
              </button>
            );
          })}
        </div>
      </div>

      {/* Submit */}
      <div className="mt-7">
        <button
          type="submit"
          disabled={isLoading || !destination.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating your itinerary with Gemini...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate Complete Trip Plan
            </>
          )}
        </button>
      </div>
    </form>
  );
}
