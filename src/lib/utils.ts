import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getStatusStyle(status: string) {
  switch (status.toLowerCase()) {
    case "done":
    case "submitted":
    case "present":
    case "active":
    case "completed":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "in progress":
    case "ongoing":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "pending":
    case "late":
    case "upcoming":
      return "bg-orange-50 text-orange-700 border-orange-200";
    case "absent":
    case "overdue":
    case "failed":
      return "bg-rose-50 text-rose-700 border-rose-200";
    case "graded":
      return "bg-purple-50 text-purple-700 border-purple-200";
    default:
      return "bg-gray-50 text-gray-700 border-gray-200";
  }
}
