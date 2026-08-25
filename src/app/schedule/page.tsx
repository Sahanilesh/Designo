"use client";

import React, { useState } from "react";
import { initialCalendarEvents } from "@/data/calendarEvents";
import { CalendarEvent } from "@/types";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  Clock,
  BookOpen,
  Video,
  X,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

export default function SchedulePage() {
  const [events, setEvents] = useState<CalendarEvent[]>(initialCalendarEvents);
  const [currentMonth, setCurrentMonth] = useState(7); // Aug (0-indexed)
  const [currentYear, setCurrentYear] = useState(2026);
  const [viewMode, setViewMode] = useState<"month" | "list">("month");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("2026-08-25");
  const [newTime, setNewTime] = useState("03:00 PM");
  const [newType, setNewType] = useState<CalendarEvent["type"]>("class");
  const [newCourse, setNewCourse] = useState("User Experience (UX) Design");

  const { showToast } = useToast();

  const handlePrev = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNext = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created: CalendarEvent = {
      id: `evt-${Date.now()}`,
      title: newTitle.trim(),
      date: newDate,
      time: newTime,
      type: newType,
      courseName: newCourse,
      description: "Custom study session added by student.",
    };

    setEvents((prev) => [...prev, created]);
    setNewTitle("");
    setIsAddModalOpen(false);
    showToast("Event Scheduled!", `"${created.title}" added to your calendar.`, "success");
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
            Schedule & Calendar
          </h1>
          <p className="text-sm text-ink-muted mt-1 font-medium">
            Manage your live workshops, assignment deadlines, and 1:1 mentor sessions
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-surface-border rounded-xl p-1 shadow-xs">
            <button
              onClick={() => setViewMode("month")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-colors",
                viewMode === "month" ? "bg-brand-500 text-white shadow-xs" : "text-ink-muted hover:text-ink-title"
              )}
            >
              Month View
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-colors",
                viewMode === "list" ? "bg-brand-500 text-white shadow-xs" : "text-ink-muted hover:text-ink-title"
              )}
            >
              Agenda List
            </button>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-orange flex items-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Event</span>
          </button>
        </div>
      </div>

      {/* Calendar Card */}
      <div className="bg-white rounded-3xl p-6 border border-surface-border shadow-card space-y-6">
        {/* Month Navigation */}
        <div className="flex items-center justify-between pb-4 border-b border-surface-divider">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-ink-title font-sans">
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <button
              onClick={() => {
                setCurrentMonth(7);
                setCurrentYear(2026);
              }}
              className="px-2.5 py-1 rounded-lg bg-surface-canvas border border-surface-border text-xs font-bold text-ink-muted hover:text-brand-500 transition-colors"
            >
              Today
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl border border-surface-border hover:bg-surface-canvas text-ink-muted hover:text-ink-title transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-xl border border-surface-border hover:bg-surface-canvas text-ink-muted hover:text-ink-title transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {viewMode === "month" ? (
          <div>
            {/* Days of week */}
            <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-ink-muted uppercase tracking-wider py-2">
              {daysOfWeek.map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            {/* Month grid */}
            <div className="grid grid-cols-7 gap-2 auto-rows-fr">
              {/* August 2026 starts on Saturday (pad 5 days) */}
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={`empty-${i}`} className="min-h-[100px] p-2 bg-surface-canvas/30 rounded-2xl border border-transparent" />
              ))}

              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                const dateStr = `2026-08-${day < 10 ? `0${day}` : day}`;
                const dayEvents = events.filter((e) => e.date === dateStr);
                const isToday = day === 25;

                return (
                  <div
                    key={day}
                    onClick={() => {
                      setNewDate(dateStr);
                      setIsAddModalOpen(true);
                    }}
                    className={cn(
                      "min-h-[110px] p-2 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group",
                      isToday
                        ? "bg-brand-50/40 border-brand-300 shadow-xs"
                        : "bg-white hover:bg-surface-canvas/60 border-surface-border hover:border-brand-200"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center",
                          isToday ? "bg-brand-500 text-white shadow-orange" : "text-ink-title group-hover:text-brand-500"
                        )}
                      >
                        {day}
                      </span>
                      {dayEvents.length > 0 && (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                      )}
                    </div>

                    <div className="space-y-1 mt-1">
                      {dayEvents.slice(0, 2).map((ev) => (
                        <div
                          key={ev.id}
                          className={cn(
                            "p-1.5 rounded-lg text-[10px] font-bold truncate",
                            ev.type === "class" && "bg-blue-50 text-blue-700 border border-blue-200",
                            ev.type === "assignment" && "bg-orange-50 text-orange-700 border border-orange-200",
                            ev.type === "mentorship" && "bg-purple-50 text-purple-700 border border-purple-200",
                            ev.type === "exam" && "bg-rose-50 text-rose-700 border border-rose-200"
                          )}
                        >
                          {ev.title}
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <span className="text-[9px] font-bold text-ink-faint">
                          +{dayEvents.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Agenda List */
          <div className="space-y-3">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="p-4 rounded-2xl border border-surface-border bg-surface-canvas/40 hover:bg-white hover:border-brand-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "p-3 rounded-2xl",
                      ev.type === "class" && "bg-blue-50 text-blue-600",
                      ev.type === "assignment" && "bg-orange-50 text-orange-600",
                      ev.type === "mentorship" && "bg-purple-50 text-purple-600",
                      ev.type === "exam" && "bg-rose-50 text-rose-600"
                    )}
                  >
                    {ev.type === "class" && <Video className="w-5 h-5" />}
                    {ev.type === "assignment" && <BookOpen className="w-5 h-5" />}
                    {ev.type === "mentorship" && <CalendarIcon className="w-5 h-5" />}
                    {ev.type === "exam" && <Clock className="w-5 h-5" />}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-ink-title">{ev.title}</h4>
                    <p className="text-xs text-ink-muted">{ev.courseName}</p>
                    <p className="text-[11px] text-ink-faint mt-1">{ev.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <div className="text-right">
                    <p className="text-xs font-bold text-ink-title">{ev.date}</p>
                    <p className="text-[11px] text-brand-600 font-semibold">{ev.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Event Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-ink-title/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-modal border border-surface-border w-full max-w-md p-6 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
              <h3 className="text-base font-bold text-ink-title">Add Calendar Event</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-ink-muted hover:text-ink-title"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddEvent} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">
                  Event Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Design Critique Workshop"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-ink-muted block mb-1">Date</label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-ink-muted block mb-1">Time</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="03:00 PM"
                    className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">Event Type</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as CalendarEvent["type"])}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                >
                  <option value="class">Live Class</option>
                  <option value="assignment">Assignment Deadline</option>
                  <option value="mentorship">1:1 Mentorship</option>
                  <option value="exam">Quiz / Exam</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-surface-border text-xs font-bold text-ink-muted hover:text-ink-title"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-500 text-white text-xs font-bold shadow-orange hover:bg-brand-600"
                >
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
