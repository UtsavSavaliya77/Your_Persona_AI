"use client";

import { useMemo, useState } from "react";
import { BarChart3, HeartPulse, Plus, RefreshCw, SmilePlus, Sparkles, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PageContainer } from "@/components/layout/PageContainer";
import { MiniBadge, PageHeading, Pill, SoftCard } from "@/components/layout/PersonaUI";
import { moodOptions } from "@/data/mockMoodLogs";
import { cn } from "@/lib/utils";
import { useMoodStore } from "@/store/useMoodStore";
import type { EnergyLevel, MoodValue, StressLevel } from "@/types/mood.types";

type SelectableMood = Exclude<MoodValue, "pending">;
type SelectableEnergy = Exclude<EnergyLevel, "unknown">;
type SelectableStress = Exclude<StressLevel, "unknown">;

const triggerOptions = ["meeting overload", "good planning", "family care", "late task changes", "deep work", "rested well"];

const moodScoreMap: Record<SelectableMood, number> = {
  calm: 4,
  focused: 5,
  balanced: 4,
  tired: 2,
  stressed: 2,
};

export function MoodTrackerScreen() {
  const { moodLogs, addMoodLog, deleteMoodLog, getInsights, resetMoodLogs } = useMoodStore();
  const [selectedMood, setSelectedMood] = useState<SelectableMood>("balanced");
  const [energyLevel, setEnergyLevel] = useState<SelectableEnergy>("medium");
  const [stressLevel, setStressLevel] = useState<SelectableStress>("medium");
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>(["good planning"]);
  const [note, setNote] = useState("Aaj ka mood stable hai. Focus blocks useful rahe.");

  const completedLogs = useMemo(() => moodLogs.filter((log) => log.score > 0), [moodLogs]);
  const averageScore = useMemo(() => {
    const total = completedLogs.reduce((sum, log) => sum + log.score, 0);
    return completedLogs.length ? (total / completedLogs.length).toFixed(1) : "0.0";
  }, [completedLogs]);

  const insights = getInsights();
  const trendWidth = Math.max(100, completedLogs.length);

  function toggleTrigger(trigger: string) {
    setSelectedTriggers((current) =>
      current.includes(trigger)
        ? current.filter((item) => item !== trigger)
        : [...current, trigger],
    );
  }

  function saveMood() {
    addMoodLog({
      mood: selectedMood,
      score: moodScoreMap[selectedMood],
      note: note.trim() || "Quick mood check-in saved from mock tracker.",
      energyLevel,
      stressLevel,
      triggers: selectedTriggers,
    });
  }

  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading
          eyebrow="Mood Tracker"
          title="Track how your day feels"
          description="Select a mood, add a note, and see mock patterns across energy, stress, triggers, and daily check-ins."
        />

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-5">
            <SoftCard>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-2xl font-bold">Today&apos;s check-in</h2>
                  <p className="mt-1 text-sm text-[#62639a]">Choose what feels closest right now.</p>
                </div>
                <MiniBadge tone="green">Local mock save</MiniBadge>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                {moodOptions.map((mood) => (
                  <button
                    key={mood.value}
                    type="button"
                    onClick={() => setSelectedMood(mood.value)}
                    className={cn(
                      "rounded-[26px] border p-4 text-left transition-all hover:-translate-y-1 hover:shadow-lg",
                      selectedMood === mood.value
                        ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-200"
                        : "border-violet-100 bg-white text-[#11135a]",
                    )}
                  >
                    <p className="text-4xl">{mood.emoji}</p>
                    <p className="mt-3 font-serif text-xl font-bold">{mood.label}</p>
                    <p className={cn("mt-1 text-xs", selectedMood === mood.value ? "text-violet-50" : "text-[#62639a]")}>{mood.description}</p>
                  </button>
                ))}
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="mb-3 text-sm font-semibold">Energy level</p>
                  <div className="flex flex-wrap gap-2">
                    {(["low", "medium", "high"] as SelectableEnergy[]).map((level) => (
                      <button key={level} type="button" onClick={() => setEnergyLevel(level)}>
                        <Pill active={energyLevel === level}>{level}</Pill>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-semibold">Stress level</p>
                  <div className="flex flex-wrap gap-2">
                    {(["low", "medium", "high"] as SelectableStress[]).map((level) => (
                      <button key={level} type="button" onClick={() => setStressLevel(level)}>
                        <Pill active={stressLevel === level}>{level}</Pill>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <p className="mb-3 text-sm font-semibold">Triggers</p>
                <div className="flex flex-wrap gap-2">
                  {triggerOptions.map((trigger) => (
                    <button key={trigger} type="button" onClick={() => toggleTrigger(trigger)}>
                      <Pill active={selectedTriggers.includes(trigger)}>{trigger}</Pill>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="mb-3 text-sm font-semibold">Mood note</p>
                <Textarea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  className="min-h-32 rounded-3xl border-violet-100 bg-white p-4"
                  placeholder="Write a short note about your mood..."
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button type="button" onClick={saveMood} className="rounded-2xl bg-violet-600 hover:bg-violet-700">
                  <Plus className="mr-2 h-4 w-4" />
                  Save mood check-in
                </Button>
                <Button type="button" variant="outline" onClick={resetMoodLogs} className="rounded-2xl border-violet-200">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Reset mock history
                </Button>
              </div>
            </SoftCard>

            <SoftCard>
              <div className="flex items-center gap-3">
                <BarChart3 className="h-6 w-6 text-violet-600" />
                <h2 className="font-serif text-2xl font-bold">Mood score trend</h2>
              </div>
              <div className="mt-6 flex h-56 items-end gap-3 overflow-x-auto rounded-[28px] border border-violet-100 bg-violet-50/10 p-5">
                <div style={{ width: trendWidth, scrollBehavior: "smooth" }} className="flex items-end gap-3">
                  {completedLogs.reverse().map((log) => (
                    <div key={log.id} className="flex min-w-20 max-w-[100%] flex-col items-center gap-2">
                      <div className="flex h-36 items-end">
                        <div
                          className="w-9 rounded-t-2xl bg-violet-500 shadow-lg shadow-violet-100"
                          style={{ height: `${Math.max(18, log.score * 25)}px` }}
                        />
                      </div>
                      <p className="text-xs font-semibold">{log.label}</p>
                      <p className="text-[11px] text-[#62639a]">{log.date.slice(5)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SoftCard>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <SoftCard>
                <HeartPulse className="h-6 w-6 text-violet-600" />
                <p className="mt-4 text-3xl font-bold">{averageScore}</p>
                <p className="text-sm text-[#62639a]">Average mood</p>
              </SoftCard>
              <SoftCard>
                <SmilePlus className="h-6 w-6 text-emerald-600" />
                <p className="mt-4 text-3xl font-bold">{completedLogs.length}</p>
                <p className="text-sm text-[#62639a]">Saved check-ins</p>
              </SoftCard>
            </div>

            <SoftCard>
              <h2 className="font-serif text-2xl font-bold">Mood insights</h2>
              <div className="mt-5 space-y-4">
                {insights.map((insight) => (
                  <div key={insight.id} className="rounded-3xl border border-violet-100 bg-white p-4">
                    <MiniBadge tone={insight.type === "positive" ? "green" : insight.type === "warning" ? "orange" : "blue"}>
                      {insight.type}
                    </MiniBadge>
                    <p className="mt-3 font-semibold">{insight.title}</p>
                    <p className="mt-1 text-sm leading-6 text-[#62639a]">{insight.description}</p>
                  </div>
                ))}
              </div>
            </SoftCard>

            <SoftCard>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-violet-600" />
                <h2 className="font-serif text-2xl font-bold">Recent history</h2>
              </div>
              <div className="mt-5 space-y-3">
                {moodLogs.slice(0, 5).map((log) => (
                  <div key={log.id} className="flex items-start justify-between gap-3 rounded-3xl border border-violet-100 bg-white p-4">
                    <div>
                      <p className="font-semibold">{log.label}</p>
                      <p className="text-xs text-[#62639a]">{log.date} · {log.time}</p>
                      {log.note ? <p className="mt-2 text-sm leading-6 text-[#62639a]">{log.note}</p> : null}
                    </div>
                    <button type="button" onClick={() => deleteMoodLog(log.id)} className="rounded-2xl p-2 text-red-500 hover:bg-red-50" aria-label="Delete mood log">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </SoftCard>
          </div>

        </div>
      </div>
    </PageContainer >
  );
}

export default MoodTrackerScreen;
