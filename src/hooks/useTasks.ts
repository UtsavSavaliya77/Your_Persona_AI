"use client";

import { useMemo, useState } from "react";
import { tasksData } from "@/data/tasks.data";
import { Task } from "@/types/task.types";

type Filter = "All" | "Work" | "Personal" | "Health" | "Family" | "Learning";

export function useTasks() {
  const [tasks, setTasks] = useState(tasksData);

  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // 🔥 FLATTEN ALL TASKS (CRITICAL FIX)
  const allTasks = useMemo(() => {
    return Object.values(tasks).flat();
  }, [tasks]);

  // 🔥 FILTER + SEARCH (ONLY SOURCE USED IN UI)
  const visibleTasks = useMemo(() => {
    return allTasks.filter((t) => {
      const matchFilter = filter === "All" || t.category === filter;

      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase());

      return matchFilter && matchSearch;
    });
  }, [allTasks, filter, search]);

  // 🔥 ADD TASK
  const addTask = () => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: "New Task",
      category: "Work",
      priority: "Medium",
      due: "Today",
      status: "Pending",
    };

    setTasks((prev) => ({
      ...prev,
      today: [newTask, ...prev.today],
    }));
  };

  // 🔥 TOGGLE STATUS (FIXED)
  const toggleStatus = (task: Task) => {
    setTasks((prev) => {
      const updated = { ...prev };

      Object.keys(updated).forEach((key) => {
        updated[key as keyof typeof updated] = updated[
          key as keyof typeof updated
        ].map((t) =>
          t.id === task.id
            ? {
                ...t,
                status:
                  t.status === "Completed"
                    ? "Pending"
                    : "Completed",
              }
            : t
        );
      });

      return updated;
    });
  };

  return {
    filter,
    setFilter,

    search,
    setSearch,

    visibleTasks, // ✅ ONLY THIS USED IN UI

    selectedTask,
    setSelectedTask,

    addTask,
    toggleStatus,
  };
}