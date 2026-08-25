"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { initialCourses } from "@/data/courses";
import { Course } from "@/types";
import {
  Play,
  Pause,
  CheckCircle2,
  Lock,
  ChevronDown,
  ChevronUp,
  Download,
  ArrowLeft,
  Star,
  Clock,
  BookOpen,
  Share2,
  Sparkles,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  const { showToast } = useToast();

  const [course, setCourse] = useState<Course | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [openModuleIndex, setOpenModuleIndex] = useState<number>(0);
  const [activeLessonId, setActiveLessonId] = useState<string>("l-1");

  useEffect(() => {
    const found = initialCourses.find((c) => c.id === courseId) || initialCourses[0];
    setCourse(found);
  }, [courseId]);

  if (!course) {
    return (
      <div className="p-8 text-center">
        <p className="text-sm font-semibold text-ink-title">Loading course details...</p>
      </div>
    );
  }

  const toggleLessonComplete = (lessonId: string) => {
    if (!course) return;

    let total = 0;
    let completed = 0;

    const updatedSyllabus = course.syllabus.map((mod) => {
      const lessons = mod.lessons.map((l) => {
        total++;
        if (l.id === lessonId) {
          const next = !l.isCompleted;
          if (next) {
            showToast("Lesson Completed!", `Great job! You finished "${l.title}".`, "success");
            completed++;
          }
          return { ...l, isCompleted: next };
        }
        if (l.isCompleted) completed++;
        return l;
      });
      return { ...mod, lessons };
    });

    const progress = total > 0 ? Math.round((completed / total) * 100) : course.progressPercent;

    setCourse({
      ...course,
      completedLessons: completed,
      progressPercent: progress,
      syllabus: updatedSyllabus,
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Back Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 text-xs font-bold text-ink-muted hover:text-brand-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast("Link Copied", "Course link copied to clipboard.", "info")}
            className="p-2 rounded-xl border border-surface-border bg-white hover:bg-surface-canvas text-ink-muted hover:text-ink-title transition-colors"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid: Video Player + Sidebar Syllabus */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Player & Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mock Video Player */}
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-slate-950 shadow-xl border border-surface-border group">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 rounded-full bg-brand-500 text-white flex items-center justify-center shadow-orange hover:scale-110 transition-transform duration-200"
              >
                {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 fill-white" />}
              </button>
            </div>

            {/* Video Controls Bar */}
            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-1.5 hover:text-brand-400"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                </button>
                <span className="font-semibold text-white/90">
                  {isPlaying ? "04:15 / 28:00" : "00:00 / 28:00"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-white/20 text-[10px] font-bold">1080p HD</span>
              </div>
            </div>
          </div>

          {/* Course Details Card */}
          <div className="bg-white rounded-3xl p-6 border border-surface-border shadow-card space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-600 border border-brand-200">
                {course.category}
              </span>
              <div className="flex items-center gap-1.5 text-xs font-bold text-ink-title">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{course.rating}</span>
                <span className="text-ink-faint font-normal">({course.reviewsCount} reviews)</span>
              </div>
            </div>

            <div>
              <h1 className="text-2xl font-bold text-ink-title font-sans">
                {course.title}
              </h1>
              <p className="text-sm text-ink-body mt-2 leading-relaxed">
                {course.description}
              </p>
            </div>

            {/* Instructor Box */}
            <div className="p-4 rounded-2xl bg-surface-canvas border border-surface-border flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-brand-200 flex-shrink-0">
                  <Image
                    src={course.instructor.avatar}
                    alt={course.instructor.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-ink-title">{course.instructor.name}</p>
                  <p className="text-[11px] text-ink-muted">{course.instructor.role}</p>
                </div>
              </div>

              <button
                onClick={() => showToast("Message Sent", `Opened direct chat with ${course.instructor.name}.`, "info")}
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-surface-canvas text-brand-500 border border-surface-border text-xs font-bold transition-colors"
              >
                Message
              </button>
            </div>
          </div>
        </div>

        {/* Right Col: Course Syllabus & Modules Accordion */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-5 border border-surface-border shadow-card">
            <div className="pb-4 border-b border-surface-divider">
              <h3 className="text-sm font-bold text-ink-title">Course Content</h3>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1 font-semibold">
                  <span className="text-ink-muted">
                    {course.completedLessons}/{course.totalLessons} Lessons Done
                  </span>
                  <span className="text-brand-600 font-bold">{course.progressPercent}%</span>
                </div>
                <div className="w-full bg-surface-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-brand-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${course.progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Modules List */}
            <div className="mt-4 space-y-3">
              {course.syllabus && course.syllabus.length > 0 ? (
                course.syllabus.map((module, mIdx) => {
                  const isOpen = openModuleIndex === mIdx;
                  return (
                    <div
                      key={module.moduleNumber}
                      className="border border-surface-border rounded-2xl overflow-hidden bg-surface-canvas/40"
                    >
                      <button
                        onClick={() => setOpenModuleIndex(isOpen ? -1 : mIdx)}
                        className="w-full p-3.5 flex items-center justify-between text-left hover:bg-surface-canvas transition-colors"
                      >
                        <div>
                          <p className="text-[11px] font-bold text-brand-500 uppercase tracking-wider">
                            Module {module.moduleNumber}
                          </p>
                          <p className="text-xs font-bold text-ink-title">{module.moduleTitle}</p>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-ink-muted" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-ink-muted" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="p-2 space-y-1 bg-white border-t border-surface-divider">
                          {module.lessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              onClick={() => setActiveLessonId(lesson.id)}
                              className={cn(
                                "flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-colors text-xs",
                                activeLessonId === lesson.id
                                  ? "bg-brand-50/70 text-brand-600 font-bold border border-brand-200"
                                  : "hover:bg-surface-canvas text-ink-body font-medium"
                              )}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleLessonComplete(lesson.id);
                                  }}
                                  className="text-ink-faint hover:text-brand-500 transition-colors"
                                >
                                  {lesson.isCompleted ? (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-50" />
                                  ) : (
                                    <div className="w-4 h-4 rounded-full border border-ink-faint hover:border-brand-500" />
                                  )}
                                </button>
                                <span className="truncate">{lesson.title}</span>
                              </div>
                              <span className="text-[10px] text-ink-faint flex-shrink-0 font-medium">
                                {lesson.duration}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-ink-muted py-4 text-center">
                  Full module syllabus loading...
                </p>
              )}
            </div>
          </div>

          {/* Resources Download Box */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-brand-50 to-orange-100/60 border border-brand-200/80">
            <h4 className="text-xs font-bold text-ink-title flex items-center gap-2">
              <Download className="w-4 h-4 text-brand-500" />
              Course Assets & Templates
            </h4>
            <p className="text-xs text-ink-muted mt-1 leading-relaxed">
              Download Figma UI Kits, research worksheets, and starter project files.
            </p>
            <Link
              href="/download"
              className="mt-3.5 w-full py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-orange transition-all flex items-center justify-center gap-2"
            >
              <span>Access Download Center</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
