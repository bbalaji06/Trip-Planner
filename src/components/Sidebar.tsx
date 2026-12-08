"use client";

import { Bookmark, Compass, Plane, Send } from "lucide-react";

export type NavSection = "plan" | "saved";

interface SidebarProps {
  activeSection: NavSection;
  savedCount: number;
  onSelectSection: (section: NavSection) => void;
}

export default function Sidebar({
  activeSection,
  savedCount,
  onSelectSection,
}: SidebarProps) {
  const navItems: {
    id: NavSection;
    label: string;
    icon: typeof Compass;
    badge?: number;
  }[] = [
    { id: "plan", label: "Plan Trip", icon: Compass },
    { id: "saved", label: "Saved Trips", icon: Bookmark, badge: savedCount },
  ];

  return (
    <aside className="flex w-full flex-col justify-between rounded-3xl border border-white/80 bg-white/95 p-4 shadow-sm backdrop-blur-sm lg:w-60 lg:shrink-0">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 px-2 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sm">
            <Send className="h-5 w-5 -rotate-12" />
          </div>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-slate-900">
              WayFinder <span className="text-blue-600">AI</span>
            </div>
            <div className="text-[11px] font-medium text-slate-400">
              Plan &bull; Explore &bull; Travel
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="mt-6 flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`flex shrink-0 items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-gradient-to-r from-sky-50 to-blue-50 text-blue-700 shadow-2xs ring-1 ring-blue-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 ${
                      active ? "text-blue-600" : "text-slate-400"
                    }`}
                  />
                  {item.label}
                </span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Adventure Card */}
      <div className="mt-6 hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 via-blue-50/70 to-indigo-50 p-4 lg:block">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-2xs">
          <Plane className="h-4 w-4" />
        </div>
        <p className="mt-3 text-sm font-bold italic leading-snug text-slate-700">
          Let&apos;s plan
          <br />
          your next adventure!
        </p>
        <p className="mt-1 text-xs text-slate-500">
          National &amp; international trips priced in ₹.
        </p>
      </div>
    </aside>
  );
}
