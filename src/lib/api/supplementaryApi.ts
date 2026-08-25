import { CalendarEvent, Student, Instructor, AttendanceRecord, Note, Exam, DownloadableItem, NotificationItem } from "@/types";
import { initialCalendarEvents } from "@/data/calendarEvents";
import { initialStudents, initialInstructors } from "@/data/students";
import { initialAttendance, initialNotes, initialExams, initialDownloads, initialNotifications } from "@/data/attendance";

let calendarEventsStore = [...initialCalendarEvents];
let notesStore = [...initialNotes];
let notificationsStore = [...initialNotifications];

export async function getCalendarEvents(): Promise<CalendarEvent[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return [...calendarEventsStore];
}

export async function addCalendarEvent(event: Omit<CalendarEvent, "id">): Promise<CalendarEvent> {
  const newEvent: CalendarEvent = {
    ...event,
    id: `evt-${Date.now()}`,
  };
  calendarEventsStore.push(newEvent);
  return newEvent;
}

export async function getStudents(): Promise<Student[]> {
  await new Promise((resolve) => setTimeout(resolve, 60));
  return [...initialStudents];
}

export async function getInstructors(): Promise<Instructor[]> {
  await new Promise((resolve) => setTimeout(resolve, 60));
  return [...initialInstructors];
}

export async function getAttendance(): Promise<AttendanceRecord[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return [...initialAttendance];
}

export async function getNotes(): Promise<Note[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return [...notesStore];
}

export async function addNote(note: Omit<Note, "id" | "updatedAt">): Promise<Note> {
  const newNote: Note = {
    ...note,
    id: `note-${Date.now()}`,
    updatedAt: "Just now",
  };
  notesStore = [newNote, ...notesStore];
  return newNote;
}

export async function getExams(): Promise<Exam[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return [...initialExams];
}

export async function getDownloads(): Promise<DownloadableItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return [...initialDownloads];
}

export async function getNotifications(): Promise<NotificationItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 40));
  return [...notificationsStore];
}

export async function markNotificationRead(id: string): Promise<void> {
  notificationsStore = notificationsStore.map((n) => (n.id === id ? { ...n, read: true } : n));
}
