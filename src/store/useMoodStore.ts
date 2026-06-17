"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { mockMoodLogs } from "@/data/mockMoodLogs";
import type {
  AddMoodLogInput,
  MoodChartPoint,
  MoodInsight,
  MoodLog,
  MoodLogId,
} from "@/types/mood.types";

function getInitialMoodLogs(): MoodLog[] {
  return mockMoodLogs.map((log) => ({
    ...log,
    triggers: [...log.triggers],
  })) as MoodLog[];
}

interface MoodStore {
  moodLogs: MoodLog[];

  addMoodLog: (input: AddMoodLogInput) => void;
  updateMoodLog: (moodLogId: MoodLogId, updates: Partial<MoodLog>) => void;
  deleteMoodLog: (moodLogId: MoodLogId) => void;
  getChartPoints: () => MoodChartPoint[];
  getInsights: () => MoodInsight[];
  resetMoodLogs: () => void;
}

export const useMoodStore = create<MoodStore>()(
  persist(
    (set, get) => ({
      moodLogs: getInitialMoodLogs(),

      addMoodLog: (input) => {
        const newMoodLog: MoodLog = {
          id: `mood_${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          time: new Date().toLocaleTimeString("en-IN", {
            hour: "numeric",
            minute: "2-digit",
          }),
          mood: input.mood,
          score: input.score,
          label: input.mood.charAt(0).toUpperCase() + input.mood.slice(1),
          note: input.note,
          energyLevel: input.energyLevel,
          stressLevel: input.stressLevel,
          triggers: input.triggers,
        };

        set((state) => ({
          moodLogs: [newMoodLog, ...state.moodLogs],
        }));
      },

      updateMoodLog: (moodLogId, updates) => {
        set((state) => ({
          moodLogs: state.moodLogs.map((log) =>
            log.id === moodLogId
              ? {
                  ...log,
                  ...updates,
                  triggers: updates.triggers ?? log.triggers,
                }
              : log,
          ),
        }));
      },

      deleteMoodLog: (moodLogId) => {
        set((state) => ({
          moodLogs: state.moodLogs.filter((log) => log.id !== moodLogId),
        }));
      },

      getChartPoints: () => {
        return get()
          .moodLogs.filter((log) => log.score > 0)
          .map((log) => ({
            date: log.date,
            score: log.score,
            label: log.label,
          }));
      },

      getInsights: () => {
        const logs = get().moodLogs.filter((log) => log.score > 0);
        const averageScore =
          logs.reduce((total, log) => total + log.score, 0) /
          Math.max(logs.length, 1);

        return [
          {
            id: "insight_001",
            title: "Focus blocks help your mood",
            description:
              "Days with protected focus blocks show better mood scores in this mock history.",
            type: "positive",
          },
          {
            id: "insight_002",
            title: "Meeting-heavy days may create stress",
            description:
              "When meetings increase, design work tends to get delayed and stress rises.",
            type: averageScore >= 4 ? "neutral" : "warning",
          },
        ];
      },

      resetMoodLogs: () => {
        set({
          moodLogs: getInitialMoodLogs(),
        });
      },
    }),
    {
      name: "your-persona-mood-store",
    },
  ),
);