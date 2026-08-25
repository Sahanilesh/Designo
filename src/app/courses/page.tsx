"use client";

import React, { useState, useMemo } from "react";
import { initialCourses } from "@/data/courses";
import { CourseCard } from "@/components/courses/CourseCard";
import { Search, Filter, Sparkles, BookOpen, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "UX/UI Design",
  "Web Development",
  "Branding",
];

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");

  const filteredCourses = useMemo(() => {
    return initialCourses.filter((course) => {
      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;
      const matchesLevel =
        selectedLevel === "All" || course.level === selectedLevel;
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.name.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesLevel && matchesSearch;
    });
  }, [selectedCategory, selectedLevel, searchQuery]);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
            Course Catalog
          </h1>
          <p className="text-sm text-ink-muted mt-1 font-medium">
            Explore industry-leading courses designed for modern digital creators
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-xl bg-white border border-surface-border text-xs font-bold text-ink-body shadow-xs">
            {filteredCourses.length} Courses Available
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-surface-border shadow-card flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0 custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-150",
                selectedCategory === cat
                  ? "bg-brand-500 text-white shadow-orange"
                  : "bg-surface-canvas text-ink-muted hover:text-ink-title hover:bg-surface-muted border border-surface-border"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Level Filter */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search courses or instructors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs font-medium bg-surface-canvas rounded-xl border border-surface-border focus:border-brand-500 outline-none text-ink-title placeholder:text-ink-faint transition-all"
            />
          </div>

          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="text-xs font-semibold bg-surface-canvas border border-surface-border rounded-xl px-3 py-2 text-ink-body outline-none hover:border-brand-300 transition-colors"
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-surface-border p-8">
          <BookOpen className="w-12 h-12 text-ink-faint mx-auto mb-3" />
          <h3 className="text-base font-bold text-ink-title">No courses match your criteria</h3>
          <p className="text-xs text-ink-muted mt-1">
            Try clearing your search query or selecting &quot;All&quot; categories.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedLevel("All");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-brand-500 text-white text-xs font-bold shadow-orange"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
