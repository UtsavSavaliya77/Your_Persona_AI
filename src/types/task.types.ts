export type TaskId = string;

export type TaskStatus = "todo" | "in-progress" | "done" | "Pending" | "In Progress" | "Completed";

export type TaskPriority =
  | "critical"
  | "important"
  | "normal"
  | "low"
  | "Low"
  | "Medium"
  | "High";

export type TaskCategory =
  | "work"
  | "meetings"
  | "deep-work"
  | "personal"
  | "health"
  | "family"
  | "learning"
  | "finance"
  | "Work"
  | "Personal"
  | "Health"
  | "Family"
  | "Learning";

export type ReminderIntent =
  | "context"
  | "focus"
  | "personal-care"
  | "routine"
  | "mood-check"
  | "personal"
  | "work"
  | "health"
  | "family"
  | "travel"
  | "finance"
  | "learning"
  | "none";

export type TaskRepeatRule = "none" | "daily" | "weekly" | "monthly" | string;

export interface Task {
  id: TaskId;
  title: string;
  description?: string;
  category: TaskCategory;
  priority: TaskPriority;
  due?: string;
  dueDate?: string;
  dueTime?: string;
  reminderType?: ReminderIntent;
  repeatRule?: TaskRepeatRule;
  status: TaskStatus;
  contextNotes?: string;
  estimatedMinutes?: number;
  tags?: string[];
  createdAt?: string;
}

export interface CreateTaskInput {
  title: string;
  status?: TaskStatus;
  description?: string;
  dueDate?: string;
  dueTime?: string;
  priority: TaskPriority;
  category: TaskCategory;
  reminderType?: ReminderIntent;
  repeatRule?: TaskRepeatRule;
  contextNotes?: string;
  estimatedMinutes?: number;
  tags?: string[];
}

export type UpdateTaskInput = Partial<Omit<Task, "id" | "createdAt">>;

export interface TaskFilterState {
  search: string;
  status: TaskStatus | "all";
  priority: TaskPriority | "all";
  category: TaskCategory | "all";
}
