export const defaultDailyPlanInput =
  "Aaj 11 baje client meeting hai, 2 baje design finalize karna hai, aur evening me mummy ke eye drops lene hain.";

export const mockDailyPlan = {
  id: "daily_plan_001",
  date: "2026-06-13",
  summary:
    "Aaj ka main focus client meeting, design finalization, aur family task hai.",
  moodSuggestion: "Balanced pace rakho. Meeting ke baad short break useful rahega.",
  priorities: [
    {
      id: "priority_001",
      title: "Client meeting prepare karna",
      priority: "critical",
      reason: "Meeting 11:00 AM par hai, preparation pehle complete honi chahiye.",
    },
    {
      id: "priority_002",
      title: "Design finalization complete karna",
      priority: "important",
      reason: "Deep work block me best complete hoga.",
    },
    {
      id: "priority_003",
      title: "Mummy ke eye drops lena",
      priority: "important",
      reason: "Family health task hai, evening me delay ho sakta hai.",
    },
  ],
  timeline: [
    {
      id: "timeline_001",
      time: "10:30 AM",
      title: "Client meeting prep",
      type: "prep",
      description: "Notes, agenda, and design file quickly review karna.",
      durationMinutes: 30,
    },
    {
      id: "timeline_002",
      time: "11:00 AM",
      title: "Client meeting",
      type: "meeting",
      description: "Feedback discuss karna and final direction confirm karna.",
      durationMinutes: 60,
    },
    {
      id: "timeline_003",
      time: "12:30 PM",
      title: "Hydration + short break",
      type: "routine",
      description: "Paani, stretch, and quick reset.",
      durationMinutes: 10,
    },
    {
      id: "timeline_004",
      time: "1:30 PM",
      title: "Design focus block",
      type: "focus",
      description: "Homepage polish and final corrections complete karna.",
      durationMinutes: 120,
    },
    {
      id: "timeline_005",
      time: "4:45 PM",
      title: "Eye drops reminder",
      type: "personal",
      description: "Mummy ke eye drops lena and reminder set karna.",
      durationMinutes: 20,
    },
    {
      id: "timeline_006",
      time: "8:30 PM",
      title: "End-of-day check-in",
      type: "mood",
      description: "Mood, wins, and pending tasks quickly review karna.",
      durationMinutes: 5,
    },
  ],
  focusBlocks: [
    {
      id: "focus_001",
      title: "Design finalization",
      startTime: "1:30 PM",
      endTime: "3:30 PM",
      intensity: "deep",
      protected: true,
    },
  ],
  riskPoints: [
    {
      id: "risk_001",
      title: "Meeting may delay design work",
      description: "Meeting ke baad design task delay ho sakta hai.",
      severity: "medium",
    },
    {
      id: "risk_002",
      title: "Evening traffic",
      description: "Eye drops lene ke liye travel time consider karna hoga.",
      severity: "low",
    },
  ],
  suggestions: [
    "Design work ke liye 1:30 PM se deep work block rakho.",
    "Client meeting ke turant baad 10 minute ka reset break lo.",
    "Family task ko evening se pehle reminder ke saath lock kar do.",
  ],
} as const;

export function generateMockPlan(input: string) {
  const normalizedInput = input.trim();

  if (!normalizedInput) {
    return mockDailyPlan;
  }

  return {
    ...mockDailyPlan,
    id: `daily_plan_${Date.now()}`,
    originalInput: normalizedInput,
    generatedAt: new Date().toISOString(),
  };
}

export type MockDailyPlan = typeof mockDailyPlan;
export type MockTimelineItem = (typeof mockDailyPlan.timeline)[number];