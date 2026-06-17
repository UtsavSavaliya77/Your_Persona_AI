"use client";

import { Bell, CalendarDays, CheckSquare, Target } from "lucide-react";

import { StatCard } from "@/components/layout/PersonaUI";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";
import { useReminderStore } from "@/store/useReminderStore";
import { useTaskStore } from "@/store/useTaskStore";

export function DashboardStats() {
  const { tasks } = useTaskStore();
  const { reminders } = useReminderStore();
  const { structuredPlan } = useDailyPlanStore();

  const pendingTasks = tasks.filter((task) => task.status !== "done");
  const scheduledReminders = reminders.filter((reminder) =>
    ["scheduled", "upcoming", "snoozed", "muted-today"].includes(reminder.status),
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        icon={<CalendarDays className="h-6 w-6" />}
        value={structuredPlan.timeline.length}
        label="Timeline Items"
        hint="Today"
      />
      <StatCard
        icon={<CheckSquare className="h-6 w-6" />}
        value={pendingTasks.length}
        label="Open Tasks"
        hint="Needs attention"
      />
      <StatCard
        icon={<Bell className="h-6 w-6" />}
        value={scheduledReminders.length}
        label="Reminders"
        hint="Scheduled"
      />
      <StatCard
        icon={<Target className="h-6 w-6" />}
        value={structuredPlan.focusBlocks.length}
        label="Focus Blocks"
        hint="Protected time"
      />
    </div>
  );
}