# WayFinder AI — Travel Planner

An AI-powered travel planner built for Indian travelers. Pick a **National (India)** or **International** destination, set your budget in **Indian Rupees (₹)**, and generate a complete trip with places to visit, restaurant recommendations, an interactive Google Map, and a day-by-day itinerary.

## Features

- **National (India) & International Modes**: Switch between domestic Indian destinations (Jaipur, Goa, Manali, Udaipur, Munnar & Alleppey, Varanasi) and international trips (Bali, Thailand, Dubai, Singapore, Vietnam, Tokyo) with tailored transit and travel tips.
- **INR (₹) Budget Planning & Breakdown**: Defaults to Indian Rupees (`en-IN` formatting) with Budget, Moderate, and Luxury comfort tiers, an estimated vs. target budget progress bar, inline **Edit Budget**, and category breakdowns (Accommodation, Food & Dining, Activities & Tickets, Local Transport).
- **Day-by-Day Itinerary**: Timed daily schedules grouped geographically with estimated activity costs and local tips.
- **Places & Restaurants**: Curated attractions and dining spots with signature dishes, price levels, durations, and best visiting times.
- **Interactive Google Maps**: Color-coded markers for places, restaurants, and numbered itinerary stops, day-route polylines, **Locate on Map** focus controls, and direct Google Maps links.
- **Instant Sample Preview**: Includes a built-in 3-day **Jaipur, India** sample itinerary so you can explore the full dashboard immediately.

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript, Turbopack)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **AI Generation**: Google Gemini API (`@google/genai` with structured JSON schema)
- **Maps**: Google Maps JavaScript API
- **Icons**: Lucide React

## Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

Copy `.env.example` to `.env.local` and add your API keys:

```env
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

- `GEMINI_API_KEY`: Server-side key from Google AI Studio used by `POST /api/generate-trip`.
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Client-side key with the **Maps JavaScript API** enabled (if omitted, the map card automatically falls back to direct Google Maps links).

3. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

## Project Structure

```text
src/
├── app/
│   ├── api/generate-trip/route.ts   # Structured trip generation endpoint
│   ├── globals.css                  # Tailwind CSS v4 entry
│   ├── layout.tsx                   # Root layout and metadata
│   └── page.tsx                     # Main application page
├── components/
│   ├── HeroBanner.tsx               # Top destination banner and summary bar
│   ├── Sidebar.tsx                  # Left navigation sidebar
│   ├── TripDashboard.tsx            # Overview, Itinerary, Places, Restaurants & Budget UI
│   ├── TripMap.tsx                  # Interactive Google Maps component
│   └── TripPlannerForm.tsx          # Trip builder form (India/International & INR)
├── lib/
│   └── sample-trip.ts               # 3-day Jaipur, India sample trip
└── types/
    └── trip.ts                      # TypeScript interfaces for trip plans
```
