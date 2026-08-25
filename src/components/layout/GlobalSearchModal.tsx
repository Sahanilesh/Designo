"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, BookOpen, FileCheck2, User, X, ArrowRight } from "lucide-react";
import { initialCourses } from "@/data/courses";
import { initialAssignments } from "@/data/assignments";
import { initialInstructors } from "@/data/students";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredCourses = initialCourses.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredAssignments = initialAssignments.filter((a) =>
    a.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredInstructors = initialInstructors.filter((i) =>
    i.name.toLowerCase().includes(query.toLowerCase()) ||
    i.specialization.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (href: string) => {
    router.push(href);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-ink-title/40 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-modal border border-surface-border overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-surface-divider gap-3">
          <Search className="w-5 h-5 text-brand-500" />
          <input
            autoFocus
            type="text"
            placeholder="Search courses, assignments, instructors, or notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-sm bg-transparent outline-none text-ink-title placeholder:text-ink-faint font-medium"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-surface-canvas text-ink-muted hover:text-ink-title transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-4 space-y-4 max-h-[60vh]">
          {/* Courses */}
          {filteredCourses.length > 0 && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint mb-2">
                Courses ({filteredCourses.length})
              </p>
              <div className="space-y-1">
                {filteredCourses.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => handleSelect(`/courses/${c.id}`)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-brand-50/60 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink-title group-hover:text-brand-600">
                          {c.title}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {c.category} • {c.totalLessons} Lessons
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-ink-faint group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assignments */}
          {filteredAssignments.length > 0 && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint mb-2">
                Assignments ({filteredAssignments.length})
              </p>
              <div className="space-y-1">
                {filteredAssignments.map((a) => (
                  <div
                    key={a.id}
                    onClick={() => handleSelect(`/assignments`)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-brand-50/60 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-orange-50 text-orange-600 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                        <FileCheck2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink-title group-hover:text-brand-600">
                          {a.title}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {a.courseName} • Due {a.dueDate}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-surface-muted text-ink-body">
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Instructors */}
          {filteredInstructors.length > 0 && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint mb-2">
                Instructors ({filteredInstructors.length})
              </p>
              <div className="space-y-1">
                {filteredInstructors.map((inst) => (
                  <div
                    key={inst.id}
                    onClick={() => handleSelect(`/courses`)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-brand-50/60 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-purple-50 text-purple-600 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink-title group-hover:text-brand-600">
                          {inst.name}
                        </p>
                        <p className="text-xs text-ink-muted">{inst.role}</p>
                      </div>
                    </div>
                    <span className="text-xs text-brand-600 font-semibold">View</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredCourses.length === 0 &&
            filteredAssignments.length === 0 &&
            filteredInstructors.length === 0 && (
              <div className="text-center py-10">
                <p className="text-sm font-semibold text-ink-title">No matching results found</p>
                <p className="text-xs text-ink-muted mt-1">
                  Try searching for keywords like &quot;UX&quot;, &quot;Wireframes&quot;, or &quot;Research&quot;.
                </p>
              </div>
            )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-surface-canvas border-t border-surface-divider flex items-center justify-between text-xs text-ink-muted">
          <span>Tip: Use <b>ESC</b> to close</span>
          <span>Press <b>↵</b> to select</span>
        </div>
      </div>
    </div>
  );
}
