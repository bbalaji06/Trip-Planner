import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import type { TripPlan, TripRequestInput } from "@/types/trip";

const coordinatesSchema = {
  type: Type.OBJECT,
  properties: {
    lat: { type: Type.NUMBER },
    lng: { type: Type.NUMBER },
  },
  required: ["lat", "lng"],
};

const tripResponseSchema = {
  type: Type.OBJECT,
  properties: {
    destination: { type: Type.STRING },
    country: { type: Type.STRING },
    overview: { type: Type.STRING },
    bestSeasonTip: { type: Type.STRING },
    localTransitTip: { type: Type.STRING },
    centerCoordinates: coordinatesSchema,
    budgetBreakdown: {
      type: Type.OBJECT,
      properties: {
        accommodation: { type: Type.NUMBER },
        food: { type: Type.NUMBER },
        activities: { type: Type.NUMBER },
        localTransport: { type: Type.NUMBER },
        totalEstimated: { type: Type.NUMBER },
      },
      required: [
        "accommodation",
        "food",
        "activities",
        "localTransport",
        "totalEstimated",
      ],
    },
    placesToVisit: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          description: { type: Type.STRING },
          estimatedCost: { type: Type.NUMBER },
          duration: { type: Type.STRING },
          bestTime: { type: Type.STRING },
          address: { type: Type.STRING },
          coordinates: coordinatesSchema,
        },
        required: [
          "id",
          "name",
          "category",
          "description",
          "estimatedCost",
          "duration",
          "bestTime",
          "address",
          "coordinates",
        ],
      },
    },
    restaurants: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          cuisine: { type: Type.STRING },
          priceLevel: { type: Type.STRING },
          estimatedCostPerPerson: { type: Type.NUMBER },
          signatureDish: { type: Type.STRING },
          description: { type: Type.STRING },
          address: { type: Type.STRING },
          coordinates: coordinatesSchema,
        },
        required: [
          "id",
          "name",
          "cuisine",
          "priceLevel",
          "estimatedCostPerPerson",
          "signatureDish",
          "description",
          "address",
          "coordinates",
        ],
      },
    },
    itinerary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          dayNumber: { type: Type.INTEGER },
          theme: { type: Type.STRING },
          summary: { type: Type.STRING },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                timeSlot: { type: Type.STRING },
                title: { type: Type.STRING },
                type: { type: Type.STRING },
                description: { type: Type.STRING },
                locationName: { type: Type.STRING },
                estimatedCost: { type: Type.NUMBER },
                tips: { type: Type.STRING },
                coordinates: coordinatesSchema,
              },
              required: [
                "timeSlot",
                "title",
                "type",
                "description",
                "locationName",
                "estimatedCost",
                "coordinates",
              ],
            },
          },
        },
        required: ["dayNumber", "theme", "summary", "activities"],
      },
    },
  },
  required: [
    "destination",
    "country",
    "overview",
    "bestSeasonTip",
    "localTransitTip",
    "centerCoordinates",
    "budgetBreakdown",
    "placesToVisit",
    "restaurants",
    "itinerary",
  ],
};

function sanitizePriceLevel(level: string): "$" | "$$" | "$$$" | "$$$$" {
  if (level === "$" || level === "$$" || level === "$$$" || level === "$$$$") {
    return level;
  }
  return "$$";
}

function sanitizeActivityType(
  type: string
): "sightseeing" | "food" | "activity" | "transit" | "relaxation" {
  const allowed = new Set([
    "sightseeing",
    "food",
    "activity",
    "transit",
    "relaxation",
  ]);
  return allowed.has(type)
    ? (type as "sightseeing" | "food" | "activity" | "transit" | "relaxation")
    : "sightseeing";
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY is not configured. Add it to .env.local to generate live AI trips.",
          code: "MISSING_GEMINI_KEY",
        },
        { status: 503 }
      );
    }

    const body = (await request.json()) as Partial<TripRequestInput>;
    const destination = body.destination?.trim();
    const tripScope =
      body.tripScope === "international" ? "international" : "domestic";
    const days = Math.min(Math.max(Number(body.days) || 3, 1), 14);
    const budgetAmount = Math.max(Number(body.budgetAmount) || 18000, 1000);
    const currency = body.currency?.trim() || "INR";
    const budgetTier = body.budgetTier || "moderate";
    const travelers = Math.min(Math.max(Number(body.travelers) || 2, 1), 20);
    const interests = Array.isArray(body.interests) ? body.interests : [];

    if (!destination) {
      return NextResponse.json(
        { error: "Destination is required." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const scopeContext =
      tripScope === "domestic"
        ? "This is a DOMESTIC trip within India for Indian travelers. Tailor entry fees, food prices, and local transit tips (metro, auto-rickshaw, Ola/Uber, trains, UPI) to India."
        : "This is an INTERNATIONAL trip for Indian travelers. Convert and express ALL costs in the requested currency (default INR / ₹), and include practical tips relevant to Indian travelers (e.g. visa-on-arrival/e-visa note, forex/card tips, local transit).";

    const prompt = `Create a complete, realistic, well-paced travel plan for:
- Trip Type: ${tripScope === "domestic" ? "Domestic (India)" : "International"}
- Destination: ${destination}
- Duration: ${days} days
- Total Budget: ${budgetAmount} ${currency} for ${travelers} traveler(s) (${budgetTier} style)
- Interests: ${interests.length > 0 ? interests.join(", ") : "Culture, Food, Sightseeing, Local Gems"}

${scopeContext}

Requirements:
1. All costs in budgetBreakdown, placesToVisit, restaurants, and itinerary activities MUST be in ${currency} (Indian Rupees if INR) and realistic for the ${budgetTier} tier and total budget of ${budgetAmount} ${currency}.
2. Provide accurate real-world latitude and longitude coordinates for the destination center, every place to visit, every restaurant, and every itinerary activity so they render accurately on Google Maps.
3. Include 6 to 8 top placesToVisit (diverse landmarks, neighborhoods, museums, parks, hidden gems).
4. Include 5 to 7 restaurants matching the ${budgetTier} budget with real signature dishes and priceLevel ("$", "$$", "$$$", or "$$$$").
5. Provide a complete ${days}-day day-by-day itinerary with 4 to 5 well-timed activities per day (morning, lunch, afternoon, dinner/evening). Each activity's "type" must be one of: "sightseeing", "food", "activity", "transit", "relaxation".
6. Keep geographically nearby activities grouped on the same day to minimize transit.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction:
          "You are an expert travel planner and local concierge. Always return accurate, real-world places, restaurants, addresses, and geographic coordinates.",
        responseMimeType: "application/json",
        responseSchema: tripResponseSchema,
        temperature: 0.7,
      },
    });

    const rawText = response.text;
    if (!rawText) {
      return NextResponse.json(
        { error: "Gemini returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(rawText);

    const tripPlan: TripPlan = {
      id: `trip_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      destination: parsed.destination || destination,
      country: parsed.country || "",
      tripScope,
      days,
      travelers,
      currency,
      budgetAmount,
      budgetTier,
      interests,
      overview: parsed.overview || "",
      bestSeasonTip: parsed.bestSeasonTip || "",
      localTransitTip: parsed.localTransitTip || "",
      centerCoordinates: parsed.centerCoordinates || { lat: 0, lng: 0 },
      budgetBreakdown: parsed.budgetBreakdown,
      placesToVisit: (parsed.placesToVisit || []).map(
        (place: TripPlan["placesToVisit"][number], idx: number) => ({
          ...place,
          id: place.id || `place_${idx + 1}`,
        })
      ),
      restaurants: (parsed.restaurants || []).map(
        (rest: TripPlan["restaurants"][number], idx: number) => ({
          ...rest,
          id: rest.id || `rest_${idx + 1}`,
          priceLevel: sanitizePriceLevel(rest.priceLevel),
        })
      ),
      itinerary: (parsed.itinerary || []).map(
        (day: TripPlan["itinerary"][number]) => ({
          ...day,
          activities: (day.activities || []).map((act) => ({
            ...act,
            type: sanitizeActivityType(act.type),
          })),
        })
      ),
    };

    return NextResponse.json({ trip: tripPlan });
  } catch (error) {
    console.error("Error generating trip:", error);
    const message =
      error instanceof Error ? error.message : "Failed to generate trip plan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
