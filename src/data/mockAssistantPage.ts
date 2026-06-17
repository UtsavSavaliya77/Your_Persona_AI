import type {
  AssistantContextCard,
  AssistantInsightMetric,
  AssistantMode,
  AssistantQuickAction,
} from "@/types/assistant.types";

export const assistantModes: AssistantMode[] = [
  {
    id: "coach",
    label: "Coach",
    description: "Motivating, warm and action-oriented support.",
    samplePrompt: "Coach me through my top priority right now.",
  },
  {
    id: "planner",
    label: "Planner",
    description: "Turns scattered thoughts into a clear step-by-step plan.",
    samplePrompt: "Help me plan the rest of my day.",
  },
  {
    id: "listener",
    label: "Listener",
    description: "Gentle space to vent, reflect and slow down.",
    samplePrompt: "Just listen while I explain how I feel.",
  },
  {
    id: "focus",
    label: "Focus",
    description: "Direct, minimal and designed for deep work sessions.",
    samplePrompt: "Set up a 45 minute focus sprint for me.",
  },
];

export const assistantQuickActions: AssistantQuickAction[] = [
  {
    id: "daily-brief",
    label: "Daily Brief",
    description: "Summarize today with plan, tasks and reminders.",
    prompt: "Give me my daily brief.",
  },
  {
    id: "focus-plan",
    label: "Focus Plan",
    description: "Create a practical next 90 minutes plan.",
    prompt: "Create a focus plan for the next 90 minutes.",
  },
  {
    id: "calm-reset",
    label: "Calm Reset",
    description: "Start a gentle reset when things feel heavy.",
    prompt: "I feel overwhelmed. Help me calm down and restart.",
  },
  {
    id: "follow-up",
    label: "Follow-up",
    description: "Ask the assistant to check in later.",
    prompt: "Remind me to review this conversation later today.",
  },
];

export const assistantContextCards: AssistantContextCard[] = [
  {
    id: "today-plan",
    title: "Today Plan",
    value: "5 blocks",
    description: "Morning routine, deep work, meeting prep and evening reset.",
    prompt: "Use my today plan and tell me the next best step.",
    items: ["10:30 AM prep", "1:30 PM design focus", "6:30 PM workout"],
  },
  {
    id: "priority-tasks",
    title: "Priority Tasks",
    value: "3 high",
    description: "Key tasks that need attention before the day ends.",
    prompt: "Look at my priority tasks and help me decide what to do first.",
    items: ["Client meeting prep", "Phoenix review", "Expense report"],
  },
  {
    id: "reminders",
    title: "Reminders",
    value: "5 due today",
    description: "Upcoming reminders across health, work and personal life.",
    prompt: "Review my reminders and tell me what I should not miss.",
    items: ["Medicine", "Call Mom", "Water plants"],
  },
  {
    id: "mood",
    title: "Mood Signal",
    value: "Overwhelmed",
    description: "Assistant should reply gently and reduce cognitive load.",
    prompt: "I feel overwhelmed. Help me make things feel lighter.",
    items: ["Use small steps", "Avoid long lists", "Encourage breaks"],
  },
];

export const assistantInsightMetrics: AssistantInsightMetric[] = [
  {
    id: "conversations",
    label: "Chats",
    value: "12",
    hint: "This week",
  },
  {
    id: "topics",
    label: "Top Topic",
    value: "Focus",
    hint: "Most repeated",
  },
  {
    id: "tone",
    label: "Best Tone",
    value: "Gentle",
    hint: "Based on preferences",
  },
];
