export type StatusType = 'Done' | 'Submitted' | 'In Progress' | 'Pending' | 'Graded' | 'Upcoming';

export interface Assignment {
  id: string;
  title: string;
  projectOrLesson: string;
  courseId: string;
  courseName: string;
  dueDate: string; // e.g. "May 1, 2026"
  rawDueDate: string; // ISO date for sorting
  status: 'Done' | 'In Progress' | 'Pending' | 'Graded';
  score?: number; // e.g. 95 / 100
  totalPoints: number;
  description: string;
  instructorName: string;
  instructorAvatar: string;
  submissionFiles?: { name: string; size: string; url: string }[];
  feedback?: string;
}

export interface Course {
  id: string;
  title: string;
  category: 'UX/UI Design' | 'Web Development' | 'Graphic Design' | 'Product Management' | 'Branding';
  badgeColor: string;
  instructor: {
    id: string;
    name: string;
    role: string;
    avatar: string;
    rating: number;
  };
  totalLessons: number;
  completedLessons: number;
  progressPercent: number;
  durationHours: string;
  rating: number;
  reviewsCount: number;
  thumbnail: string;
  colorGradient: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  enrolledDate?: string;
  syllabus: {
    moduleNumber: number;
    moduleTitle: string;
    lessons: {
      id: string;
      title: string;
      duration: string;
      isCompleted: boolean;
      videoUrl?: string;
    }[];
  }[];
}

export interface UpcomingLesson {
  id: string;
  title: string;
  courseTitle: string;
  time: string; // e.g. "2:00pm"
  date: string; // e.g. "Today"
  duration: string;
  instructor: {
    name: string;
    avatar: string;
  };
  meetLink: string;
  type: 'Lecture' | 'Workshop' | '1:1 Mentorship' | 'Project Review';
}

export interface TodoItem {
  id: string;
  title: string;
  course: string;
  dueDate: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

export interface DailyHours {
  day: string; // "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"
  hours: number;
  targetHours: number;
  isPeak?: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // "YYYY-MM-DD"
  time: string;
  type: 'class' | 'assignment' | 'exam' | 'mentorship';
  courseName: string;
  description?: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  courseId: string;
  courseName: string;
  status: 'Present' | 'Absent' | 'Late' | 'Excused';
  sessionTime: string;
  instructor: string;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  email: string;
  enrolledCoursesCount: number;
  attendancePercent: number;
  gpa: number;
  status: 'Active' | 'On Leave' | 'Graduated';
  batch: string;
  joinedDate: string;
}

export interface Instructor {
  id: string;
  name: string;
  avatar: string;
  role: string;
  specialization: string;
  rating: number;
  coursesCount: number;
  studentsCount: number;
  bio: string;
  availableHours: string;
}

export interface Note {
  id: string;
  title: string;
  courseName: string;
  content: string;
  updatedAt: string;
  tags: string[];
}

export interface Exam {
  id: string;
  title: string;
  courseName: string;
  date: string;
  time: string;
  duration: string;
  totalQuestions: number;
  totalMarks: number;
  status: 'Upcoming' | 'Completed' | 'In Progress';
  score?: number;
}

export interface DownloadableItem {
  id: string;
  title: string;
  category: string;
  courseName: string;
  fileType: 'PDF' | 'ZIP' | 'FIG' | 'MP4';
  fileSize: string;
  downloadsCount: number;
  dateAdded: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  type: 'assignment' | 'grade' | 'schedule' | 'announcement';
  read: boolean;
}
