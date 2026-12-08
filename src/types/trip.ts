export type BudgetTier = "budget" | "moderate" | "luxury";
export type TripScope = "domestic" | "international";

export interface TripRequestInput {
  destination: string;
  tripScope: TripScope;
  days: number;
  budgetAmount: number;
  currency: string;
  budgetTier: BudgetTier;
  travelers: number;
  interests: string[];
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface PlaceToVisit {
  id: string;
  name: string;
  category: string;
  description: string;
  estimatedCost: number;
  duration: string;
  bestTime: string;
  address: string;
  coordinates: Coordinates;
}

export interface RestaurantRecommendation {
  id: string;
  name: string;
  cuisine: string;
  priceLevel: "$" | "$$" | "$$$" | "$$$$";
  estimatedCostPerPerson: number;
  signatureDish: string;
  description: string;
  address: string;
  coordinates: Coordinates;
}

export interface ItineraryActivity {
  timeSlot: string;
  title: string;
  type: "sightseeing" | "food" | "activity" | "transit" | "relaxation";
  description: string;
  locationName: string;
  estimatedCost: number;
  tips?: string;
  coordinates: Coordinates;
}

export interface ItineraryDay {
  dayNumber: number;
  theme: string;
  summary: string;
  activities: ItineraryActivity[];
}

export interface BudgetBreakdown {
  accommodation: number;
  food: number;
  activities: number;
  localTransport: number;
  totalEstimated: number;
}

export interface TripPlan {
  id: string;
  createdAt: string;
  destination: string;
  country: string;
  tripScope?: TripScope;
  days: number;
  travelers: number;
  currency: string;
  budgetAmount: number;
  budgetTier: BudgetTier;
  interests: string[];
  overview: string;
  bestSeasonTip: string;
  localTransitTip: string;
  centerCoordinates: Coordinates;
  budgetBreakdown: BudgetBreakdown;
  placesToVisit: PlaceToVisit[];
  restaurants: RestaurantRecommendation[];
  itinerary: ItineraryDay[];
}
