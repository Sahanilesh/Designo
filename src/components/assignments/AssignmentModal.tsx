"use client";

import React, { useState } from "react";
import { Assignment } from "@/types";
import {
  X,
  FileCheck2,
  Calendar,
  User,
  Upload,
  CheckCircle2,
  Paperclip,
  Download,
  AlertCircle,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { cn, getStatusStyle } from "@/lib/utils";

interface AssignmentModalProps {
  assignment: Assignment | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: (updated: Assignment) => void;
}

export function AssignmentModal({
  assignment,
  isOpen,
  onClose,
  onSubmitSuccess,
}: AssignmentModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  if (!isOpen || !assignment) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile && assignment.status !== "Done") {
      showToast("Please choose a file", "Upload a PDF or Figma file before submitting.", "error");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const updated: Assignment = {
        ...assignment,
        status: "Done",
        submissionFiles: [
          ...(assignment.submissionFiles || []),
          {
            name: selectedFile ? selectedFile.name : "Assignment_Submission_v1.pdf",
            size: selectedFile ? `${(selectedFile.size / 1024 / 1024).toFixed(1)} MB` : "3.2 MB",
            url: "#",
          },
        ],
        feedback: "Your work has been submitted successfully! Instructor review is pending.",
      };

      onSubmitSuccess(updated);
      showToast("Assignment Submitted!", `"${assignment.title}" is now marked as Done.`, "success");
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-ink-title/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-modal border border-surface-border w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 border-b border-surface-divider flex items-start justify-between bg-surface-canvas/50">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 border border-brand-200 shadow-xs">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-bold border", getStatusStyle(assignment.status))}>
                  {assignment.status}
                </span>
                <span className="text-xs font-medium text-ink-muted">
                  {assignment.courseName}
                </span>
              </div>
              <h2 className="text-xl font-bold text-ink-title mt-1 font-sans">
                {assignment.title}
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                Module: <b>{assignment.projectOrLesson}</b>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-ink-muted hover:text-ink-title hover:bg-white border border-transparent hover:border-surface-border transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-surface-canvas border border-surface-border">
            <div>
              <span className="text-[11px] text-ink-faint font-semibold uppercase tracking-wider block">
                Due Date
              </span>
              <span className="text-xs font-bold text-ink-title flex items-center gap-1.5 mt-1">
                <Calendar className="w-3.5 h-3.5 text-brand-500" />
                {assignment.dueDate}
              </span>
            </div>

            <div>
              <span className="text-[11px] text-ink-faint font-semibold uppercase tracking-wider block">
                Instructor
              </span>
              <span className="text-xs font-bold text-ink-title flex items-center gap-1.5 mt-1">
                <User className="w-3.5 h-3.5 text-brand-500" />
                {assignment.instructorName}
              </span>
            </div>

            <div>
              <span className="text-[11px] text-ink-faint font-semibold uppercase tracking-wider block">
                Max Score
              </span>
              <span className="text-xs font-bold text-emerald-600 mt-1 block">
                {assignment.score ? `${assignment.score} / ` : ""}{assignment.totalPoints} Points
              </span>
            </div>
          </div>

          {/* Description / Instructions */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
              Assignment Instructions
            </h4>
            <p className="text-sm text-ink-body leading-relaxed p-4 rounded-2xl bg-white border border-surface-border">
              {assignment.description}
            </p>
          </div>

          {/* Existing Submissions */}
          {assignment.submissionFiles && assignment.submissionFiles.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                Submitted Files
              </h4>
              <div className="space-y-2">
                {assignment.submissionFiles.map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <Paperclip className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold text-ink-title">{f.name}</span>
                      <span className="text-ink-muted text-[11px]">({f.size})</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                      Uploaded
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Feedback section if available */}
          {assignment.feedback && (
            <div className="p-4 rounded-2xl bg-brand-50 border border-brand-200">
              <span className="text-xs font-bold text-brand-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-500" />
                Instructor Feedback
              </span>
              <p className="text-xs text-ink-body mt-1 leading-relaxed">
                {assignment.feedback}
              </p>
            </div>
          )}

          {/* Upload Dropzone */}
          {assignment.status !== "Done" && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                Upload Your Submission
              </h4>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                className={cn(
                  "border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer",
                  dragActive
                    ? "border-brand-500 bg-brand-50/50"
                    : "border-surface-border hover:border-brand-300 bg-surface-canvas/50"
                )}
              >
                <input
                  type="file"
                  id="assignment-file"
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".pdf,.zip,.fig,.png,.jpg"
                />
                <label htmlFor="assignment-file" className="cursor-pointer block">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-surface-border text-brand-500 flex items-center justify-center mx-auto shadow-xs mb-3">
                    <Upload className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-bold text-ink-title">
                    {selectedFile ? selectedFile.name : "Click to upload or drag & drop"}
                  </p>
                  <p className="text-xs text-ink-muted mt-1">
                    Supports PDF, Figma (.fig), ZIP, PNG (max 50MB)
                  </p>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-surface-divider bg-surface-canvas/60 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-surface-border bg-white hover:bg-surface-canvas text-ink-body text-xs font-bold transition-colors"
          >
            Close
          </button>

          {assignment.status !== "Done" ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white text-xs font-bold shadow-orange transition-all flex items-center gap-2"
            >
              {isSubmitting ? (
                <span>Submitting...</span>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  <span>Submit Assignment</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={() => showToast("Downloading Submission", "Your submission file is downloading.", "info")}
              className="px-4 py-2.5 rounded-xl bg-brand-50 text-brand-600 hover:bg-brand-100 border border-brand-200 text-xs font-bold transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Files</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
