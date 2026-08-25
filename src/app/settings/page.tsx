"use client";

import React, { useState } from "react";
import Image from "next/image";
import { User, Bell, Shield, Palette, Save, Check } from "lucide-react";
import { useToast } from "@/context/ToastContext";

export default function SettingsPage() {
  const [name, setName] = useState("Harsh Agrawal");
  const [email, setEmail] = useState("harsh.agrawal@designo.edu");
  const [bio, setBio] = useState("Aspiring Product Designer & Design Systems enthusiast. Cohort fellow at Designo.");
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [deadlineReminders, setDeadlineReminders] = useState(true);
  const [activeTab, setActiveTab] = useState<"profile" | "notifications" | "security">("profile");

  const { showToast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Settings Saved", "Your profile preferences have been updated.", "success");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
          Account Settings
        </h1>
        <p className="text-sm text-ink-muted mt-1 font-medium">
          Manage your personal details, learning notifications, and credentials
        </p>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-surface-divider pb-2">
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === "profile"
              ? "bg-brand-500 text-white shadow-orange"
              : "text-ink-muted hover:text-ink-title hover:bg-white"
          }`}
        >
          <User className="w-4 h-4" />
          <span>Profile</span>
        </button>

        <button
          onClick={() => setActiveTab("notifications")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === "notifications"
              ? "bg-brand-500 text-white shadow-orange"
              : "text-ink-muted hover:text-ink-title hover:bg-white"
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Notifications</span>
        </button>

        <button
          onClick={() => setActiveTab("security")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === "security"
              ? "bg-brand-500 text-white shadow-orange"
              : "text-ink-muted hover:text-ink-title hover:bg-white"
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Security</span>
        </button>
      </div>

      {/* Main Settings Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-surface-border shadow-card">
        {activeTab === "profile" && (
          <form onSubmit={handleSave} className="space-y-6">
            {/* Avatar Row */}
            <div className="flex items-center gap-5 pb-6 border-b border-surface-divider">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-brand-200 shadow-xs flex-shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
                  alt="Harsh Agrawal"
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="text-base font-bold text-ink-title">{name}</h3>
                <p className="text-xs text-ink-muted">UX Design Fellow • Batch 2026</p>
                <div className="flex items-center gap-2 mt-2.5">
                  <button
                    type="button"
                    onClick={() => showToast("Avatar Updated", "New avatar image selected.", "success")}
                    className="px-3 py-1.5 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-600 border border-brand-200 text-xs font-bold transition-colors"
                  >
                    Change Photo
                  </button>
                </div>
              </div>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-ink-muted block mb-1.5">
                Bio & Learning Goals
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500 transition-colors"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-orange flex items-center gap-2 transition-all"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        )}

        {activeTab === "notifications" && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-ink-title">Email & Push Notifications</h3>

            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-2xl bg-surface-canvas border border-surface-border cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-ink-title">Assignment Due Reminders</p>
                  <p className="text-[11px] text-ink-muted">Receive alerts 24 hours before deadlines</p>
                </div>
                <input
                  type="checkbox"
                  checked={deadlineReminders}
                  onChange={(e) => setDeadlineReminders(e.target.checked)}
                  className="accent-brand-500 w-4 h-4 rounded"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-2xl bg-surface-canvas border border-surface-border cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-ink-title">Live Class Alerts</p>
                  <p className="text-[11px] text-ink-muted">Get calendar invite notifications 15 mins before lectures</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailNotifs}
                  onChange={(e) => setEmailNotifs(e.target.checked)}
                  className="accent-brand-500 w-4 h-4 rounded"
                />
              </label>
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div className="space-y-4 max-w-md">
            <h3 className="text-sm font-bold text-ink-title">Change Password</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">Current Password</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-surface-border text-xs outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">New Password</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-surface-border text-xs outline-none focus:border-brand-500"
                />
              </div>
              <button
                type="button"
                onClick={() => showToast("Password Updated", "Your password has been changed securely.", "success")}
                className="px-5 py-2.5 rounded-xl bg-brand-500 text-white text-xs font-bold shadow-orange hover:bg-brand-600 transition-all"
              >
                Update Password
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
