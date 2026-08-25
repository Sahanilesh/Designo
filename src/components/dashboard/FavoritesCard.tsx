"use client";

import React from "react";
import Link from "next/link";
import { Palette, Code2, Layout, ArrowRight } from "lucide-react";

const favoritesData = [
  {
    name: "UI/UX Design",
    lessons: "18 Lessons",
    hours: "12 hrs",
    color: "bg-blue-500",
    bgColor: "bg-blue-50 text-blue-600 border-blue-200",
    icon: Layout,
    href: "/courses?category=UX%2FUI+Design",
  },
  {
    name: "Web Development",
    lessons: "12 Lessons",
    hours: "18 hrs",
    color: "bg-emerald-500",
    bgColor: "bg-emerald-50 text-emerald-600 border-emerald-200",
    icon: Code2,
    href: "/courses?category=Web+Development",
  },
  {
    name: "Graphic & Branding",
    lessons: "10 Lessons",
    hours: "8 hrs",
    color: "bg-orange-500",
    bgColor: "bg-orange-50 text-orange-600 border-orange-200",
    icon: Palette,
    href: "/courses?category=Branding",
  },
];

export function FavoritesCard() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Your Favorites
          </span>
          <Link
            href="/courses"
            className="text-xs font-semibold text-brand-500 hover:text-brand-600"
          >
            View all
          </Link>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {favoritesData.map((fav) => {
            const Icon = fav.icon;
            return (
              <Link
                key={fav.name}
                href={fav.href}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-canvas border border-transparent hover:border-surface-border transition-all duration-150 group"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${fav.bgColor}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-ink-title group-hover:text-brand-500 transition-colors">
                      {fav.name}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      {fav.lessons} • {fav.hours}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all" />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-surface-divider text-[11px] text-ink-muted flex items-center justify-between">
        <span>3 active learning tracks</span>
        <span className="font-semibold text-emerald-600">On Track</span>
      </div>
    </div>
  );
}
