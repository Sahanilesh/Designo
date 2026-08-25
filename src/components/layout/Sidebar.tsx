"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileCheck2,
  CalendarDays,
  UserCheck,
  BarChart3,
  StickyNote,
  Download,
  GraduationCap,
  BookOpen,
  Settings,
  Sparkles,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  onCloseMobile?: () => void;
}

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Assignments", href: "/assignments", icon: FileCheck2, badge: "2" },
  { name: "Schedule", href: "/schedule", icon: CalendarDays },
  { name: "Attendance", href: "/attendance", icon: UserCheck },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Notes", href: "/notes", icon: StickyNote },
  { name: "Download", href: "/download", icon: Download },
  { name: "Exams", href: "/exams", icon: GraduationCap },
  { name: "Courses", href: "/courses", icon: BookOpen },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ onCloseMobile }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex flex-col h-full bg-white border-r border-surface-border select-none">
      {/* Brand Header */}
      <div className="h-20 flex items-center px-6 gap-3 border-b border-surface-divider">
        <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center shadow-orange text-white">
          <div className="w-4 h-4 rounded-sm border-2 border-white flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="font-extrabold text-lg tracking-wider text-ink-title font-sans">
            DESIGNO
          </span>
          <span className="text-[10px] uppercase font-semibold text-brand-500 tracking-widest -mt-1">
            LMS Platform
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5 custom-scrollbar">
        <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-ink-faint">
          Main Menu
        </p>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href)) ||
            (item.href === "/dashboard" && pathname === "/");

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onCloseMobile}
              className={cn(
                "group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-brand-500 text-white shadow-orange font-semibold"
                  : "text-ink-muted hover:text-ink-title hover:bg-surface-canvas"
              )}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={cn(
                    "w-4 h-4 transition-transform duration-200 group-hover:scale-110",
                    isActive ? "text-white" : "text-ink-muted group-hover:text-ink-title"
                  )}
                />
                <span>{item.name}</span>
              </div>

              {item.badge && (
                <span
                  className={cn(
                    "px-2 py-0.5 text-[11px] font-bold rounded-full transition-colors",
                    isActive
                      ? "bg-white/25 text-white"
                      : "bg-brand-50 text-brand-600 border border-brand-200"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Pro Membership Banner */}
      <div className="p-4 border-t border-surface-divider">
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-brand-50 to-orange-100/60 border border-brand-200/60 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="p-1 rounded-lg bg-brand-500 text-white">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-bold text-ink-title">Pro Student</span>
          </div>
          <p className="text-[11px] text-ink-muted leading-tight mb-2.5">
            Unlimited mentorship calls & offline lecture downloads.
          </p>
          <div className="w-full bg-white/70 rounded-full h-1.5 mb-1 overflow-hidden">
            <div className="bg-brand-500 h-full w-3/4 rounded-full"></div>
          </div>
          <div className="flex justify-between text-[10px] text-ink-muted font-medium">
            <span>Course Progress</span>
            <span className="font-bold text-brand-600">75%</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
