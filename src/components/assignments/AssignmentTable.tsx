"use client";

import React, { useState, useMemo } from "react";
import { Assignment } from "@/types";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Upload,
  CheckCircle2,
  Clock,
  ArrowUpDown,
  FileCheck2,
  Sparkles,
} from "lucide-react";
import { AssignmentModal } from "./AssignmentModal";
import { cn, getStatusStyle } from "@/lib/utils";

interface AssignmentTableProps {
  initialData: Assignment[];
}

type SortField = "title" | "dueDate" | "status";

export function AssignmentTable({ initialData }: AssignmentTableProps) {
  const [assignments, setAssignments] = useState<Assignment[]>(initialData);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  const [sortField, setSortField] = useState<SortField>("dueDate");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const coursesList = useMemo(() => {
    const set = new Set(assignments.map((a) => a.courseName));
    return ["All", ...Array.from(set)];
  }, [assignments]);

  // Filtering & Sorting
  const filteredData = useMemo(() => {
    return assignments
      .filter((item) => {
        const matchesSearch =
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.projectOrLesson.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.courseName.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus =
          statusFilter === "All" ||
          item.status.toLowerCase() === statusFilter.toLowerCase();

        const matchesCourse =
          courseFilter === "All" || item.courseName === courseFilter;

        return matchesSearch && matchesStatus && matchesCourse;
      })
      .sort((a, b) => {
        if (sortField === "title") {
          return sortOrder === "asc"
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title);
        }
        if (sortField === "dueDate") {
          return sortOrder === "asc"
            ? a.rawDueDate.localeCompare(b.rawDueDate)
            : b.rawDueDate.localeCompare(a.rawDueDate);
        }
        if (sortField === "status") {
          return sortOrder === "asc"
            ? a.status.localeCompare(b.status)
            : b.status.localeCompare(a.status);
        }
        return 0;
      });
  }, [assignments, searchQuery, statusFilter, courseFilter, sortField, sortOrder]);

  // Pagination slice
  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;
  const paginatedData = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const handleOpenModal = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setIsModalOpen(true);
  };

  const handleUpdateAssignment = (updated: Assignment) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === updated.id ? updated : a))
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
            Assignments
          </h1>
          <p className="text-sm text-ink-muted mt-1 font-medium">
            View and manage your course assignments
          </p>
        </div>

        {/* Top summary stats */}
        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-white border border-surface-border shadow-xs text-xs font-semibold text-ink-body flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>
              {assignments.filter((a) => a.status === "Done").length} Completed
            </span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-white border border-surface-border shadow-xs text-xs font-semibold text-ink-body flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            <span>
              {assignments.filter((a) => a.status !== "Done").length} Action Required
            </span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-surface-border shadow-card flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search assignments or modules..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 text-xs font-medium bg-surface-canvas rounded-xl border border-surface-border focus:border-brand-500 outline-none text-ink-title placeholder:text-ink-faint transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 w-full md:w-auto flex-wrap sm:flex-nowrap">
          {/* Status Filter */}
          <div className="flex items-center gap-2 flex-1 sm:flex-initial">
            <span className="text-xs font-bold text-ink-muted whitespace-nowrap">
              Status:
            </span>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="text-xs font-semibold bg-surface-canvas border border-surface-border rounded-xl px-3 py-2 text-ink-body outline-none hover:border-brand-300 transition-colors w-full sm:w-auto"
            >
              <option value="All">All Statuses</option>
              <option value="Done">Done</option>
              <option value="In Progress">In Progress</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          {/* Course Filter */}
          <div className="flex items-center gap-2 flex-1 sm:flex-initial">
            <span className="text-xs font-bold text-ink-muted whitespace-nowrap">
              Course:
            </span>
            <select
              value={courseFilter}
              onChange={(e) => {
                setCourseFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="text-xs font-semibold bg-surface-canvas border border-surface-border rounded-xl px-3 py-2 text-ink-body outline-none hover:border-brand-300 transition-colors w-full sm:w-auto max-w-[200px] truncate"
            >
              {coursesList.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Data Table */}
      <div className="bg-white rounded-2xl border border-surface-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-surface-canvas/80 border-b border-surface-divider text-ink-muted font-bold uppercase tracking-wider text-[11px] select-none">
                <th
                  onClick={() => handleSort("title")}
                  className="py-4 px-6 cursor-pointer hover:text-ink-title transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span>Assignment Title</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-ink-faint" />
                  </div>
                </th>
                <th className="py-4 px-6">Project / Lesson</th>
                <th
                  onClick={() => handleSort("dueDate")}
                  className="py-4 px-6 cursor-pointer hover:text-ink-title transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span>Due Date</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-ink-faint" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort("status")}
                  className="py-4 px-6 cursor-pointer hover:text-ink-title transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span>Status</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-ink-faint" />
                  </div>
                </th>
                <th className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-surface-divider">
              {paginatedData.length > 0 ? (
                paginatedData.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleOpenModal(item)}
                    className="hover:bg-brand-50/40 transition-colors cursor-pointer group"
                  >
                    {/* Assignment Title */}
                    <td className="py-4 px-6 font-bold text-ink-title group-hover:text-brand-600 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-surface-canvas group-hover:bg-brand-500 group-hover:text-white text-ink-muted flex items-center justify-center transition-colors">
                          <FileCheck2 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-ink-title group-hover:text-brand-600">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-ink-muted font-normal">
                            {item.courseName}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Project / Lesson */}
                    <td className="py-4 px-6 font-medium text-ink-body">
                      {item.projectOrLesson}
                    </td>

                    {/* Due Date */}
                    <td className="py-4 px-6 font-medium text-ink-body">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-ink-faint" />
                        <span>{item.dueDate}</span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-6">
                      <span
                        className={cn(
                          "px-2.5 py-1 rounded-full text-[11px] font-bold border inline-flex items-center gap-1.5",
                          getStatusStyle(item.status)
                        )}
                      >
                        {item.status === "Done" && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        )}
                        {item.status === "In Progress" && (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        )}
                        {item.status === "Pending" && (
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                        )}
                        <span>{item.status}</span>
                      </span>
                    </td>

                    {/* Action Button */}
                    <td className="py-4 px-6 text-right">
                      {item.status === "Done" ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenModal(item);
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-surface-canvas hover:bg-surface-muted text-ink-muted hover:text-ink-title border border-surface-border text-xs font-bold transition-all inline-flex items-center gap-1.5 shadow-xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Submitted</span>
                        </button>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenModal(item);
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-orange transition-all inline-flex items-center gap-1.5"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-ink-muted">
                    <p className="text-sm font-semibold text-ink-title">
                      No assignments found
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      Try adjusting your search query or filter options.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer & Pagination */}
        <div className="p-4 border-t border-surface-divider bg-surface-canvas/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs select-none">
          {/* Rows per page selector */}
          <div className="flex items-center gap-2 text-ink-muted">
            <span>Show:</span>
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="bg-white border border-surface-border rounded-lg px-2 py-1 text-ink-body font-bold outline-none"
            >
              <option value={5}>5 rows</option>
              <option value={10}>10 rows</option>
              <option value={20}>20 rows</option>
            </select>
            <span>
              Showing {filteredData.length > 0 ? (currentPage - 1) * rowsPerPage + 1 : 0} to{" "}
              {Math.min(currentPage * rowsPerPage, filteredData.length)} of{" "}
              {filteredData.length} records
            </span>
          </div>

          {/* Page numbers */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-surface-border bg-white text-ink-body hover:bg-surface-canvas disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={cn(
                  "w-7 h-7 rounded-lg text-xs font-bold transition-all",
                  currentPage === pageNum
                    ? "bg-brand-500 text-white shadow-orange"
                    : "bg-white text-ink-body hover:bg-surface-canvas border border-surface-border"
                )}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-surface-border bg-white text-ink-body hover:bg-surface-canvas disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Assignment Modal */}
      <AssignmentModal
        assignment={selectedAssignment}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitSuccess={handleUpdateAssignment}
      />
    </div>
  );
}
