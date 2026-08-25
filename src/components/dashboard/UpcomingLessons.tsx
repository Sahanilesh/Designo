"use client";

import React from "react";
import Image from "next/image";
import { UpcomingLesson } from "@/types";
import { Video, Clock, ArrowRight, ExternalLink } from "lucide-react";
import { useToast } from "@/context/ToastContext";

interface UpcomingLessonsProps {
  lessons: UpcomingLesson[];
}

export function UpcomingLessons({ lessons }: UpcomingLessonsProps) {
  const { showToast } = useToast();

  const handleJoin = (lesson: UpcomingLesson) => {
    showToast("Launching Classroom", `Joining live session: ${lesson.title}`, "info");
    window.open(lesson.meetLink, "_blank");
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5 text-brand-500" />
            Upcoming Lessons
          </span>
          <span className="text-xs font-semibold text-brand-500">Live Today</span>
        </div>

        <div className="mt-4 space-y-3">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="p-3.5 rounded-xl border border-surface-border bg-surface-canvas/50 hover:bg-white hover:border-brand-300 hover:shadow-xs transition-all duration-200 group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="relative w-9 h-9 rounded-xl overflow-hidden flex-shrink-0 border border-brand-200 mt-0.5">
                    <Image
                      src={lesson.instructor.avatar}
                      alt={lesson.instructor.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-ink-title group-hover:text-brand-500 transition-colors truncate">
                      {lesson.title}
                    </p>
                    <p className="text-[11px] text-ink-muted mt-0.5">{lesson.instructor.name}</p>

                    <div className="flex items-center gap-2 mt-1 text-[10px] text-ink-faint font-semibold">
                      <span className="flex items-center gap-1 text-brand-600 font-bold bg-brand-50 px-1.5 py-0.5 rounded-md border border-brand-200">
                        <Clock className="w-3 h-3" />
                        {lesson.time}
                      </span>
                      <span>•</span>
                      <span>{lesson.duration}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleJoin(lesson)}
                  className="px-3 py-1.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-[11px] font-bold shadow-orange flex items-center gap-1 flex-shrink-0 transition-all"
                >
                  <span>Join</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-surface-divider text-center text-xs text-ink-muted">
        <span>Need 1:1 help? <a href="/instructors" className="text-brand-500 font-bold hover:underline">Book office hours</a></span>
      </div>
    </div>
  );
}
