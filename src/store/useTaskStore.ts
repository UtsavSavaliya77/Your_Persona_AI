"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { mockTasks } from "@/data/mockTasks";
import type {
  CreateTaskInput,
  Task,
  TaskFilterState,
  TaskId,
  TaskStatus,
  UpdateTaskInput,
} from "@/types/task.types";

function getInitialTasks(): Task[] {
  return mockTasks.map((task) => ({
    ...task,
    tags: [...task.tags],
  })) as Task[];
}

const defaultFilters: TaskFilterState = {
  search: "",
  status: "all",
  priority: "all",
  category: "all",
};

interface TaskStore {
  tasks: Task[];
  filters: TaskFilterState;

  addTask: (input: CreateTaskInput) => TaskId;
  updateTask: (taskId: TaskId, updates: UpdateTaskInput) => void;
  deleteTask: (taskId: TaskId) => void;
  toggleStatus: (taskId: TaskId) => void;
  setStatus: (taskId: TaskId, status: TaskStatus) => void;
  setFilters: (filters: Partial<TaskFilterState>) => void;
  resetFilters: () => void;
  resetTasks: () => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: getInitialTasks(),
      filters: defaultFilters,

      addTask: (input) => {
        const newTask: Task = {
          id: `task_${Date.now()}`,
          title: input.title,
          description: input.description,
          dueDate: input.dueDate,
          dueTime: input.dueTime,
          priority: input.priority,
          category: input.category,
          reminderType: input.reminderType,
          repeatRule: input.repeatRule,
          status: input.status ?? "todo",
          contextNotes: input.contextNotes ?? "",
          estimatedMinutes: input.estimatedMinutes ?? 30,
          tags: input.tags ?? [],
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          tasks: [newTask, ...state.tasks],
        }));

        return newTask.id;
      },

      updateTask: (taskId, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  ...updates,
                  tags: updates.tags ?? task.tags,
                }
              : task,
          ),
        }));
      },

      deleteTask: (taskId) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== taskId),
        }));
      },

      toggleStatus: (taskId) => {
        const task = get().tasks.find((item) => item.id === taskId);

        if (!task) return;

        const nextStatus: TaskStatus =
          task.status === "todo"
            ? "in-progress"
            : task.status === "in-progress"
              ? "done"
              : "todo";

        get().setStatus(taskId, nextStatus);
      },

      setStatus: (taskId, status) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, status } : task,
          ),
        }));
      },

      setFilters: (filters) => {
        set((state) => ({
          filters: {
            ...state.filters,
            ...filters,
          },
        }));
      },

      resetFilters: () => {
        set({
          filters: defaultFilters,
        });
      },

      resetTasks: () => {
        set({
          tasks: getInitialTasks(),
        });
      },
    }),
    {
      name: "your-persona-task-store",
    },
  ),
);