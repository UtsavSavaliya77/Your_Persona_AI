"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { mockReminders } from "@/data/mockReminders";
import type {
  CreateReminderInput,
  Reminder,
  ReminderFilterState,
  ReminderId,
  UpdateReminderInput,
} from "@/types/reminder.types";

function getInitialReminders(): Reminder[] {
  return mockReminders.map((reminder) => ({
    ...reminder,
    channels: [...(reminder.channels ?? [reminder.channel])],
    snoozeOptions: [...reminder.snoozeOptions],
    snoozedUntil: null,
    mutedUntil: null,
  })) as Reminder[];
}

const defaultFilters: ReminderFilterState = {
  status: "all",
  priority: "all",
  channel: "all",
};

interface ReminderStore {
  reminders: Reminder[];
  filters: ReminderFilterState;

  addReminder: (input: CreateReminderInput) => void;
  updateReminder: (reminderId: ReminderId, updates: UpdateReminderInput) => void;
  deleteReminder: (reminderId: ReminderId) => void;
  snoozeReminder: (reminderId: ReminderId, snoozeFor?: string) => void;
  muteReminderToday: (reminderId: ReminderId) => void;
  completeReminder: (reminderId: ReminderId) => void;
  setFilters: (filters: Partial<ReminderFilterState>) => void;
  resetFilters: () => void;
  resetReminders: () => void;
}

export const useReminderStore = create<ReminderStore>()(
  persist(
    (set) => ({
      reminders: getInitialReminders(),
      filters: defaultFilters,

      addReminder: (input) => {
        const selectedChannels = input.channels?.length
          ? input.channels
          : [input.channel];

        const newReminder: Reminder = {
          id: `reminder_${Date.now()}`,
          title: input.title,
          time: input.time,
          date: input.date,
          message: input.message,
          priority: input.priority,
          type: input.type,
          channel: selectedChannels[0] ?? input.channel,
          channels: selectedChannels,
          status: input.status ?? "upcoming",
          repeat: input.repeat ?? "Once",
          snoozeOptions: ["10 min", "30 min", "1 hour"],
          relatedTaskId: input.relatedTaskId ?? null,
          snoozedUntil: null,
          mutedUntil: null,
        };

        set((state) => ({
          reminders: [newReminder, ...state.reminders],
        }));
      },

      updateReminder: (reminderId, updates) => {
        set((state) => ({
          reminders: state.reminders.map((reminder) =>
            reminder.id === reminderId
              ? {
                  ...reminder,
                  ...updates,
                  channel:
                    updates.channels?.[0] ?? updates.channel ?? reminder.channel,
                  channels: updates.channels ?? reminder.channels ?? [reminder.channel],
                  snoozeOptions: updates.snoozeOptions ?? reminder.snoozeOptions,
                  repeat: updates.repeat ?? reminder.repeat,
                }
              : reminder,
          ),
        }));
      },

      deleteReminder: (reminderId) => {
        set((state) => ({
          reminders: state.reminders.filter(
            (reminder) => reminder.id !== reminderId,
          ),
        }));
      },

      snoozeReminder: (reminderId, snoozeFor = "10 min") => {
        set((state) => ({
          reminders: state.reminders.map((reminder) =>
            reminder.id === reminderId
              ? {
                  ...reminder,
                  status: "snoozed",
                  snoozedUntil: snoozeFor,
                }
              : reminder,
          ),
        }));
      },

      muteReminderToday: (reminderId) => {
        set((state) => ({
          reminders: state.reminders.map((reminder) =>
            reminder.id === reminderId
              ? {
                  ...reminder,
                  status: "muted-today",
                  mutedUntil: "Tomorrow",
                }
              : reminder,
          ),
        }));
      },

      completeReminder: (reminderId) => {
        set((state) => ({
          reminders: state.reminders.map((reminder) =>
            reminder.id === reminderId
              ? {
                  ...reminder,
                  status: "completed",
                }
              : reminder,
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

      resetReminders: () => {
        set({
          reminders: getInitialReminders(),
        });
      },
    }),
    {
      name: "your-persona-reminder-store-v2",
    },
  ),
);

export default useReminderStore;
