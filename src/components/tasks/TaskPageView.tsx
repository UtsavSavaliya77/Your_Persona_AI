"use client";

import TaskFilters from "./TaskFilters";
import TaskRow from "./TaskRow";
import TaskDetailPanel from "./TaskDetailPanel";
import { useTasks } from "@/hooks/useTasks";

export default function TasksPage() {
  const {
    filter,
    setFilter,
    search,
    setSearch,
    visibleTasks,
    selectedTask,
    setSelectedTask,
    toggleStatus,
  } = useTasks();

  return (
    <div className="flex h-screen bg-gray-50">

      {/* LEFT */}
      <div className="flex-1 p-6 overflow-auto">

        <h1 className="text-2xl font-semibold">Tasks</h1>

        <TaskFilters
          filter={filter}
          setFilter={setFilter}
          search={search}
          setSearch={setSearch}
        />

        {/* 🔥 SINGLE WORKING LIST */}
        <div className="mt-6 space-y-2 overflow-x-auto">
        <div style={{ width: 100}} className="flex items-end gap-3">
          {visibleTasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onSelect={() => setSelectedTask(task)}
              onComplete={() => toggleStatus(task)}
            />
          ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <TaskDetailPanel
        task={selectedTask}
        onStatusChange={() =>
          selectedTask && toggleStatus(selectedTask)
        }
      />
    </div>
  );
}