import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WayFinder AI — Plan, Explore, Travel",
  description:
    "Pick an Indian or International destination and budget in ₹ to generate a complete trip with places to visit, restaurants, Google Maps pins, and a day-by-day itinerary.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#edf3fb] text-slate-900">
        {children}
      </body>
    </html>
  );
}
