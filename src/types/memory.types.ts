export type MemoryId = string;

export type MemoryType =
  | "static"
  | "dynamic"
  | "episodic"
  | "preference"
  | "relationship";

export type MemorySource =
  | "onboarding"
  | "daily-plan"
  | "task"
  | "mood-check"
  | "chat"
  | "manual";

export type MemoryConfidence = "low" | "medium" | "high";

export interface Memory {
  id: MemoryId;
  type: MemoryType;
  title: string;
  content: string;
  source: MemorySource;
  confidence: MemoryConfidence;
  enabled: boolean;
  sensitive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMemoryInput {
  type: MemoryType;
  title: string;
  content: string;
  source: MemorySource;
  confidence?: MemoryConfidence;
  sensitive?: boolean;
  enabled?: boolean;
}

export type UpdateMemoryInput = Partial<CreateMemoryInput> & {
  enabled?: boolean;
};

export interface MemoryFilterState {
  type: MemoryType | "all";
  enabled: "all" | "enabled" | "disabled";
  sensitive: "all" | "sensitive" | "non-sensitive";
}

export interface SensitiveMemoryNotice {
  title: string;
  description: string;
  examples: string[];
}

export interface PrivacyActivityLog {
  id: string;
  action: string;
  description: string;
  createdAt: string;
}