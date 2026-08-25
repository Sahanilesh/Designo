"use client";

import React from "react";
import Link from "next/link";
import { Play, Sparkles, BookOpen, Clock, ArrowRight } from "lucide-react";
import { Course } from "@/types";

interface EnrolledHeroCardProps {
  course: Course;
}

export function EnrolledHeroCard({ course }: EnrolledHeroCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between h-full group">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            Recent enrolled course
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-50 text-brand-600 border border-brand-200">
            Active
          </span>
        </div>

        <div className="mt-4 flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-orange-600 flex items-center justify-center text-white shadow-orange flex-shrink-0 group-hover:scale-105 transition-transform">
            <BookOpen className="w-6 h-6" />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-base text-ink-title group-hover:text-brand-500 transition-colors truncate">
              {course.title}
            </h3>
            <p className="text-xs text-ink-muted mt-0.5 flex items-center gap-2">
              <span>{course.category}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-ink-faint" />
                {course.durationHours}
              </span>
            </p>
          </div>
        </div>

        {/* Progress bar section */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-ink-muted">
              {course.completedLessons} of {course.totalLessons} Lessons Completed
            </span>
            <span className="font-bold text-brand-600">{course.progressPercent}%</span>
          </div>
          <div className="w-full bg-surface-muted rounded-full h-2 overflow-hidden">
            <div
              className="bg-brand-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${course.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-5 pt-3 border-t border-surface-divider flex items-center justify-between">
        <span className="text-xs text-ink-faint">Next: Usability Testing</span>
        <Link
          href={`/courses/${course.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-500 hover:text-brand-600 group-hover:translate-x-0.5 transition-all"
        >
          <span>Resume Course</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
