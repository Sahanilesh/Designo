import { DailyHours, TodoItem } from "@/types";
import { initialHoursSpent, initialTodos, performanceMetrics } from "@/data/analytics";

let todosStore: TodoItem[] = [...initialTodos];

export async function getHoursSpent(): Promise<DailyHours[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return [...initialHoursSpent];
}

export async function getPerformanceMetrics() {
  await new Promise((resolve) => setTimeout(resolve, 40));
  return { ...performanceMetrics };
}

export async function getTodos(): Promise<TodoItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return [...todosStore];
}

export async function toggleTodo(id: string): Promise<TodoItem | null> {
  const idx = todosStore.findIndex((t) => t.id === id);
  if (idx === -1) return null;

  todosStore[idx] = {
    ...todosStore[idx],
    completed: !todosStore[idx].completed,
  };
  return { ...todosStore[idx] };
}

export async function addTodo(title: string, course: string = "General"): Promise<TodoItem> {
  const newTodo: TodoItem = {
    id: `todo-${Date.now()}`,
    title,
    course,
    dueDate: "Upcoming",
    completed: false,
    priority: "medium",
  };
  todosStore = [newTodo, ...todosStore];
  return newTodo;
}
