import TaskRow from "./TaskRow";
import { Task } from "@/types/task.types";

export default function TaskSection({
  title,
  tasks,
  onSelect,
  onAdd,
  onComplete,
}: {
  title: string;
  tasks: Task[];
  onSelect: (t: Task) => void;
  onAdd: () => void;
  onComplete: (t: Task) => void;
}) {
  return (
    <div className="mt-8">
      <div className="flex justify-between mb-2">
        <h2 className="font-semibold">{title}</h2>

        <button onClick={onAdd} className="text-purple-600 text-sm">
          + Add Task
        </button>
      </div>

      <div className="space-y-2">
        {tasks.map((t) => (
          <TaskRow
          key={t.id}
          task={t}
          onSelect={() => onSelect(t)}
          onComplete={() => onComplete(t)}   // ✅ FIXED
        />
        ))}
      </div>
    </div>
  );
}