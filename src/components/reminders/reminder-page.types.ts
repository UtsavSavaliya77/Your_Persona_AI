import type { ReminderChannel, ReminderPriority, ReminderType } from "@/types/reminder.types";

export type ReminderTab =
  | "all"
  | "today"
  | "upcoming"
  | "overdue"
  | "completed"
  | "personal"
  | "work"
  | "health"
  | "family";

export type SortMode = "time" | "date" | "priority" | "name";

export type ReminderFormState = {
  title: string;
  message: string;
  type: ReminderType;
  priority: ReminderPriority;
  date: string;
  time: string;
  repeat: string;
  channels: ReminderChannel[];
};
