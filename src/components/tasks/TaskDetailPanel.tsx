import { Task } from "@/types/task.types";

export default function TaskDetailPanel({
  task,
  onStatusChange,
}: {
  task: Task | null;
  onStatusChange: (status: Task["status"]) => void;
}) {
  if (!task) return <div className="p-4">No task selected</div>;

  return (
    <div className="w-[380px] border-l p-5">
      <h2 className="font-semibold">{task.title}</h2>

      <div className="mt-4 space-y-2 text-sm">
        <p>Category: {task.category}</p>
        <p>Priority: {task.priority}</p>
        <p>Status: {task.status}</p>
      </div>

      <div className="mt-6 space-y-2">
        <button
          onClick={() => onStatusChange("In Progress")}
          className="w-full bg-blue-600 text-white py-2 rounded-lg"
        >
          Mark In Progress
        </button>

        <button
          onClick={() => onStatusChange("Completed")}
          className="w-full bg-green-600 text-white py-2 rounded-lg"
        >
          Complete Task
        </button>
      </div>
    </div>
  );
}