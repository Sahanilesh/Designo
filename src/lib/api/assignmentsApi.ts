import { Assignment } from "@/types";
import { initialAssignments } from "@/data/assignments";

let assignmentsStore: Assignment[] = [...initialAssignments];

export async function getAssignments(params?: {
  search?: string;
  status?: string;
  courseId?: string;
}): Promise<Assignment[]> {
  await new Promise((resolve) => setTimeout(resolve, 80));

  let list = [...assignmentsStore];

  if (params?.search) {
    const q = params.search.toLowerCase();
    list = list.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.projectOrLesson.toLowerCase().includes(q) ||
        a.courseName.toLowerCase().includes(q)
    );
  }

  if (params?.status && params.status !== "All") {
    list = list.filter((a) => a.status.toLowerCase() === params.status?.toLowerCase());
  }

  if (params?.courseId && params.courseId !== "All") {
    list = list.filter((a) => a.courseId === params.courseId);
  }

  return list;
}

export async function getAssignmentById(id: string): Promise<Assignment | null> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  const found = assignmentsStore.find((a) => a.id === id);
  return found ? { ...found } : null;
}

export async function submitAssignment(
  id: string,
  fileName: string,
  fileSize: string = "3.5 MB"
): Promise<Assignment | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const idx = assignmentsStore.findIndex((a) => a.id === id);
  if (idx === -1) return null;

  const current = assignmentsStore[idx];
  const updated: Assignment = {
    ...current,
    status: "Done",
    submissionFiles: [
      ...(current.submissionFiles || []),
      { name: fileName, size: fileSize, url: "#" },
    ],
    feedback: "Your assignment has been received and is queued for instructor review.",
  };

  assignmentsStore[idx] = updated;
  return { ...updated };
}
