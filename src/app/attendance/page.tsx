"use client";

import React, { useState } from "react";
import { initialAttendance } from "@/data/attendance";
import { AttendanceRecord } from "@/types";
import {
  UserCheck,
  Calendar,
  Clock,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Plus,
  X,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { cn, getStatusStyle } from "@/lib/utils";

export default function AttendancePage() {
  const [attendanceList, setAttendanceList] = useState<AttendanceRecord[]>(initialAttendance);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [leaveReason, setLeaveReason] = useState("");
  const [leaveDate, setLeaveDate] = useState("2026-08-28");
  const { showToast } = useToast();

  const totalSessions = attendanceList.length;
  const presentCount = attendanceList.filter((a) => a.status === "Present").length;
  const lateCount = attendanceList.filter((a) => a.status === "Late").length;
  const attendanceRate = Math.round(((presentCount + lateCount * 0.8) / totalSessions) * 100);

  const handleRequestLeave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLeaveModalOpen(false);
    showToast("Leave Request Submitted", `Request for ${leaveDate} submitted to faculty.`, "success");
    setLeaveReason("");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
            Attendance Record
          </h1>
          <p className="text-sm text-ink-muted mt-1 font-medium">
            Track your class attendance, punctuality streak, and excused leaves
          </p>
        </div>

        <button
          onClick={() => setIsLeaveModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-surface-canvas text-ink-title border border-surface-border text-xs font-bold shadow-xs transition-all flex items-center gap-2 self-start md:self-auto"
        >
          <Plus className="w-4 h-4 text-brand-500" />
          <span>Request Leave</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-ink-muted font-bold uppercase tracking-wider">Overall Rate</p>
            <p className="text-2xl font-black text-ink-title font-sans">{attendanceRate}%</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-ink-muted font-bold uppercase tracking-wider">Present</p>
            <p className="text-2xl font-black text-ink-title font-sans">{presentCount} Sessions</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card flex items-center gap-4">
          <div className="p-3 rounded-xl bg-orange-50 text-orange-600 border border-orange-200">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-ink-muted font-bold uppercase tracking-wider">Late Arrivals</p>
            <p className="text-2xl font-black text-ink-title font-sans">{lateCount}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-50 text-purple-600 border border-purple-200">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-ink-muted font-bold uppercase tracking-wider">Status</p>
            <p className="text-sm font-bold text-emerald-600">Eligible for Certificate</p>
          </div>
        </div>
      </div>

      {/* Attendance History Table */}
      <div className="bg-white rounded-2xl border border-surface-border shadow-card overflow-hidden">
        <div className="p-5 border-b border-surface-divider">
          <h3 className="text-sm font-bold text-ink-title">Recent Session Logs</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-surface-canvas/80 border-b border-surface-divider text-ink-muted font-bold uppercase tracking-wider text-[11px]">
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6">Course</th>
                <th className="py-4 px-6">Session Time</th>
                <th className="py-4 px-6">Instructor</th>
                <th className="py-4 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-divider">
              {attendanceList.map((row) => (
                <tr key={row.id} className="hover:bg-surface-canvas transition-colors">
                  <td className="py-4 px-6 font-bold text-ink-title flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-ink-faint" />
                    <span>{row.date}</span>
                  </td>
                  <td className="py-4 px-6 font-medium text-ink-body">{row.courseName}</td>
                  <td className="py-4 px-6 text-ink-muted">{row.sessionTime}</td>
                  <td className="py-4 px-6 font-semibold text-ink-title">{row.instructor}</td>
                  <td className="py-4 px-6">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-[11px] font-bold border",
                        getStatusStyle(row.status)
                      )}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Leave Request Modal */}
      {isLeaveModalOpen && (
        <div className="fixed inset-0 z-50 bg-ink-title/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-modal border border-surface-border w-full max-w-md p-6">
            <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
              <h3 className="text-base font-bold text-ink-title">Request Excused Absence</h3>
              <button
                onClick={() => setIsLeaveModalOpen(false)}
                className="p-1 text-ink-muted hover:text-ink-title"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRequestLeave} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">Date of Leave</label>
                <input
                  type="date"
                  value={leaveDate}
                  onChange={(e) => setLeaveDate(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">Reason / Note</label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Attending Design Conference 2026..."
                  value={leaveReason}
                  onChange={(e) => setLeaveReason(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsLeaveModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-surface-border text-xs font-bold text-ink-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-500 text-white text-xs font-bold shadow-orange hover:bg-brand-600"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
