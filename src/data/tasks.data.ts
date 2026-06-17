import { Task } from "../types/task.types";

export const tasksData: Record<string, Task[]> = {
  today: [
    {
      id: "1",
      title: "Review PRD for Phoenix",
      category: "Work",
      priority: "High",
      due: "9:00 AM",
      status: "Pending",
    },
    {
      id: "2",
      title: "Client call - Project Phoenix",
      category: "Work",
      priority: "High",
      due: "10:30 AM",
      status: "Pending",
    },
  ],
  tomorrow: [],
  week: [],
};