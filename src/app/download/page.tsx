"use client";

import React, { useState } from "react";
import { initialDownloads } from "@/data/attendance";
import { DownloadableItem } from "@/types";
import {
  Download,
  FileText,
  FileCode,
  Image as ImageIcon,
  FolderArchive,
  Search,
  CheckCircle2,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

export default function DownloadPage() {
  const [downloads, setDownloads] = useState<DownloadableItem[]>(initialDownloads);
  const [searchQuery, setSearchQuery] = useState("");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const { showToast } = useToast();

  const handleDownload = (item: DownloadableItem) => {
    setDownloadingId(item.id);
    showToast("Download Started", `Downloading ${item.title}...`, "info");

    setTimeout(() => {
      setDownloadingId(null);
      setDownloads((prev) =>
        prev.map((d) =>
          d.id === item.id ? { ...d, downloadsCount: d.downloadsCount + 1 } : d
        )
      );
      showToast("Download Complete", `${item.title} saved to your device.`, "success");
    }, 1200);
  };

  const filtered = downloads.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.courseName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
            Download Center
          </h1>
          <p className="text-sm text-ink-muted mt-1 font-medium">
            Official curriculum materials, Figma design assets, cheat sheets, and templates
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-surface-border shadow-card flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search resource files or templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs font-medium bg-surface-canvas rounded-xl border border-surface-border focus:border-brand-500 outline-none text-ink-title"
          />
        </div>
      </div>

      {/* Download Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl p-6 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex items-start justify-between gap-4 group"
          >
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  "p-3.5 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xs",
                  item.fileType === "FIG" && "bg-purple-50 text-purple-600 border border-purple-200",
                  item.fileType === "PDF" && "bg-rose-50 text-rose-600 border border-rose-200",
                  item.fileType === "ZIP" && "bg-amber-50 text-amber-600 border border-amber-200"
                )}
              >
                {item.fileType === "FIG" && <ImageIcon className="w-6 h-6" />}
                {item.fileType === "PDF" && <FileText className="w-6 h-6" />}
                {item.fileType === "ZIP" && <FolderArchive className="w-6 h-6" />}
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md border border-brand-200">
                  {item.category}
                </span>
                <h3 className="font-bold text-sm text-ink-title mt-1.5 group-hover:text-brand-500 transition-colors font-sans">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-muted mt-0.5">{item.courseName}</p>

                <div className="flex items-center gap-3 mt-3 text-[11px] text-ink-faint font-medium">
                  <span>{item.fileSize}</span>
                  <span>•</span>
                  <span>{item.downloadsCount} downloads</span>
                  <span>•</span>
                  <span>{item.dateAdded}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleDownload(item)}
              disabled={downloadingId === item.id}
              className="p-3 rounded-2xl bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white border border-brand-200 hover:border-transparent transition-all shadow-xs flex-shrink-0 group-hover:scale-105"
              aria-label="Download asset"
            >
              {downloadingId === item.id ? (
                <div className="w-5 h-5 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <Download className="w-5 h-5" />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
