"use client";

import React, { useState } from "react";
import { initialNotes } from "@/data/attendance";
import { Note } from "@/types";
import {
  StickyNote,
  Search,
  Plus,
  Tag,
  BookOpen,
  Calendar,
  X,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCourse, setNewCourse] = useState("User Experience (UX) Design");
  const [newContent, setNewContent] = useState("");
  const [newTags, setNewTags] = useState("UX Research, Notes");

  const { showToast } = useToast();

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const created: Note = {
      id: `note-${Date.now()}`,
      title: newTitle.trim(),
      courseName: newCourse,
      content: newContent.trim(),
      updatedAt: "Just now",
      tags: newTags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    setNotes((prev) => [created, ...prev]);
    setNewTitle("");
    setNewContent("");
    setIsAddModalOpen(false);
    showToast("Note Saved", `"${created.title}" added to your study notebook.`, "success");
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.courseName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
            Study Notes & Cheat Sheets
          </h1>
          <p className="text-sm text-ink-muted mt-1 font-medium">
            Capture lesson takeaways, design guidelines, and code snippets
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-orange flex items-center gap-2 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>
      </div>

      {/* Search Filter */}
      <div className="bg-white p-4 rounded-2xl border border-surface-border shadow-card flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search notes, tags, or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs font-medium bg-surface-canvas rounded-xl border border-surface-border focus:border-brand-500 outline-none text-ink-title"
          />
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredNotes.map((note) => (
          <div
            key={note.id}
            className="bg-white rounded-3xl p-6 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-surface-divider text-xs">
                <span className="font-bold text-brand-600 truncate max-w-[180px]">
                  {note.courseName}
                </span>
                <span className="text-ink-faint text-[11px]">{note.updatedAt}</span>
              </div>

              <h3 className="font-bold text-base text-ink-title mt-3 group-hover:text-brand-500 transition-colors font-sans">
                {note.title}
              </h3>

              <p className="text-xs text-ink-body mt-2 leading-relaxed whitespace-pre-line line-clamp-4">
                {note.content}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-surface-divider flex items-center gap-1.5 flex-wrap">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md bg-surface-canvas text-ink-muted text-[10px] font-semibold border border-surface-border"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Add Note Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-ink-title/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-modal border border-surface-border w-full max-w-lg p-6 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
              <h3 className="text-base font-bold text-ink-title">Create New Study Note</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-ink-muted hover:text-ink-title"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddNote} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Design Tokens Checklist"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">Course</label>
                <select
                  value={newCourse}
                  onChange={(e) => setNewCourse(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                >
                  <option value="User Experience (UX) Design">User Experience (UX) Design</option>
                  <option value="Visual Design and Branding">Visual Design and Branding</option>
                  <option value="Frontend Development with React">Frontend Development with React</option>
                  <option value="Design Systems Architecture">Design Systems Architecture</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">Note Content</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Type your notes, takeaways, or code snippets here..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-ink-muted block mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  placeholder="UX, Figma, Tokens"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-border text-xs text-ink-title font-medium outline-none focus:border-brand-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-surface-border text-xs font-bold text-ink-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-500 text-white text-xs font-bold shadow-orange hover:bg-brand-600"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
