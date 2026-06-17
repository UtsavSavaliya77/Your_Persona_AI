"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Copy, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/PageContainer";
import { MiniBadge, PageHeading, SoftCard } from "@/components/layout/PersonaUI";
import { DailyPlanSummary } from "@/components/daily-plan/DailyPlanSummary";
import { FocusBlockCard } from "@/components/daily-plan/FocusBlockCard";
import { PlanInputBox } from "@/components/daily-plan/PlanInputBox";
import { PriorityList } from "@/components/daily-plan/PriorityList";
import { RiskPointCard } from "@/components/daily-plan/RiskPointCard";
import { SuggestionPanel } from "@/components/daily-plan/SuggestionPanel";
import { TimelineView } from "@/components/daily-plan/TimelineView";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";

export function DailyPlanScreen() {
  const { structuredPlan, isGenerated } = useDailyPlanStore();
  const [notice, setNotice] = useState("");

  async function copyPlanSummary() {
    const summaryText = [
      `Daily Plan: ${structuredPlan.date}`,
      structuredPlan.summary,
      "",
      "Priorities:",
      ...structuredPlan.priorities.map((item) => `- ${item.title}`),
      "",
      "Timeline:",
      ...structuredPlan.timeline.map((item) => `- ${item.time}: ${item.title}`),
    ].join("\n");

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(summaryText);
      setNotice("Plan summary copied to clipboard.");
      return;
    }

    setNotice("Clipboard is not available in this browser.");
  }

  function downloadPlanJson() {
    const blob = new Blob([JSON.stringify(structuredPlan, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `your-persona-daily-plan-${structuredPlan.date}.json`;
    link.click();

    URL.revokeObjectURL(url);
    setNotice("Daily plan JSON downloaded locally.");
  }

  return (
    <PageContainer>
      <div className="space-y-5">
        <SoftCard className="relative overflow-hidden bg-gradient-to-br from-white via-violet-50 to-pink-50 p-5 sm:p-7">
          <div className="absolute -right-30 -top-30 h-52 w-52 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="absolute -bottom-30 -left-30 h-44 w-44 rounded-full bg-violet-200/40 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <MiniBadge>Daily Plan</MiniBadge>

              <div className="mt-3">
                <PageHeading
                  title="Good morning, Utsav ☀️"
                  description="Let's plan your day with clarity and intention. This planner converts typed input into a local mock timeline."
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <MiniBadge tone={isGenerated ? "green" : "orange"}>
                  {isGenerated ? "Generated" : "Default mock plan"}
                </MiniBadge>
                <MiniBadge tone="blue">{structuredPlan.date}</MiniBadge>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={copyPlanSummary}
                className="rounded-2xl border-violet-200 bg-white/80"
              >
                <Copy className="mr-2 h-4 w-4" />
                Copy Summary
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={downloadPlanJson}
                className="rounded-2xl border-violet-200 bg-white/80"
              >
                <Download className="mr-2 h-4 w-4" />
                Download JSON
              </Button>

              <Button
                asChild
                className="rounded-2xl bg-violet-600 shadow-lg shadow-violet-200 hover:bg-violet-700"
              >
                <Link href="/dashboard">
                  Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {notice ? (
            <div className="relative z-10 mt-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
              {notice}
            </div>
          ) : null}
        </SoftCard>

        <PlanInputBox />
        <DailyPlanSummary />

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <TimelineView />

          <div className="space-y-5">
            <PriorityList />
            <FocusBlockCard />
          </div>
        </div>

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <RiskPointCard />
          <SuggestionPanel />
        </div>
      </div>
    </PageContainer>
  );
}

export default DailyPlanScreen;