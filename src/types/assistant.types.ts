export type AssistantModeId = "coach" | "planner" | "listener" | "focus";

export type AssistantContextId =
  | "today-plan"
  | "priority-tasks"
  | "reminders"
  | "mood";

export type AssistantQuickActionId =
  | "daily-brief"
  | "focus-plan"
  | "calm-reset"
  | "follow-up";

export interface AssistantMode {
  id: AssistantModeId;
  label: string;
  description: string;
  samplePrompt: string;
}

export interface AssistantContextCard {
  id: AssistantContextId;
  title: string;
  value: string;
  description: string;
  prompt: string;
  items: string[];
}

export interface AssistantQuickAction {
  id: AssistantQuickActionId;
  label: string;
  description: string;
  prompt: string;
}

export interface AssistantInsightMetric {
  id: string;
  label: string;
  value: string;
  hint: string;
}
