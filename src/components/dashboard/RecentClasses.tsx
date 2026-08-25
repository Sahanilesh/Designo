"use client";

import React from "react";
import Link from "next/link";
import { Course } from "@/types";
import { BookOpen, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface RecentClassesProps {
  courses: Course[];
}

export function RecentClasses({ courses }: RecentClassesProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
        <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-brand-500" />
          Recent enrolled classes
        </span>
        <Link
          href="/courses"
          className="text-xs font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1"
        >
          <span>All Courses</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="p-4 rounded-xl border border-surface-border hover:border-brand-300 hover:shadow-sm bg-surface-canvas/50 hover:bg-white transition-all duration-200 group flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            {/* Left: Icon & Title */}
            <div className="flex items-center gap-3.5 flex-1 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 border border-brand-200 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-200">
                <BookOpen className="w-5 h-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-sm font-bold text-ink-title group-hover:text-brand-500 transition-colors truncate">
                    {course.title}
                  </h4>
                  <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-bold border", course.badgeColor)}>
                    {course.category}
                  </span>
                </div>

                <div className="flex items-center gap-3 mt-1 text-xs text-ink-muted">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-ink-faint" />
                    {course.durationHours}
                  </span>
                  <span>•</span>
                  <span>{course.completedLessons}/{course.totalLessons} Lessons</span>
                </div>
              </div>
            </div>

            {/* Middle: Progress Bar */}
            <div className="w-full md:w-48 flex items-center gap-3">
              <div className="flex-1 bg-surface-muted rounded-full h-2 overflow-hidden">
                <div
                  className="bg-brand-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${course.progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-bold text-brand-600 w-10 text-right">
                {course.progressPercent}%
              </span>
            </div>

            {/* Right: Continue Button */}
            <Link
              href={`/courses/${course.id}`}
              className="px-3.5 py-1.5 rounded-lg bg-white group-hover:bg-brand-500 text-ink-body group-hover:text-white border border-surface-border group-hover:border-transparent text-xs font-bold transition-all shadow-xs inline-flex items-center justify-center gap-1"
            >
              <span>Continue</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
