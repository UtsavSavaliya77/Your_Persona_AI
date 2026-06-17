"use client";

import Link from "next/link";
import { ArrowRight, Plus, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";
import { useTaskStore } from "@/store/useTaskStore";

function getPriorityTone(
  priority: string,
): "violet" | "green" | "red" | "orange" | "blue" {
  if (priority === "critical") return "red";
  if (priority === "important") return "orange";
  if (priority === "normal") return "blue";
  return "violet";
}

export function PriorityList() {
  const { structuredPlan, addedPriorityIds, markPriorityAdded } =
    useDailyPlanStore();
  const { addTask } = useTaskStore();

  function addPriorityAsTask(priorityId: string, title: string) {
    if (addedPriorityIds.includes(priorityId)) return;

    addTask({
      title,
      description: "Created from daily plan priority.",
      dueDate: new Date().toISOString().slice(0, 10),
      dueTime: "Today",
      priority: "important",
      category: "work",
      reminderType: "context",
      repeatRule: "none",
      contextNotes: "Added from Daily Plan page.",
      estimatedMinutes: 45,
      tags: ["daily-plan"],
    });

    markPriorityAdded(priorityId);
  }

  return (
    <SoftCard>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Top Priorities
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#62639a]">
            Convert priorities into local tasks when needed.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
          <Target className="h-6 w-6" />
        </div>
      </div>

      <div className="space-y-4">
        {structuredPlan.priorities.map((priority, index) => {
          const isAdded = addedPriorityIds.includes(priority.id);

          return (
            <div
              key={priority.id}
              className="rounded-[24px] border border-violet-100 bg-white/75 p-4"
            >
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
                  {index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-semibold text-[#11135a]">
                      {priority.title}
                    </p>
                    <MiniBadge tone={getPriorityTone(priority.priority)}>
                      {priority.priority}
                    </MiniBadge>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-[#62639a]">
                    {priority.reason}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      disabled={isAdded}
                      onClick={() =>
                        addPriorityAsTask(priority.id, priority.title)
                      }
                      className="rounded-xl bg-violet-600 hover:bg-violet-700"
                    >
                      <Plus className="mr-2 h-3.5 w-3.5" />
                      {isAdded ? "Added to Tasks" : "Add as Task"}
                    </Button>

                    {isAdded ? (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="rounded-xl border-violet-200 bg-white"
                      >
                        <Link href="/tasks">
                          View Tasks
                          <ArrowRight className="ml-1 h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SoftCard>
  );
}