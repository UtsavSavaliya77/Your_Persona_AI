"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Brain,
  CalendarDays,
  CheckCircle2,
  HeartPulse,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/PageContainer";
import { MiniBadge, PageHeading, Pill, SoftCard, StatCard } from "@/components/layout/PersonaUI";
import { mockDailyPlan } from "@/data/mockDailyPlan";
import { mockTasks } from "@/data/mockTasks";
import { cn } from "@/lib/utils";
import { useMemoryStore } from "@/store/useMemoryStore";
import { useMoodStore } from "@/store/useMoodStore";
import { useUserStore } from "@/store/useUserStore";

const insightRecommendations = [
  {
    title: "Protect the post-lunch focus block",
    detail: "Your mock history shows better momentum when design work starts after lunch with fewer interruptions.",
    tone: "green" as const,
    label: "strength",
  },
  {
    title: "Keep reminders gentle after 8 PM",
    detail: "Quiet evening reminders match the current balanced notification preference.",
    tone: "violet" as const,
    label: "preference",
  },
  {
    title: "Meeting-heavy days need buffer time",
    detail: "Add 10 minutes between calls so tasks do not spill into family or rest time.",
    tone: "orange" as const,
    label: "risk",
  },
];

const nextActions = [
  ["Update mood", "Save today's mood so future suggestions feel more accurate.", "/mood-tracker"],
  ["Review privacy", "Confirm what data Persona can use for personalization.", "/privacy-center"],
  ["Tune settings", "Adjust tone, language, quiet hours, and voice preference.", "/settings"],
] as const;

function barHeight(score: number) {
  return `${Math.max(18, score * 25)}px`;
}

export function InsightsScreen() {
  const { user } = useUserStore();
  const { memories } = useMemoryStore();
  const { moodLogs, getInsights } = useMoodStore();

  const name = user?.name || "Utsav";
  const enabledMemories = memories.filter((memory) => memory.enabled);
  const completedMoodLogs = moodLogs.filter((log) => log.score > 0);
  const moodChartLogs = [...completedMoodLogs].reverse();
  const averageMood = completedMoodLogs.length
    ? (completedMoodLogs.reduce((total, log) => total + log.score, 0) / completedMoodLogs.length).toFixed(1)
    : "0.0";
  const highPriorityTasks = mockTasks.filter((task) => task.priority === "critical" || task.priority === "important");
  const completedTasks = mockTasks.filter((task) => ["done", "Completed"].includes(String(task.status)));
  const focusBlocks = mockDailyPlan.focusBlocks;
  const moodInsights = getInsights();
  const privacySignals = [
    ["Memory personalization", user?.privacy.memoryEnabled ? "Enabled" : "Disabled"],
    ["Sensitive memory consent", user?.privacy.sensitiveMemoryConsent ? "Allowed" : "Off"],
    ["Activity logging", user?.privacy.activityLoggingEnabled ? "Enabled" : "Disabled"],
    ["Quiet hours", user?.quietHours.enabled ? `${user.quietHours.startTime} – ${user.quietHours.endTime}` : "Off"],
  ];

  return (
    <PageContainer size="wide">
      <div className="min-w-0 space-y-5">
        <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
          <PageHeading
            eyebrow="Insights"
            title={`${name}'s personal patterns`}
            description="A responsive insights dashboard for mood rhythm, tasks, routines, memories, privacy signals, and assistant recommendations."
          />
          <Button asChild className="h-11 rounded-2xl bg-violet-600 hover:bg-violet-700">
            <Link href="/daily-plan">
              Improve today&apos;s plan
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<HeartPulse />} value={averageMood} label="Avg mood" hint="Mock history" />
          <StatCard icon={<Brain />} value={enabledMemories.length} label="Active memories" hint="Personalization" />
          <StatCard icon={<Target />} value={highPriorityTasks.length} label="Priority tasks" hint="Needs focus" />
          <StatCard icon={<CalendarDays />} value={focusBlocks.length} label="Work blocks" hint="Today" />
        </div>

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <SoftCard className="overflow-hidden bg-gradient-to-br from-white via-violet-50 to-pink-50 dark:from-white/10 dark:via-violet-500/10 dark:to-pink-500/10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <MiniBadge tone="green">Personalization ready</MiniBadge>
                <h2 className="mt-4 font-serif text-2xl font-bold text-[#11135a] sm:text-3xl dark:text-violet-50">
                  What Persona noticed
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#62639a] dark:text-violet-200/70">
                  These frontend-only insights come from local mock data. They are designed for UI review, mobile testing, and validating the product flow before real analytics are connected.
                </p>
              </div>
              <div className="rounded-[24px] border border-violet-100 bg-white/80 p-4 dark:border-violet-500/20 dark:bg-black/20">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-violet-600 dark:text-violet-200" />
                  <div>
                    <p className="text-sm font-black text-[#11135a] dark:text-violet-50">Task completion</p>
                    <p className="text-xs font-semibold text-[#62639a] dark:text-violet-200/70">
                      {completedTasks.length} of {mockTasks.length} done in demo data
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {insightRecommendations.map((item) => (
                <div key={item.title} className="rounded-[26px] border border-violet-100 bg-white/85 p-5 dark:border-violet-500/20 dark:bg-black/20">
                  <MiniBadge tone={item.tone}>{item.label}</MiniBadge>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#11135a] dark:text-violet-50">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#62639a] dark:text-violet-200/70">{item.detail}</p>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-6 w-6 text-violet-600 dark:text-violet-200" />
                <h2 className="font-serif text-2xl font-bold text-[#11135a] dark:text-violet-50">Weekly mood rhythm</h2>
              </div>
              <MiniBadge tone="blue">1–5 score</MiniBadge>
            </div>
            <div className="mt-6 overflow-x-auto rounded-[28px] border border-violet-100 bg-violet-50/30 p-4 dark:border-violet-500/20 dark:bg-black/20">
              <div className="flex min-w-[320px] items-end justify-between gap-3 sm:min-w-[360px] sm:gap-4">
                {moodChartLogs.map((log) => (
                  <div key={log.id} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex h-36 w-full items-end justify-center rounded-2xl bg-white/70 p-2 dark:bg-white/5">
                      <div
                        className="w-8 rounded-t-2xl bg-violet-500 shadow-lg shadow-violet-100 dark:bg-violet-400 dark:shadow-black/30"
                        style={{ height: barHeight(log.score) }}
                        title={`${log.label}: ${log.score}/5`}
                      />
                    </div>
                    <p className="text-xs font-black text-[#4f5086] dark:text-violet-100">{log.date.slice(5)}</p>
                    <p className="text-[11px] font-semibold text-[#7778a8] dark:text-violet-200/60">{log.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </SoftCard>
        </div>

        <div className="grid min-w-0 gap-5 xl:grid-cols-3">
          <SoftCard>
            <div className="flex items-center gap-3">
              <Lightbulb className="h-6 w-6 text-amber-500 dark:text-amber-300" />
              <h2 className="font-serif text-2xl font-bold text-[#11135a] dark:text-violet-50">Mood learnings</h2>
            </div>
            <div className="mt-5 space-y-4">
              {moodInsights.map((insight) => (
                <div key={insight.id} className="rounded-3xl border border-violet-100 bg-white p-4 dark:border-violet-500/20 dark:bg-black/20">
                  <MiniBadge tone={insight.type === "positive" ? "green" : insight.type === "warning" ? "orange" : "blue"}>{insight.type}</MiniBadge>
                  <p className="mt-3 font-semibold text-[#11135a] dark:text-violet-50">{insight.title}</p>
                  <p className="mt-1 text-sm leading-6 text-[#62639a] dark:text-violet-200/70">{insight.description}</p>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <div className="flex items-center gap-3">
              <Brain className="h-6 w-6 text-violet-600 dark:text-violet-200" />
              <h2 className="font-serif text-2xl font-bold text-[#11135a] dark:text-violet-50">Active memories</h2>
            </div>
            <div className="mt-5 space-y-4">
              {enabledMemories.slice(0, 4).map((memory) => (
                <div key={memory.id} className="rounded-3xl border border-violet-100 bg-white p-4 dark:border-violet-500/20 dark:bg-black/20">
                  <div className="flex items-center justify-between gap-2">
                    <MiniBadge>{memory.type}</MiniBadge>
                    {memory.sensitive ? <MiniBadge tone="orange">sensitive</MiniBadge> : <MiniBadge tone="green">safe</MiniBadge>}
                  </div>
                  <p className="mt-3 font-semibold text-[#11135a] dark:text-violet-50">{memory.title}</p>
                  <p className="mt-1 line-clamp-3 text-sm leading-6 text-[#62639a] dark:text-violet-200/70">{memory.content}</p>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-300" />
              <h2 className="font-serif text-2xl font-bold text-[#11135a] dark:text-violet-50">Trust signals</h2>
            </div>
            <div className="mt-5 space-y-4">
              {privacySignals.map(([label, value], index) => (
                <div key={label} className="flex flex-col gap-3 rounded-3xl border border-violet-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-violet-500/20 dark:bg-black/20">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-300" />
                    <p className="font-semibold text-[#11135a] dark:text-violet-50">{label}</p>
                  </div>
                  <Pill active={index === 0} className="justify-center">
                    {value}
                  </Pill>
                </div>
              ))}
            </div>
          </SoftCard>
        </div>

        <SoftCard>
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-violet-600 dark:text-violet-200" />
            <h2 className="font-serif text-2xl font-bold text-[#11135a] dark:text-violet-50">Next best actions</h2>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {nextActions.map(([title, detail, href]) => (
              <Link
                key={title}
                href={href}
                className={cn(
                  "rounded-[26px] border border-violet-100 bg-violet-50/20 p-5 transition hover:-translate-y-1 hover:bg-violet-50 hover:shadow-lg",
                  "dark:border-violet-500/20 dark:bg-black/20 dark:hover:bg-white/10",
                )}
              >
                <h3 className="font-serif text-xl font-bold text-[#11135a] dark:text-violet-50">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#62639a] dark:text-violet-200/70">{detail}</p>
                <span className="mt-4 inline-flex items-center text-sm font-semibold text-violet-700 dark:text-violet-200">
                  Open <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </SoftCard>
      </div>
    </PageContainer>
  );
}

export default InsightsScreen;
