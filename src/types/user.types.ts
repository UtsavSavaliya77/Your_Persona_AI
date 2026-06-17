export type UserId = string;

export type Gender = "male" | "female";

export type PreferredLanguage =
  | "Hinglish"
  | "English"
  | "Hindi"
  | "Marathi"
  | "Gujarati";

export type AssistantTone =
  | "Friendly & Warm"
  | "Calm & Minimal"
  | "Direct & Practical"
  | "Motivational"
  | "Elder Brother Style";

export type AssistantFrequency = "Gentle" | "Balanced" | "Active";

export type VoicePreference =
  | "Calm Male Voice"
  | "Calm Female Voice"
  | "Energetic Male Voice"
  | "Energetic Female Voice"
  | "No Voice";

export type NotificationPreference =
  | "Gentle reminders"
  | "Balanced reminders"
  | "Active reminders"
  | "Only critical reminders";

export type WorkType =
  | "Founder / Creator"
  | "Developer"
  | "Designer"
  | "Student"
  | "Manager"
  | "Freelancer"
  | "Other";

export type Timezone = "Asia/Kolkata" | string;

export interface QuietHours {
  enabled: boolean;
  startTime: string;
  endTime: string;
}

export interface UserPrivacySettings {
  memoryEnabled: boolean;
  sensitiveMemoryConsent: boolean;
  activityLoggingEnabled: boolean;
  personalizationEnabled: boolean;
}

export interface UserOnboardingStatus {
  completed: boolean;
  currentDay: number;
  completedDays: number[];
}

export interface UserProfile {
  id: UserId;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  gender?: Gender;
  preferredLanguage: PreferredLanguage;
  timezone: Timezone;
  workType: WorkType;
  assistantTone: AssistantTone;
  assistantFrequency: AssistantFrequency;
  voicePreference: VoicePreference;
  notificationPreference: NotificationPreference;
  quietHours: QuietHours;
  onboarding: UserOnboardingStatus;
  privacy: UserPrivacySettings;
  createdAt: string;
  updatedAt: string;
}

export interface LoginFormValues {
  email: string;
}

export interface SignupFormValues {
  name: string;
  email: string;
  phone: string;
  gender?: Gender;
  preferredLanguage: PreferredLanguage;
  timezone: Timezone;
  workType: WorkType;
  assistantTone: AssistantTone;
  voicePreference: VoicePreference;
  notificationPreference: NotificationPreference;
}

export type UserUpdateInput = Partial<
  Pick<
    UserProfile,
    | "name"
    | "email"
    | "phone"
    | "preferredLanguage"
    | "timezone"
    | "workType"
    | "assistantTone"
    | "assistantFrequency"
    | "voicePreference"
    | "notificationPreference"
    | "quietHours"
    | "privacy"
  >
>;