"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Course } from "@/types";
import { Star, Clock, BookOpen, ArrowRight, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="bg-white rounded-3xl border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between group">
      <div>
        {/* Course Thumbnail & Category Badge */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-900">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          <div className="absolute top-4 left-4">
            <span
              className={cn(
                "px-3 py-1 rounded-full text-xs font-bold shadow-xs backdrop-blur-md bg-white/90 text-ink-title border border-white/40"
              )}
            >
              {course.category}
            </span>
          </div>

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
            <div className="flex items-center gap-1.5 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{course.rating}</span>
              <span className="text-white/70 font-normal">({course.reviewsCount})</span>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md font-semibold text-[11px]">
              {course.level}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Instructor line */}
          <div className="flex items-center gap-2 mb-2.5">
            <div className="relative w-6 h-6 rounded-full overflow-hidden border border-surface-border">
              <Image
                src={course.instructor.avatar}
                alt={course.instructor.name}
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xs font-semibold text-ink-muted">
              {course.instructor.name}
            </span>
          </div>

          <h3 className="font-bold text-base text-ink-title group-hover:text-brand-500 transition-colors line-clamp-1 font-sans">
            {course.title}
          </h3>

          <p className="text-xs text-ink-muted mt-1 line-clamp-2 leading-relaxed">
            {course.description}
          </p>

          <div className="flex items-center gap-3 mt-4 pt-3 border-t border-surface-divider text-xs text-ink-muted font-medium">
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-ink-faint" />
              {course.totalLessons} Lessons
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-ink-faint" />
              {course.durationHours}
            </span>
          </div>

          {/* Progress if enrolled */}
          {course.progressPercent > 0 && (
            <div className="mt-4">
              <div className="flex items-center justify-between text-[11px] mb-1 font-semibold">
                <span className="text-ink-muted">Progress</span>
                <span className="text-brand-600 font-bold">{course.progressPercent}%</span>
              </div>
              <div className="w-full bg-surface-muted rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-brand-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${course.progressPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="p-5 pt-0">
        <Link
          href={`/courses/${course.id}`}
          className="w-full py-2.5 rounded-xl bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white border border-brand-200 hover:border-transparent font-bold text-xs transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-orange"
        >
          <span>{course.progressPercent > 0 ? "Continue Learning" : "View Syllabus"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
