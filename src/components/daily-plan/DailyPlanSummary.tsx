"use client";

import { CalendarDays, CheckCircle2, Clock, Target } from "lucide-react";

import { StatCard } from "@/components/layout/PersonaUI";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";

export function DailyPlanSummary() {
  const {
    structuredPlan,
    completedTimelineIds,
    protectedFocusBlockIds,
    handledRiskIds,
  } = useDailyPlanStore();

  const totalMinutes = structuredPlan.timeline.reduce(
    (total, item) => total + item.durationMinutes,
    0,
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        icon={<CalendarDays className="h-6 w-6" />}
        value={`${completedTimelineIds.length}/${structuredPlan.timeline.length}`}
        label="Timeline Done"
        hint="Local progress"
      />

      <StatCard
        icon={<Target className="h-6 w-6" />}
        value={structuredPlan.priorities.length}
        label="Priorities"
        hint="Main focus"
      />

      <StatCard
        icon={<Clock className="h-6 w-6" />}
        value={`${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`}
        label="Planned Time"
        hint="Approx"
      />

      <StatCard
        icon={<CheckCircle2 className="h-6 w-6" />}
        value={`${protectedFocusBlockIds.length}/${structuredPlan.focusBlocks.length}`}
        label="Protected Focus"
        hint={`${handledRiskIds.length} risk handled`}
      />
    </div>
  );
}