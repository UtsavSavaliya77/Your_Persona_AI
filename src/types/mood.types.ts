export type MoodLogId = string;

export type MoodValue =
  | "calm"
  | "focused"
  | "balanced"
  | "tired"
  | "stressed"
  | "pending";

export type EnergyLevel = "low" | "medium" | "high" | "unknown";

export type StressLevel = "low" | "medium" | "high" | "unknown";

export interface MoodLog {
  id: MoodLogId;
  date: string;
  time: string;
  mood: MoodValue;
  score: number;
  label: string;
  note: string;
  energyLevel: EnergyLevel;
  stressLevel: StressLevel;
  triggers: string[];
}

export interface MoodOption {
  label: string;
  value: Exclude<MoodValue, "pending">;
  emoji: string;
  description: string;
}

export interface AddMoodLogInput {
  mood: Exclude<MoodValue, "pending">;
  score: number;
  note: string;
  energyLevel: Exclude<EnergyLevel, "unknown">;
  stressLevel: Exclude<StressLevel, "unknown">;
  triggers: string[];
}

export interface MoodInsight {
  id: string;
  title: string;
  description: string;
  type: "positive" | "warning" | "neutral";
}

export interface MoodChartPoint {
  date: string;
  score: number;
  label: string;
}