"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  defaultDailyPlanInput,
  generateMockPlan as generateLocalMockPlan,
  mockDailyPlan,
} from "@/data/mockDailyPlan";
import type {
  DailyPlan,
  DailyPlanPriority,
  FocusBlock,
  RiskPoint,
  TimelineItem,
} from "@/types/daily-plan.types";

type DailyPlanLike = Omit<
  DailyPlan,
  "priorities" | "timeline" | "focusBlocks" | "riskPoints" | "suggestions"
> & {
  priorities: readonly DailyPlanPriority[];
  timeline: readonly TimelineItem[];
  focusBlocks: readonly FocusBlock[];
  riskPoints: readonly RiskPoint[];
  suggestions: readonly string[];
};

function cloneDailyPlan(plan: DailyPlanLike): DailyPlan {
  return {
    ...plan,
    priorities: plan.priorities.map((priority) => ({ ...priority })),
    timeline: plan.timeline.map((item) => ({ ...item })),
    focusBlocks: plan.focusBlocks.map((block) => ({ ...block })),
    riskPoints: plan.riskPoints.map((risk) => ({ ...risk })),
    suggestions: [...plan.suggestions],
  };
}

function getProtectedFocusIds(plan: DailyPlan) {
  return plan.focusBlocks
    .filter((block) => block.protected)
    .map((block) => block.id);
}

interface DailyPlanStore {
  planInput: string;
  structuredPlan: DailyPlan;
  isGenerated: boolean;
  selectedTemplate: string | null;

  completedTimelineIds: string[];
  protectedFocusBlockIds: string[];
  handledRiskIds: string[];
  appliedSuggestions: string[];
  addedPriorityIds: string[];

  setPlanInput: (input: string) => void;
  useTemplate: (templateLabel: string, templateInput: string) => void;
  generateMockPlan: () => void;
  clearPlanInput: () => void;
  resetDailyPlan: () => void;

  toggleTimelineItem: (timelineId: string) => void;
  completeAllTimelineItems: () => void;
  clearCompletedTimelineItems: () => void;

  toggleFocusBlockProtection: (focusBlockId: string) => void;

  markRiskHandled: (riskId: string) => void;
  clearHandledRisks: () => void;

  applySuggestion: (suggestion: string) => void;
  clearAppliedSuggestions: () => void;

  markPriorityAdded: (priorityId: string) => void;
}

const initialPlan = cloneDailyPlan(mockDailyPlan);

export const useDailyPlanStore = create<DailyPlanStore>()(
  persist(
    (set, get) => ({
      planInput: defaultDailyPlanInput,
      structuredPlan: initialPlan,
      isGenerated: false,
      selectedTemplate: null,

      completedTimelineIds: [],
      protectedFocusBlockIds: getProtectedFocusIds(initialPlan),
      handledRiskIds: [],
      appliedSuggestions: [],
      addedPriorityIds: [],

      setPlanInput: (input) => {
        set({
          planInput: input,
          selectedTemplate: null,
        });
      },

      useTemplate: (templateLabel, templateInput) => {
        set({
          planInput: templateInput,
          selectedTemplate: templateLabel,
        });
      },

      generateMockPlan: () => {
        const generatedPlan = cloneDailyPlan(
          generateLocalMockPlan(get().planInput),
        );

        set({
          structuredPlan: generatedPlan,
          isGenerated: true,
          completedTimelineIds: [],
          protectedFocusBlockIds: getProtectedFocusIds(generatedPlan),
          handledRiskIds: [],
          appliedSuggestions: [],
          addedPriorityIds: [],
        });
      },

      clearPlanInput: () => {
        set({
          planInput: "",
          selectedTemplate: null,
        });
      },

      resetDailyPlan: () => {
        const resetPlan = cloneDailyPlan(mockDailyPlan);

        set({
          planInput: defaultDailyPlanInput,
          structuredPlan: resetPlan,
          isGenerated: false,
          selectedTemplate: null,
          completedTimelineIds: [],
          protectedFocusBlockIds: getProtectedFocusIds(resetPlan),
          handledRiskIds: [],
          appliedSuggestions: [],
          addedPriorityIds: [],
        });
      },

      toggleTimelineItem: (timelineId) => {
        set((state) => ({
          completedTimelineIds: state.completedTimelineIds.includes(timelineId)
            ? state.completedTimelineIds.filter((id) => id !== timelineId)
            : [...state.completedTimelineIds, timelineId],
        }));
      },

      completeAllTimelineItems: () => {
        set((state) => ({
          completedTimelineIds: state.structuredPlan.timeline.map(
            (item) => item.id,
          ),
        }));
      },

      clearCompletedTimelineItems: () => {
        set({
          completedTimelineIds: [],
        });
      },

      toggleFocusBlockProtection: (focusBlockId) => {
        set((state) => ({
          protectedFocusBlockIds: state.protectedFocusBlockIds.includes(
            focusBlockId,
          )
            ? state.protectedFocusBlockIds.filter((id) => id !== focusBlockId)
            : [...state.protectedFocusBlockIds, focusBlockId],
        }));
      },

      markRiskHandled: (riskId) => {
        set((state) => ({
          handledRiskIds: state.handledRiskIds.includes(riskId)
            ? state.handledRiskIds
            : [...state.handledRiskIds, riskId],
        }));
      },

      clearHandledRisks: () => {
        set({
          handledRiskIds: [],
        });
      },

      applySuggestion: (suggestion) => {
        set((state) => ({
          appliedSuggestions: state.appliedSuggestions.includes(suggestion)
            ? state.appliedSuggestions
            : [...state.appliedSuggestions, suggestion],
        }));
      },

      clearAppliedSuggestions: () => {
        set({
          appliedSuggestions: [],
        });
      },

      markPriorityAdded: (priorityId) => {
        set((state) => ({
          addedPriorityIds: state.addedPriorityIds.includes(priorityId)
            ? state.addedPriorityIds
            : [...state.addedPriorityIds, priorityId],
        }));
      },
    }),
    {
      name: "your-persona-daily-plan-store",
    },
  ),
);

export default useDailyPlanStore;