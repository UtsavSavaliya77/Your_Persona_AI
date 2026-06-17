"use client";

import { useState } from "react";
import { HeartPulse } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { moodOptions } from "@/data/mockMoodLogs";
import { useMoodStore } from "@/store/useMoodStore";
import type { MoodValue } from "@/types/mood.types";

type SelectableMood = Exclude<MoodValue, "pending">;

export function MoodCheckCard() {
  const { addMoodLog, moodLogs } = useMoodStore();

  const [selectedMood, setSelectedMood] = useState<SelectableMood>("balanced");
  const [note, setNote] = useState("Feeling focused but a little busy.");

  const latestMood = moodLogs.find((log) => log.score > 0);

  function handleSaveMood() {
    addMoodLog({
      mood: selectedMood,
      score:
        selectedMood === "focused"
          ? 5
          : selectedMood === "calm"
            ? 4
            : selectedMood === "balanced"
              ? 4
              : selectedMood === "tired"
                ? 2
                : 2,
      note,
      energyLevel:
        selectedMood === "focused" || selectedMood === "calm" ? "high" : "medium",
      stressLevel: selectedMood === "stressed" ? "high" : "medium",
      triggers: ["dashboard check-in"],
    });
  }

  return (
    <SoftCard className="h-ful">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Mood Check
          </h2>
          <p className="mt-2 text-sm text-[#62639a]">
            Quick emotional check-in for today.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-pink-600">
          <HeartPulse className="h-6 w-6" />
        </div>
      </div>

      {latestMood ? (
        <div className="mt-5 rounded-[24px] bg-violet-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="font-semibold text-[#11135a]">Latest mood</p>
            <MiniBadge tone="green">{latestMood.label}</MiniBadge>
          </div>
          <p className="mt-2 text-sm leading-6 text-[#62639a]">
            {latestMood.note || "No note added."}
          </p>
        </div>
      ) : null}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5 xl:grid-cols-2">
        {moodOptions.map((mood) => (
          <button
            key={mood.value}
            type="button"
            onClick={() => setSelectedMood(mood.value)}
            className={`rounded-2xl border p-3 text-center transition ${
              selectedMood === mood.value
                ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-200"
                : "border-violet-100 bg-white text-[#11135a] hover:bg-violet-50"
            }`}
          >
            <p className="text-2xl">{mood.emoji}</p>
            <p className="mt-1 text-xs font-bold">{mood.label}</p>
          </button>
        ))}
      </div>

      <Textarea
        value={note}
        onChange={(event) => setNote(event.target.value)}
        className="mt-4 min-h-24 rounded-2xl border-violet-100 bg-white"
        placeholder="Add a quick mood note..."
      />

      <Button
        type="button"
        onClick={handleSaveMood}
        className="mt-4 w-full rounded-2xl bg-violet-600 hover:bg-violet-700"
      >
        Save Mood Locally
      </Button>
    </SoftCard>
  );
}