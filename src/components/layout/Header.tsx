"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  User,
  Settings,
  LogOut,
  CheckCheck,
  Calendar,
  Sparkles,
} from "lucide-react";
import { GlobalSearchModal } from "./GlobalSearchModal";
import { initialNotifications } from "@/data/attendance";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <>
      <header className="h-20 bg-white border-b border-surface-border px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 select-none">
        {/* Left Side: Mobile Menu Button + Search Input */}
        <div className="flex items-center gap-3 md:gap-6 flex-1 max-w-xl">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-xl border border-surface-border text-ink-muted hover:text-ink-title hover:bg-surface-canvas transition-colors"
            aria-label="Open mobile menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search Trigger Bar */}
          <div
            onClick={() => setIsSearchOpen(true)}
            className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl border border-surface-border bg-surface-canvas/60 hover:bg-surface-canvas hover:border-brand-300 text-ink-muted cursor-pointer transition-all duration-200 group"
          >
            <Search className="w-4 h-4 text-ink-faint group-hover:text-brand-500 transition-colors" />
            <span className="text-sm font-medium text-ink-muted flex-1">
              Search anything...
            </span>
            <div className="hidden sm:flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-white border border-surface-border text-[11px] font-semibold text-ink-faint shadow-xs">
              <span>⌘</span>
              <span>K</span>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Actions, Notifications, User Avatar */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Schedule Quick Link */}
          <Link
            href="/schedule"
            className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-ink-body hover:text-brand-600 hover:bg-brand-50/60 border border-surface-border transition-colors"
          >
            <Calendar className="w-4 h-4 text-brand-500" />
            <span>Schedule</span>
          </Link>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsNotifOpen(!isNotifOpen);
                setIsProfileOpen(false);
              }}
              className="relative p-2.5 rounded-xl border border-surface-border hover:bg-surface-canvas text-ink-body hover:text-ink-title transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-xs animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown Menu */}
            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-2xl shadow-dropdown border border-surface-border p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-ink-title">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-brand-50 text-brand-600 text-[11px] font-bold">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-xs font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1 transition-colors"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="py-2 space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={cn(
                        "p-3 rounded-xl transition-colors cursor-pointer flex gap-3",
                        notif.read
                          ? "hover:bg-surface-canvas opacity-75"
                          : "bg-brand-50/50 hover:bg-brand-50 border border-brand-100/80"
                      )}
                    >
                      <div className="w-2 h-2 rounded-full bg-brand-500 mt-1.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs font-bold text-ink-title">{notif.title}</p>
                        <p className="text-xs text-ink-muted mt-0.5 leading-snug">{notif.message}</p>
                        <span className="text-[10px] text-ink-faint font-medium mt-1 block">
                          {notif.timeAgo}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar Menu */}
          <div className="relative">
            <button
              onClick={() => {
                setIsProfileOpen(!isProfileOpen);
                setIsNotifOpen(false);
              }}
              className="flex items-center gap-3 p-1.5 md:pr-3 rounded-xl hover:bg-surface-canvas border border-transparent hover:border-surface-border transition-all"
            >
              <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-brand-200">
                <Image
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
                  alt="Harsh Agrawal"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-bold text-ink-title">Harsh Agrawal</span>
                <span className="text-[10px] font-semibold text-brand-500">UX Fellow</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-ink-muted hidden sm:block" />
            </button>

            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-dropdown border border-surface-border p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="p-3 border-b border-surface-divider">
                  <p className="text-xs font-bold text-ink-title">Harsh Agrawal</p>
                  <p className="text-[11px] text-ink-muted">harsh.agrawal@designo.edu</p>
                </div>

                <div className="py-1 space-y-0.5">
                  <Link
                    href="/settings"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-ink-body hover:text-ink-title hover:bg-surface-canvas transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-ink-muted" />
                    <span>My Profile</span>
                  </Link>

                  <Link
                    href="/settings"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-ink-body hover:text-ink-title hover:bg-surface-canvas transition-colors"
                  >
                    <Settings className="w-3.5 h-3.5 text-ink-muted" />
                    <span>Account Settings</span>
                  </Link>

                  <div className="pt-1 border-t border-surface-divider">
                    <button
                      onClick={() => setIsProfileOpen(false)}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Global Search Dialog */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
