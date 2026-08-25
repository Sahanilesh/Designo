import { AttendanceRecord, Note, Exam, DownloadableItem, NotificationItem } from "@/types";

export const initialAttendance: AttendanceRecord[] = [
  { id: "att-1", date: "2026-08-25", courseId: "course-1", courseName: "User Experience (UX) Design", status: "Present", sessionTime: "02:00 PM - 03:30 PM", instructor: "Sophia Martinez" },
  { id: "att-2", date: "2026-08-23", courseId: "course-2", courseName: "Visual Design and Branding", status: "Present", sessionTime: "04:30 PM - 06:00 PM", instructor: "Marcus Vance" },
  { id: "att-3", date: "2026-08-21", courseId: "course-3", courseName: "Frontend Development with React", status: "Present", sessionTime: "10:00 AM - 12:00 PM", instructor: "Alex Rivera" },
  { id: "att-4", date: "2026-08-18", courseId: "course-1", courseName: "User Experience (UX) Design", status: "Late", sessionTime: "02:00 PM - 03:30 PM", instructor: "Sophia Martinez" },
  { id: "att-5", date: "2026-08-16", courseId: "course-4", courseName: "Design Systems Architecture", status: "Present", sessionTime: "11:00 AM - 12:30 PM", instructor: "Elena Rostova" },
  { id: "att-6", date: "2026-08-14", courseId: "course-2", courseName: "Visual Design and Branding", status: "Present", sessionTime: "04:30 PM - 06:00 PM", instructor: "Marcus Vance" },
  { id: "att-7", date: "2026-08-10", courseId: "course-1", courseName: "User Experience (UX) Design", status: "Excused", sessionTime: "02:00 PM - 03:30 PM", instructor: "Sophia Martinez" },
];

export const initialNotes: Note[] = [
  {
    id: "note-1",
    title: "Key Insights: User Research Methodologies",
    courseName: "User Experience (UX) Design",
    content: "When conducting generative interviews, always probe for the 'why' behind user friction. Avoid leading questions like 'Do you find this easy?'. Instead ask 'Walk me through how you accomplish this task today.'",
    updatedAt: "Aug 24, 2026",
    tags: ["UX Research", "Interviews", "Synthesizing"],
  },
  {
    id: "note-2",
    title: "Typography Scale Rules & Contrast",
    courseName: "Visual Design and Branding",
    content: "Use a 1.250 Major Third scale for web body copy. Ensure minimum 4.5:1 contrast for normal text and 3:1 for large text (18pt+). Avoid pure #000000 on pure #FFFFFF to prevent eye strain.",
    updatedAt: "Aug 22, 2026",
    tags: ["Typography", "WCAG", "Design Tokens"],
  },
  {
    id: "note-3",
    title: "React Server Components vs Client Boundary",
    courseName: "Frontend Development with React",
    content: "Keep client components at the leaves of your component tree. Fetch data in Server Components and pass down as props to minimize bundle size.",
    updatedAt: "Aug 19, 2026",
    tags: ["Next.js", "Performance", "React 19"],
  },
];

export const initialExams: Exam[] = [
  {
    id: "exam-1",
    title: "UX Research & Information Architecture Certification",
    courseName: "User Experience (UX) Design",
    date: "Sep 02, 2026",
    time: "10:00 AM - 12:00 PM",
    duration: "120 Mins",
    totalQuestions: 40,
    totalMarks: 100,
    status: "Upcoming",
  },
  {
    id: "exam-2",
    title: "Visual Hierarchy & Typography Quiz",
    courseName: "Visual Design and Branding",
    date: "Aug 15, 2026",
    time: "03:00 PM - 04:00 PM",
    duration: "60 Mins",
    totalQuestions: 25,
    totalMarks: 50,
    status: "Completed",
    score: 48,
  },
  {
    id: "exam-3",
    title: "Design Systems & Tokenization Practical Test",
    courseName: "Design Systems Architecture",
    date: "Sep 20, 2026",
    time: "02:00 PM - 04:30 PM",
    duration: "150 Mins",
    totalQuestions: 15,
    totalMarks: 100,
    status: "Upcoming",
  },
];

export const initialDownloads: DownloadableItem[] = [
  {
    id: "dl-1",
    title: "Designo LMS Complete UI Kit & Design System",
    category: "Design Files",
    courseName: "User Experience (UX) Design",
    fileType: "FIG",
    fileSize: "42.8 MB",
    downloadsCount: 1420,
    dateAdded: "Aug 10, 2026",
  },
  {
    id: "dl-2",
    title: "User Interview Script & Synthesis Template",
    category: "Templates",
    courseName: "User Experience (UX) Design",
    fileType: "PDF",
    fileSize: "3.2 MB",
    downloadsCount: 890,
    dateAdded: "Aug 15, 2026",
  },
  {
    id: "dl-3",
    title: "Modern Typography & Color Pairing Cheatsheet",
    category: "Cheatsheet",
    courseName: "Visual Design and Branding",
    fileType: "PDF",
    fileSize: "1.8 MB",
    downloadsCount: 2340,
    dateAdded: "Aug 18, 2026",
  },
  {
    id: "dl-4",
    title: "Next.js 15 Full-Stack Starter Template",
    category: "Code Repositories",
    courseName: "Frontend Development with React",
    fileType: "ZIP",
    fileSize: "14.5 MB",
    downloadsCount: 1780,
    dateAdded: "Aug 20, 2026",
  },
];

export const initialNotifications: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Assignment Graded: User Research",
    message: "Sophia Martinez gave you a 96/100 with detailed written feedback.",
    timeAgo: "10 mins ago",
    type: "grade",
    read: false,
  },
  {
    id: "notif-2",
    title: "Upcoming Live Session",
    message: "'UX Design from Scratch' starts in 45 minutes with Sophia.",
    timeAgo: "45 mins ago",
    type: "schedule",
    read: false,
  },
  {
    id: "notif-3",
    title: "New Assignment Posted",
    message: "Creating Wireframes & User Flows is now open for submissions.",
    timeAgo: "2 hours ago",
    type: "assignment",
    read: true,
  },
  {
    id: "notif-4",
    title: "Cohort Announcement",
    message: "Designo Designathon 2026 registrations are now live!",
    timeAgo: "1 day ago",
    type: "announcement",
    read: true,
  },
];
