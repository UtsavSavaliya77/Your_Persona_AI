export type DailyPlanId = string;

export type DailyPlanPriorityLevel = "critical" | "important" | "normal" | "low";

export type TimelineItemType =
  | "prep"
  | "meeting"
  | "routine"
  | "focus"
  | "personal"
  | "mood"
  | "break";

export type FocusIntensity = "light" | "medium" | "deep";

export type RiskSeverity = "low" | "medium" | "high";

export interface DailyPlanPriority {
  id: string;
  title: string;
  priority: DailyPlanPriorityLevel;
  reason: string;
}

export interface TimelineItem {
  id: string;
  time: string;
  title: string;
  type: TimelineItemType;
  description: string;
  durationMinutes: number;
}

export interface FocusBlock {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  intensity: FocusIntensity;
  protected: boolean;
}

export interface RiskPoint {
  id: string;
  title: string;
  description: string;
  severity: RiskSeverity;
}

export interface DailyPlan {
  id: DailyPlanId;
  date: string;
  summary: string;
  moodSuggestion: string;
  priorities: DailyPlanPriority[];
  timeline: TimelineItem[];
  focusBlocks: FocusBlock[];
  riskPoints: RiskPoint[];
  suggestions: string[];
  originalInput?: string;
  generatedAt?: string;
}

export interface GenerateDailyPlanInput {
  input: string;
  date?: string;
}

export interface DailyPlanState {
  planInput: string;
  structuredPlan: DailyPlan | null;
  isGenerated: boolean;
}