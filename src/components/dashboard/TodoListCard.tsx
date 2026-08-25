"use client";

import React, { useState } from "react";
import { CheckSquare, Square, Plus, CheckCircle2, ListTodo } from "lucide-react";
import { TodoItem } from "@/types";
import { initialTodos } from "@/data/analytics";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

export function TodoListCard() {
  const [todos, setTodos] = useState<TodoItem[]>(initialTodos);
  const [newTitle, setNewTitle] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const { showToast } = useToast();

  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextState = !t.completed;
          if (nextState) {
            showToast("Task completed!", `Marked "${t.title}" as done.`, "success");
          }
          return { ...t, completed: nextState };
        }
        return t;
      })
    );
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created: TodoItem = {
      id: `todo-${Date.now()}`,
      title: newTitle.trim(),
      course: "General",
      dueDate: "This week",
      completed: false,
      priority: "medium",
    };

    setTodos((prev) => [created, ...prev]);
    setNewTitle("");
    setIsAdding(false);
    showToast("Task Added", `"${created.title}" added to your to-do list.`, "success");
  };

  const pendingCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="bg-white rounded-2xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
              <ListTodo className="w-3.5 h-3.5 text-brand-500" />
              To-do List
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-brand-50 text-brand-600 border border-brand-200">
              {pendingCount} pending
            </span>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="p-1 rounded-lg hover:bg-brand-50 text-brand-500 hover:text-brand-600 transition-colors"
            aria-label="Add task"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Add Task input form */}
        {isAdding && (
          <form onSubmit={handleAddTodo} className="mt-3 flex gap-2 animate-in fade-in duration-150">
            <input
              autoFocus
              type="text"
              placeholder="Enter new study task..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="flex-1 text-xs px-3 py-1.5 rounded-lg border border-brand-300 focus:border-brand-500 outline-none text-ink-title font-medium"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-brand-500 text-white rounded-lg text-xs font-bold hover:bg-brand-600 shadow-orange transition-colors"
            >
              Add
            </button>
          </form>
        )}

        {/* Task Items List */}
        <div className="mt-3.5 space-y-2 max-h-56 overflow-y-auto custom-scrollbar pr-1">
          {todos.map((todo) => (
            <div
              key={todo.id}
              onClick={() => handleToggle(todo.id)}
              className={cn(
                "flex items-start gap-2.5 p-2.5 rounded-xl border transition-all duration-150 cursor-pointer group select-none",
                todo.completed
                  ? "bg-surface-canvas/80 border-surface-divider opacity-60"
                  : "bg-white hover:bg-surface-canvas border-surface-border hover:border-brand-200"
              )}
            >
              <button
                type="button"
                className="mt-0.5 text-ink-faint group-hover:text-brand-500 transition-colors"
              >
                {todo.completed ? (
                  <CheckSquare className="w-4 h-4 text-brand-500" />
                ) : (
                  <Square className="w-4 h-4" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <p
                  className={cn(
                    "text-xs font-semibold transition-colors",
                    todo.completed
                      ? "line-through text-ink-muted"
                      : "text-ink-title group-hover:text-brand-600"
                  )}
                >
                  {todo.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] text-ink-faint font-medium">
                    {todo.course}
                  </span>
                  <span className="text-[10px] text-ink-faint">•</span>
                  <span className="text-[10px] text-brand-600 font-medium">
                    {todo.dueDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-surface-divider flex items-center justify-between text-xs text-ink-muted">
        <span className="flex items-center gap-1 text-[11px]">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          {todos.filter((t) => t.completed).length} tasks done
        </span>
        <button
          onClick={() => setIsAdding(true)}
          className="text-xs font-bold text-brand-500 hover:text-brand-600"
        >
          + Add New
        </button>
      </div>
    </div>
  );
}
