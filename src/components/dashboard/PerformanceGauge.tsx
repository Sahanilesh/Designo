"use client";

import React from "react";
import { Award, Flame, CheckCircle2, TrendingUp } from "lucide-react";
import { performanceMetrics } from "@/data/analytics";

export function PerformanceGauge() {
  const { overallScore, maxScore, percentage, rankPercentile, studyStreakDays } =
    performanceMetrics;

  // Calculate SVG arc parameters for a semi-circular gauge
  const radius = 64;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-brand-500" />
            Performance
          </span>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-brand-50 text-brand-600 border border-brand-200">
            {rankPercentile}
          </span>
        </div>

        {/* Semi-Circular Radial Meter */}
        <div className="flex flex-col items-center justify-center my-3 relative">
          <svg className="w-44 h-24 overflow-visible" viewBox="0 0 160 90">
            {/* Background Arc */}
            <path
              d="M 16 80 A 64 64 0 0 1 144 80"
              fill="none"
              stroke="#FFEADB"
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Progress Arc in Brand Orange */}
            <path
              d="M 16 80 A 64 64 0 0 1 144 80"
              fill="none"
              stroke="#FF5B26"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          {/* Central Score readout */}
          <div className="text-center -mt-8">
            <div className="flex items-baseline justify-center gap-0.5">
              <span className="text-2xl font-black text-ink-title tracking-tight font-sans">
                {overallScore}
              </span>
              <span className="text-xs font-bold text-ink-faint">/{maxScore}</span>
            </div>
            <p className="text-[11px] font-bold text-emerald-600 flex items-center justify-center gap-1 mt-0.5">
              <TrendingUp className="w-3 h-3" />
              Above Average
            </p>
          </div>
        </div>

        {/* Badges / Metrics Pills */}
        <div className="grid grid-cols-2 gap-2 mt-4">
          <div className="flex items-center gap-2 p-2 rounded-xl bg-surface-canvas border border-surface-border">
            <div className="p-1 rounded-lg bg-orange-100 text-brand-600">
              <Flame className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-ink-title">{studyStreakDays} Days</p>
              <p className="text-[10px] text-ink-muted">Study Streak</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-2 rounded-xl bg-surface-canvas border border-surface-border">
            <div className="p-1 rounded-lg bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-ink-title">92%</p>
              <p className="text-[10px] text-ink-muted">Quiz Accuracy</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-surface-divider text-center text-xs text-ink-muted">
        <span>Keep up the consistency to earn the <b>UX Master</b> badge!</span>
      </div>
    </div>
  );
}
