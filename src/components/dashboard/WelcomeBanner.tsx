"use client";

import React from "react";
import { Sparkles, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function WelcomeBanner() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
            Hello Harsh <span className="inline-block animate-wave">👋</span>
          </h1>
        </div>
        <p className="text-sm text-ink-muted mt-1 font-medium">
          Let&apos;s learn something new today!
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs shadow-orange hover:shadow-lg transition-all duration-200"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Explore New Courses</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
