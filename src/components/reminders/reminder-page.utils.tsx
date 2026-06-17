import {
  Bell,
  BookOpen,
  Briefcase,
  Gift,
  Mail,
  MessageCircle,
  Pill,
  Plane,
  Repeat2,
  Smartphone,
} from "lucide-react";

import type {
  Reminder,
  ReminderChannel,
  ReminderPriority,
  ReminderStatus,
  ReminderType,
} from "@/types/reminder.types";
import { DEMO_TODAY, DEMO_TOMORROW, DEMO_YESTERDAY } from "./reminder-page.constants";

export function priorityLabel(priority: ReminderPriority) {
  if (priority === "critical" || priority === "high") return "High";
  if (priority === "important" || priority === "medium") return "Medium";
  if (priority === "normal") return "Normal";
  return "Low";
}

export function typeLabel(type: ReminderType) {
  const labels: Record<string, string> = {
    context: "Work",
    focus: "Work",
    "personal-care": "Health",
    routine: "Personal",
    "mood-check": "Health",
    personal: "Personal",
    work: "Work",
    health: "Health",
    family: "Family",
    travel: "Personal",
    finance: "Work",
    learning: "Personal",
  };

  return labels[type] ?? type;
}

export function statusLabel(status: ReminderStatus) {
  const labels: Record<string, string> = {
    scheduled: "Upcoming",
    upcoming: "Upcoming",
    overdue: "Overdue",
    snoozed: "Snoozed",
    "muted-today": "Muted",
    completed: "Completed",
  };

  return labels[status] ?? status;
}

export function channelLabel(channel: ReminderChannel) {
  const labels: Record<string, string> = {
    "in-app": "Push",
    "push-mock": "Push",
    "whatsapp-mock": "WhatsApp",
    "email-mock": "Email",
    "sms-mock": "SMS",
    push: "Push",
    whatsapp: "WhatsApp",
    email: "Email",
    sms: "SMS",
  };

  return labels[channel] ?? channel;
}

export function getDateLabel(date: string) {
  if (date === DEMO_TODAY) return "Today";
  if (date === DEMO_TOMORROW) return "Tomorrow";
  if (date === DEMO_YESTERDAY) return "Yesterday";

  const [year, month, day] = date.split("-");
  if (!year || !month || !day) return date;

  return new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString(
    "en-US",
    { month: "short", day: "numeric" },
  );
}

export function isToday(reminder: Reminder) {
  return reminder.date === DEMO_TODAY;
}

export function isUpcoming(reminder: Reminder) {
  return ["upcoming", "scheduled", "snoozed", "muted-today"].includes(reminder.status);
}

export function normalChannels(reminder: Reminder) {
  return reminder.channels?.length ? reminder.channels : [reminder.channel];
}

export function timeScore(time: string) {
  if (time.toLowerCase() === "all day") return -1;

  const match = time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return 9999;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

export function priorityScore(priority: ReminderPriority) {
  if (priority === "critical" || priority === "high") return 0;
  if (priority === "important" || priority === "medium") return 1;
  if (priority === "normal") return 2;
  return 3;
}

export function reminderIcon(type: ReminderType) {
  if (type === "health" || type === "personal-care" || type === "mood-check") return <Pill className="h-5 w-5" />;
  if (type === "work" || type === "context" || type === "focus" || type === "finance") return <Briefcase className="h-5 w-5" />;
  if (type === "family") return <Gift className="h-5 w-5" />;
  if (type === "travel") return <Plane className="h-5 w-5" />;
  if (type === "learning") return <BookOpen className="h-5 w-5" />;
  if (type === "routine") return <Repeat2 className="h-5 w-5" />;
  return <Bell className="h-5 w-5" />;
}

export function iconTone(type: ReminderType) {
  if (type === "health" || type === "personal-care" || type === "mood-check") {
    return "bg-emerald-50 text-emerald-500";
  }

  if (type === "work" || type === "context" || type === "focus") {
    return "bg-teal-50 text-teal-600";
  }

  if (type === "family") return "bg-violet-50 text-violet-600";
  if (type === "travel") return "bg-indigo-50 text-indigo-600";

  return "bg-orange-50 text-orange-500";
}

export function channelIcon(channel: ReminderChannel) {
  const normalized = channelLabel(channel);

  if (normalized === "WhatsApp") return <MessageCircle className="h-4 w-4" />;
  if (normalized === "Email") return <Mail className="h-4 w-4" />;
  if (normalized === "SMS") return <Smartphone className="h-4 w-4" />;
  return <Bell className="h-4 w-4" />;
}

export function priorityClass(priority: ReminderPriority) {
  const label = priorityLabel(priority);

  if (label === "High") return "bg-rose-50 text-rose-600";
  if (label === "Medium") return "bg-orange-50 text-orange-600";
  if (label === "Normal") return "bg-blue-50 text-blue-600";
  return "bg-emerald-50 text-emerald-600";
}

export function statusClass(status: ReminderStatus) {
  if (status === "completed") return "bg-emerald-50 text-emerald-600";
  if (status === "overdue") return "bg-rose-50 text-rose-600";
  if (status === "snoozed") return "bg-orange-50 text-orange-600";
  if (status === "muted-today") return "bg-slate-100 text-slate-600";
  return "bg-blue-50 text-blue-600";
}

export function typeClass(type: ReminderType) {
  if (type === "work" || type === "context" || type === "focus") {
    return "bg-teal-50 text-teal-600";
  }

  if (type === "health" || type === "personal-care" || type === "mood-check") {
    return "bg-violet-50 text-violet-600";
  }

  if (type === "family") return "bg-purple-50 text-purple-600";

  return "bg-violet-50 text-violet-600";
}
