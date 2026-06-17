export const mockMemories = [
    {
      id: "memory_001",
      type: "static",
      title: "Preferred language",
      content: "Utsav prefers Hinglish for casual assistant messages.",
      source: "onboarding",
      confidence: "high",
      enabled: true,
      sensitive: false,
      createdAt: "2026-06-12T09:30:00.000Z",
      updatedAt: "2026-06-12T09:30:00.000Z",
    },
    {
      id: "memory_002",
      type: "preference",
      title: "Reminder style",
      content: "Prefers gentle reminders, not too frequent or forceful.",
      source: "onboarding",
      confidence: "high",
      enabled: true,
      sensitive: false,
      createdAt: "2026-06-12T09:35:00.000Z",
      updatedAt: "2026-06-12T09:35:00.000Z",
    },
    {
      id: "memory_003",
      type: "dynamic",
      title: "Best focus time",
      content: "Usually works best on design tasks after lunch around 1:30 PM.",
      source: "daily-plan",
      confidence: "medium",
      enabled: true,
      sensitive: false,
      createdAt: "2026-06-12T10:00:00.000Z",
      updatedAt: "2026-06-12T10:00:00.000Z",
    },
    {
      id: "memory_004",
      type: "relationship",
      title: "Family care responsibility",
      content: "Often needs reminders for mummy's health-related tasks.",
      source: "task",
      confidence: "medium",
      enabled: true,
      sensitive: true,
      createdAt: "2026-06-12T10:20:00.000Z",
      updatedAt: "2026-06-12T10:20:00.000Z",
    },
    {
      id: "memory_005",
      type: "episodic",
      title: "Meeting delays design work",
      content:
        "On busy meeting days, design finalization can get delayed unless a focus block is protected.",
      source: "mood-check",
      confidence: "medium",
      enabled: true,
      sensitive: false,
      createdAt: "2026-06-12T20:30:00.000Z",
      updatedAt: "2026-06-12T20:30:00.000Z",
    },
  ] as const;
  
  export const sensitiveMemoryNotice = {
    title: "Sensitive memory needs explicit consent",
    description:
      "Health, family medical, personal relationships, financial, legal, location routine, and private emotional notes should require explicit consent in the real product.",
    examples: [
      "Health routines",
      "Family medical responsibilities",
      "Private emotional notes",
      "Financial or legal reminders",
      "Location-based routines",
    ],
  } as const;
  
  export type MockMemory = (typeof mockMemories)[number];