"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { useTaskStore } from "@/store/useTaskStore";

function getPriorityTone(
  priority: string,
): "violet" | "green" | "red" | "orange" | "blue" {
  if (priority === "critical") return "red";
  if (priority === "important") return "orange";
  if (priority === "normal") return "blue";
  return "violet";
}

export function PriorityTasks() {
  const { tasks, toggleStatus } = useTaskStore();

  const priorityTasks = tasks
    .filter((task) => task.priority === "critical" || task.priority === "important")
    .slice(0, 5);

  return (
    <SoftCard className="h-full">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Priority Tasks
          </h2>
          <p className="mt-2 text-sm text-[#62639a]">
            Critical and important tasks for today.
          </p>
        </div>

        <Button
          asChild
          variant="ghost"
          className="rounded-2xl text-violet-600"
        >
          <Link href="/tasks">
            View
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-5 space-y-3">
        {priorityTasks.map((task) => {
          const done = task.status === "done";

          return (
            <button
              key={task.id}
              type="button"
              onClick={() => toggleStatus(task.id)}
              className="w-full rounded-[24px] border border-violet-100 bg-white/70 p-4 text-left transition hover:border-violet-200 hover:bg-violet-50"
            >
              <div className="flex gap-3">
                <div className="mt-1 text-violet-600">
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p
                      className={`font-semibold ${
                        done ? "text-[#62639a] line-through" : "text-[#11135a]"
                      }`}
                    >
                      {task.title}
                    </p>

                    <MiniBadge tone={getPriorityTone(task.priority)}>
                      {task.priority}
                    </MiniBadge>
                  </div>

                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-[#62639a]">
                    {task.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#62639a]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {task.dueTime}
                    </span>
                    <span>•</span>
                    <span>{task.category}</span>
                    <span>•</span>
                    <span>{task.estimatedMinutes} min</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </SoftCard>
  );
}