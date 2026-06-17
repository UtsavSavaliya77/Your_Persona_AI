import { Bell, Mail, MessageCircle, Smartphone } from "lucide-react";
import type { ReactNode } from "react";

import type { ReminderChannel } from "@/types/reminder.types";
import type { ReminderFormState, ReminderTab } from "./reminder-page.types";

export const DEMO_TODAY = "2026-06-16";
export const DEMO_TOMORROW = "2026-06-17";
export const DEMO_YESTERDAY = "2026-06-15";

export const tabs: { label: string; value: ReminderTab }[] = [
  { label: "All", value: "all" },
  { label: "Today", value: "today" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Overdue", value: "overdue" },
  { label: "Completed", value: "completed" },
  { label: "Personal", value: "personal" },
  { label: "Work", value: "work" },
  { label: "Health", value: "health" },
  { label: "Family", value: "family" },
];

export const channelOptions: { label: string; value: ReminderChannel; icon: ReactNode }[] = [
  { label: "Push", value: "push", icon: <Bell className="h-4 w-4" /> },
  { label: "WhatsApp", value: "whatsapp", icon: <MessageCircle className="h-4 w-4" /> },
  { label: "Email", value: "email", icon: <Mail className="h-4 w-4" /> },
  { label: "SMS", value: "sms", icon: <Smartphone className="h-4 w-4" /> },
];

export const defaultForm: ReminderFormState = {
  title: "",
  message: "",
  type: "personal",
  priority: "medium",
  date: DEMO_TODAY,
  time: "9:00 AM",
  repeat: "Once",
  channels: ["push"],
};
