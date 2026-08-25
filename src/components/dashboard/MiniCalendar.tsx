"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function MiniCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 25)); // Aug 25, 2026

  const daysOfWeek = ["M", "T", "W", "T", "F", "S", "S"];
  // Current month days representation (August 2026)
  const currentMonthDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const activeDay = 25;
  const eventDays = [5, 12, 18, 20, 25, 28];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthYearLabel = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-white rounded-2xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        {/* Month Selector */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
          <div className="flex items-center gap-1.5">
            <CalendarIcon className="w-3.5 h-3.5 text-brand-500" />
            <span className="text-xs font-bold text-ink-title">{monthYearLabel}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevMonth}
              className="p-1 rounded-lg hover:bg-surface-canvas text-ink-muted hover:text-ink-title transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1 rounded-lg hover:bg-surface-canvas text-ink-muted hover:text-ink-title transition-colors"
              aria-label="Next month"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 gap-1 text-center mt-3 mb-1">
          {daysOfWeek.map((day, idx) => (
            <span key={idx} className="text-[11px] font-semibold text-ink-faint">
              {day}
            </span>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs">
          {/* Pad 5 empty days for Aug 2026 starting Saturday */}
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={`empty-${i}`} className="h-7" />
          ))}

          {currentMonthDays.slice(0, 28).map((day) => {
            const isToday = day === activeDay;
            const hasEvent = eventDays.includes(day);

            return (
              <div
                key={day}
                className={cn(
                  "h-7 w-7 mx-auto rounded-lg flex flex-col items-center justify-center relative font-medium transition-all duration-150 cursor-pointer",
                  isToday
                    ? "bg-brand-500 text-white font-bold shadow-orange scale-105"
                    : "text-ink-body hover:bg-surface-canvas hover:text-brand-500"
                )}
              >
                <span>{day}</span>
                {hasEvent && !isToday && (
                  <span className="w-1 h-1 rounded-full bg-brand-500 absolute bottom-1" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-surface-divider flex items-center justify-between text-[11px]">
        <span className="text-ink-muted flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
          2 Deadlines today
        </span>
        <Link
          href="/schedule"
          className="font-bold text-brand-500 hover:text-brand-600"
        >
          Open Calendar
        </Link>
      </div>
    </div>
  );
}
