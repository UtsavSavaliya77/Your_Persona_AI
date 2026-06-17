import type { TaskId } from "./task.types";

export type ReminderId = string;

export type ReminderPriority =
  | "critical"
  | "important"
  | "normal"
  | "high"
  | "medium"
  | "low";

export type ReminderType =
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
  | "learning";

export type ReminderChannel =
  | "in-app"
  | "whatsapp-mock"
  | "push-mock"
  | "email-mock"
  | "sms-mock"
  | "push"
  | "whatsapp"
  | "email"
  | "sms";

export type ReminderStatus =
  | "scheduled"
  | "upcoming"
  | "overdue"
  | "snoozed"
  | "muted-today"
  | "completed";

export interface Reminder {
  id: ReminderId;
  title: string;
  time: string;
  date: string;
  message: string;
  priority: ReminderPriority;
  type: ReminderType;
  channel: ReminderChannel;
  channels?: ReminderChannel[];
  status: ReminderStatus;
  repeat?: string;
  snoozeOptions: string[];
  relatedTaskId: TaskId | null;
  snoozedUntil?: string | null;
  mutedUntil?: string | null;
}

export interface CreateReminderInput {
  title: string;
  time: string;
  date: string;
  message: string;
  priority: ReminderPriority;
  type: ReminderType;
  channel: ReminderChannel;
  channels?: ReminderChannel[];
  status?: ReminderStatus;
  repeat?: string;
  relatedTaskId?: TaskId | null;
}

export type UpdateReminderInput = Partial<CreateReminderInput> & {
  status?: ReminderStatus;
  snoozeOptions?: string[];
  snoozedUntil?: string | null;
  mutedUntil?: string | null;
};

export interface ReminderFilterState {
  status: ReminderStatus | "all";
  priority: ReminderPriority | "all";
  channel: ReminderChannel | "all";
}

export interface SnoozeReminderInput {
  reminderId: ReminderId;
}
