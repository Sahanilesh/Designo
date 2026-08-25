"use client";

import React, { useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { initialHoursSpent, performanceMetrics } from "@/data/analytics";
import {
  BarChart3,
  TrendingUp,
  Award,
  Clock,
  CheckCircle2,
  Brain,
  Calendar,
} from "lucide-react";

const subjectData = [
  { name: "UX Research & Wireframing", hours: 14.5, color: "#FF5B26" },
  { name: "Visual Identity & Branding", hours: 9.0, color: "#F79009" },
  { name: "Frontend Next.js & React", hours: 8.5, color: "#12B76A" },
  { name: "Design Systems & Tokens", hours: 6.0, color: "#7F56D9" },
];

const quizHistoryData = [
  { quiz: "Quiz 1 (Research)", score: 85, avg: 78 },
  { quiz: "Quiz 2 (Personas)", score: 92, avg: 80 },
  { quiz: "Quiz 3 (Wireframes)", score: 96, avg: 82 },
  { quiz: "Quiz 4 (Typography)", score: 88, avg: 81 },
  { quiz: "Quiz 5 (Design Systems)", score: 94, avg: 84 },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("Past 30 Days");

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
            Learning Analytics
          </h1>
          <p className="text-sm text-ink-muted mt-1 font-medium">
            Detailed insights into your study habits, quiz progression, and mastery levels
          </p>
        </div>

        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white border border-surface-border text-xs font-bold text-ink-title shadow-xs outline-none self-start md:self-auto"
        >
          <option value="Past 7 Days">Past 7 Days</option>
          <option value="Past 30 Days">Past 30 Days</option>
          <option value="This Semester">This Semester</option>
        </select>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink-muted uppercase">Total Study Time</span>
            <div className="p-2 rounded-lg bg-orange-50 text-brand-500">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-ink-title mt-2 font-sans">38.0 Hours</p>
          <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +12.4% vs previous month
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink-muted uppercase">Avg Quiz Grade</span>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-ink-title mt-2 font-sans">92%</p>
          <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Top 5th percentile
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink-muted uppercase">Assignments Done</span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-ink-title mt-2 font-sans">18 of 24</p>
          <p className="text-xs text-ink-muted font-semibold mt-1">75% completed</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink-muted uppercase">Study Consistency</span>
            <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
              <Brain className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-ink-title mt-2 font-sans">12 Day Streak</p>
          <p className="text-xs text-brand-600 font-semibold mt-1">Active daily learner</p>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quiz Progression Line Chart */}
        <div className="bg-white rounded-3xl p-6 border border-surface-border shadow-card">
          <div className="flex items-center justify-between pb-4 border-b border-surface-divider">
            <div>
              <h3 className="text-sm font-bold text-ink-title">Quiz Performance Trend</h3>
              <p className="text-xs text-ink-muted">Your score vs cohort average</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 font-bold text-brand-500">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-500" /> You
              </span>
              <span className="flex items-center gap-1 font-semibold text-ink-muted">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" /> Cohort Avg
              </span>
            </div>
          </div>

          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={quizHistoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="quiz" axisLine={false} tickLine={false} tick={{ fill: "#667085", fontSize: 11 }} />
                <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: "#98A2B3", fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#FF5B26" strokeWidth={3} dot={{ fill: "#FF5B26", r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="avg" stroke="#CBD5E1" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Time Per Subject Donut Chart */}
        <div className="bg-white rounded-3xl p-6 border border-surface-border shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 border-b border-surface-divider">
            <div>
              <h3 className="text-sm font-bold text-ink-title">Time Spent Per Subject</h3>
              <p className="text-xs text-ink-muted">Hours distribution across learning modules</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 my-4">
            <div className="h-48 w-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={subjectData}
                    dataKey="hours"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-black text-ink-title font-sans">38h</span>
                <span className="text-[10px] text-ink-muted font-bold uppercase">Total</span>
              </div>
            </div>

            <div className="space-y-2.5 flex-1 w-full">
              {subjectData.map((sub) => (
                <div key={sub.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: sub.color }} />
                    <span className="font-semibold text-ink-title truncate max-w-[140px] sm:max-w-[180px]">
                      {sub.name}
                    </span>
                  </div>
                  <span className="font-bold text-ink-muted">{sub.hours}h</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-surface-divider text-xs text-ink-muted text-center">
            <span>Primary Focus: <b>User Research & Wireframing (38%)</b></span>
          </div>
        </div>
      </div>
    </div>
  );
}
