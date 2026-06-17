"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type OnboardingAnswerValue = string | string[];

export interface OnboardingAnswer {
  questionId: string;
  value: OnboardingAnswerValue;
}

interface OnboardingStore {
  currentDay: number;
  answers: Record<string, OnboardingAnswerValue>;
  completedDays: number[];
  isCompleted: boolean;

  setCurrentDay: (day: number) => void;
  saveAnswer: (questionId: string, value: OnboardingAnswerValue) => void;
  completeDay: (day: number) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
}

const initialState = {
  currentDay: 1,
  answers: {},
  completedDays: [],
  isCompleted: false,
};

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setCurrentDay: (day) => {
        const safeDay = Math.min(Math.max(day, 1), 4);

        set({
          currentDay: safeDay,
        });
      },

      saveAnswer: (questionId, value) => {
        set((state) => ({
          answers: {
            ...state.answers,
            [questionId]: value,
          },
        }));
      },

      completeDay: (day) => {
        const safeDay = Math.min(Math.max(day, 1), 4);
        const completedDays = Array.from(
          new Set([...get().completedDays, safeDay]),
        ).sort((a, b) => a - b);

        set({
          completedDays,
          currentDay: safeDay < 4 ? safeDay + 1 : 4,
          isCompleted: completedDays.length >= 4,
        });
      },

      completeOnboarding: () => {
        set({
          completedDays: [1, 2, 3, 4],
          currentDay: 4,
          isCompleted: true,
        });
      },

      resetOnboarding: () => {
        set(initialState);
      },
    }),
    {
      name: "your-persona-onboarding-store",
    },
  ),
);