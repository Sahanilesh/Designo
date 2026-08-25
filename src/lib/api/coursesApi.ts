import { Course, UpcomingLesson } from "@/types";
import { initialCourses, upcomingLessonsData } from "@/data/courses";

// In-memory store for client mutations
let coursesStore: Course[] = [...initialCourses];

export async function getCourses(): Promise<Course[]> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 80));
  return [...coursesStore];
}

export async function getCourseById(id: string): Promise<Course | null> {
  await new Promise((resolve) => setTimeout(resolve, 60));
  const found = coursesStore.find((c) => c.id === id);
  return found ? { ...found } : null;
}

export async function getUpcomingLessons(): Promise<UpcomingLesson[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return [...upcomingLessonsData];
}

export async function updateLessonProgress(courseId: string, lessonId: string, completed: boolean): Promise<Course | null> {
  const courseIndex = coursesStore.findIndex((c) => c.id === courseId);
  if (courseIndex === -1) return null;

  const course = coursesStore[courseIndex];
  let totalCount = 0;
  let completedCount = 0;

  const updatedSyllabus = course.syllabus.map((mod) => {
    const updatedLessons = mod.lessons.map((l) => {
      totalCount++;
      if (l.id === lessonId) {
        if (completed) completedCount++;
        return { ...l, isCompleted: completed };
      }
      if (l.isCompleted) completedCount++;
      return l;
    });
    return { ...mod, lessons: updatedLessons };
  });

  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : course.progressPercent;

  coursesStore[courseIndex] = {
    ...course,
    completedLessons: completedCount,
    progressPercent,
    syllabus: updatedSyllabus,
  };

  return { ...coursesStore[courseIndex] };
}
