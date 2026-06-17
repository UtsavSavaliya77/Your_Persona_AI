import { Task } from "@/types/task.types";

export default function TaskRow({
  task,
  onSelect,
  onComplete,
}: {
  task: Task;
  onSelect: () => void;
  onComplete: () => void;
}) {
  return (
    <div className="grid grid-cols-5 gap-4 py-3 px-2 hover:bg-gray-50 rounded-lg items-center overflow-x-auto" style={{width: 100}}>

      {/* CHECKBOX */}
      <input
        type="checkbox"
        checked={task.status === "Completed"}
        onChange={onComplete}
      />

      {/* TITLE */}
      <div onClick={onSelect} className="cursor-pointer">
        {task.title}
      </div>

      <div>{task.category}</div>
      <div>{task.priority}</div>
      <div>{task.due}</div>
    </div>
  );
}