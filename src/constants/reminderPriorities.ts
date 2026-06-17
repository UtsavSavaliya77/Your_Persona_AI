export const REMINDER_PRIORITIES = [
    {
      label: "Critical",
      value: "critical",
      description: "Show strongly. User should not miss this.",
      toneHint: "Firm but not annoying",
    },
    {
      label: "Important",
      value: "important",
      description: "Useful reminder for today’s flow.",
      toneHint: "Warm and clear",
    },
    {
      label: "Normal",
      value: "normal",
      description: "Helpful nudge, can be snoozed.",
      toneHint: "Gentle",
    },
    {
      label: "Low",
      value: "low",
      description: "Optional reminder or soft suggestion.",
      toneHint: "Very light",
    },
  ] as const;
  
  export const REMINDER_TYPES = [
    {
      label: "Context",
      value: "context",
      description: "Reminder with notes, links, or useful background",
    },
    {
      label: "Focus",
      value: "focus",
      description: "Nudge to begin or protect a focus block",
    },
    {
      label: "Personal Care",
      value: "personal-care",
      description: "Family, health, hydration, and personal responsibilities",
    },
    {
      label: "Routine",
      value: "routine",
      description: "Repeating habits and daily rhythms",
    },
    {
      label: "Mood Check",
      value: "mood-check",
      description: "Soft check-in for emotional state",
    },
  ] as const;
  
  export const REMINDER_CHANNELS = [
    {
      label: "In-app",
      value: "in-app",
      description: "Visual reminder inside the app only",
    },
    {
      label: "WhatsApp Mock",
      value: "whatsapp-mock",
      description: "Fake WhatsApp status for prototype only",
    },
    {
      label: "Push Mock",
      value: "push-mock",
      description: "Visual push notification state only",
    },
    {
      label: "Email Mock",
      value: "email-mock",
      description: "Visual email reminder state only",
    },
  ] as const;
  
  export const REMINDER_STATUSES = [
    {
      label: "Scheduled",
      value: "scheduled",
    },
    {
      label: "Snoozed",
      value: "snoozed",
    },
    {
      label: "Muted Today",
      value: "muted-today",
    },
    {
      label: "Completed",
      value: "completed",
    },
  ] as const;
  
  export type ReminderPriorityValue =
    (typeof REMINDER_PRIORITIES)[number]["value"];
  
  export type ReminderTypeValue = (typeof REMINDER_TYPES)[number]["value"];
  
  export type ReminderChannelValue =
    (typeof REMINDER_CHANNELS)[number]["value"];
  
  export type ReminderStatusValue =
    (typeof REMINDER_STATUSES)[number]["value"];