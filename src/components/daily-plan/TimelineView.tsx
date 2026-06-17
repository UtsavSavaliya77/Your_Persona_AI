"use client";

import { useState } from "react";
import { Bell, CheckCircle2, Circle, Clock, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";
import { useReminderStore } from "@/store/useReminderStore";

function getTimelineTone(
  type: string,
): "violet" | "green" | "red" | "orange" | "blue" {
  if (type === "meeting") return "blue";
  if (type === "focus") return "green";
  if (type === "personal") return "violet";
  if (type === "mood") return "orange";
  return "violet";
}

export function TimelineView() {
  const {
    structuredPlan,
    completedTimelineIds,
    toggleTimelineItem,
    completeAllTimelineItems,
    clearCompletedTimelineItems,
  } = useDailyPlanStore();

  const { addReminder } = useReminderStore();
  const [notice, setNotice] = useState("");

  function addTimelineReminder(itemId: string, title: string, time: string) {
    addReminder({
      title,
      time,
      date: structuredPlan.date,
      message: `Reminder for ${title}`,
      priority: "important",
      type: "context",
      channel: "in-app",
      relatedTaskId: null,
    });

    setNotice(`Reminder added locally for "${title}".`);
  }

  return (
    <SoftCard className="h-full">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Today&apos;s Timeline
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#62639a]">
            Click any item to mark it done. Add reminder creates local reminder
            only.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            onClick={completeAllTimelineItems}
            className="rounded-xl bg-violet-600 hover:bg-violet-700"
          >
            Complete All
          </Button>

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={clearCompletedTimelineItems}
            className="rounded-xl border-violet-200 bg-white"
          >
            <RotateCcw className="mr-1 h-3.5 w-3.5" />
            Clear
          </Button>
        </div>
      </div>

      {notice ? (
        <div className="mb-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
          {notice}
        </div>
      ) : null}

      <div className="relative space-y-4">
        <div className="absolute left-[18px] top-3 hidden h-[calc(100%-24px)] w-px bg-violet-200 sm:block" />

        {structuredPlan.timeline.map((item) => {
          const isCompleted = completedTimelineIds.includes(item.id);

          return (
            <div
              key={item.id}
              className="relative rounded-[24px] border border-violet-100 bg-white/75 p-4 transition hover:border-violet-200 hover:bg-violet-50"
            >
              <div className="grid gap-4 sm:grid-cols-[40px_90px_1fr_auto] sm:items-start">
                <button
                  type="button"
                  onClick={() => toggleTimelineItem(item.id)}
                  className="relative z-10 hidden h-10 w-10 items-center justify-center rounded-full bg-white sm:flex"
                  aria-label="Toggle timeline item"
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-violet-500" />
                  )}
                </button>

                <div className="flex items-center gap-2 text-sm font-bold text-violet-600">
                  <Clock className="h-4 w-4" />
                  {item.time}
                </div>

                <button
                  type="button"
                  onClick={() => toggleTimelineItem(item.id)}
                  className="text-left"
                >
                  <p
                    className={`font-semibold ${
                      isCompleted
                        ? "text-[#62639a] line-through"
                        : "text-[#11135a]"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#62639a]">
                    {item.description}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#7778a8]">
                    Duration: {item.durationMinutes} minutes
                  </p>
                </button>

                <div className="flex flex-col items-start gap-2">
                  <MiniBadge tone={getTimelineTone(item.type)}>
                    {item.type}
                  </MiniBadge>

                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      addTimelineReminder(item.id, item.title, item.time)
                    }
                    className="rounded-xl border-violet-200 bg-white"
                  >
                    <Bell className="mr-1 h-3.5 w-3.5" />
                    Reminder
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SoftCard>
  );
}