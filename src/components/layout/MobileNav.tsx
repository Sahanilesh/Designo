"use client";

import React from "react";
import { Sidebar } from "./Sidebar";
import { X } from "lucide-react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-ink-title/50 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-72 bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-out animate-in slide-in-from-left">
        <div className="absolute top-5 right-4 z-50">
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl border border-surface-border text-ink-muted hover:text-ink-title hover:bg-surface-canvas transition-colors"
            aria-label="Close mobile menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <Sidebar onCloseMobile={onClose} />
      </div>
    </div>
  );
}
