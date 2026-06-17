"use client";

import Link from "next/link";
import { ArrowRight, Bell } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { useReminderStore } from "@/store/useReminderStore";

function getPriorityTone(
  priority: string,
): "violet" | "green" | "red" | "orange" | "blue" {
  if (priority === "critical" || priority === "high") return "red";
  if (priority === "important" || priority === "medium") return "orange";
  if (priority === "normal") return "blue";
  if (priority === "low") return "green";
  return "violet";
}

export function UpcomingReminders() {
  const { reminders } =
    useReminderStore();

  return (
    <SoftCard className="h-full">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Upcoming Reminders
          </h2>
          <p className="mt-2 text-sm text-[#62639a]">
            Snooze, mute, or complete demo reminders locally.
          </p>
        </div>

        <Button
          asChild
          variant="ghost"
          className="rounded-2xl text-violet-600"
        >
          <Link href="/reminders">
            View
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-5 space-y-4">
        {reminders.slice(0, 4).map((reminder) => (
          <div
            key={reminder.id}
            className="rounded-[24px] border border-violet-100 bg-white/70 p-4"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                <Bell className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-[#11135a]">
                    {reminder.title}
                  </p>
                  <MiniBadge tone={getPriorityTone(reminder.priority)}>
                    {reminder.priority}
                  </MiniBadge>
                </div>

                <p className="mt-1 text-sm font-semibold text-violet-600">
                  {reminder.time}
                </p>

                <p className="mt-2 text-sm leading-6 text-[#62639a]">
                  {reminder.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SoftCard>
  );
}