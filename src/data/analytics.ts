import { DailyHours, TodoItem } from "@/types";

export const initialHoursSpent: DailyHours[] = [
  { day: "Mon", hours: 2.5, targetHours: 4.0 },
  { day: "Tue", hours: 3.8, targetHours: 4.0 },
  { day: "Wed", hours: 1.5, targetHours: 4.0 },
  { day: "Thu", hours: 5.2, targetHours: 4.0, isPeak: true },
  { day: "Fri", hours: 4.0, targetHours: 4.0 },
  { day: "Sat", hours: 2.0, targetHours: 4.0 },
  { day: "Sun", hours: 3.2, targetHours: 4.0 },
];

export const initialTodos: TodoItem[] = [
  {
    id: "todo-1",
    title: "Assignment 3: Wireframes Draft",
    course: "UX Design",
    dueDate: "Tomorrow, 11:59 PM",
    completed: false,
    priority: "high",
  },
  {
    id: "todo-2",
    title: "Quiz 2: UX Research Methodologies",
    course: "UX Design",
    dueDate: "Aug 28, 2026",
    completed: false,
    priority: "medium",
  },
  {
    id: "todo-3",
    title: "Review Design Token Guidelines",
    course: "Design Systems",
    dueDate: "Sep 2, 2026",
    completed: true,
    priority: "low",
  },
  {
    id: "todo-4",
    title: "Submit Usability Feedback Video",
    course: "UX Design",
    dueDate: "Sep 5, 2026",
    completed: false,
    priority: "high",
  },
];

export const performanceMetrics = {
  overallScore: 8.8,
  maxScore: 10.0,
  percentage: 88,
  rankPercentile: "Top 5%",
  totalQuizzesTaken: 14,
  averageQuizScore: 92,
  completedAssignments: 18,
  attendanceRate: "96%",
  studyStreakDays: 12,
};
