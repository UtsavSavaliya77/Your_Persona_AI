export type IntegrationId = string;

export type IntegrationProvider =
  | "whatsapp"
  | "google-calendar"
  | "outlook-calendar"
  | "apple-calendar"
  | "voice-provider"
  | "push-notifications";

export type IntegrationStatus =
  | "mock-connected"
  | "mock-only"
  | "coming-soon"
  | "disabled"
  | "not-connected";

export type IntegrationCategory =
  | "messaging"
  | "calendar"
  | "voice"
  | "notifications";

export interface Integration {
  id: IntegrationId;
  name: string;
  provider: IntegrationProvider;
  description: string;
  status: IntegrationStatus;
  category: IntegrationCategory;
  enabled: boolean;
  actionLabel: string;
  helperText: string;
  lastSyncedAt: string | null;
}

export interface NotificationChannel {
  id: string;
  label: string;
  value:
    | "in-app"
    | "whatsapp-mock"
    | "push-mock"
    | "email-mock"
    | "sms-mock";
  enabled: boolean;
  mockOnly: boolean;
}

export interface VoiceDemoOption {
  id: string;
  label: string;
  value: string;
  description: string;
}

export interface UpdateIntegrationInput {
  status?: IntegrationStatus;
  enabled?: boolean;
  lastSyncedAt?: string | null;
}

export interface MockConnectionAction {
  integrationId: IntegrationId;
  nextStatus: IntegrationStatus;
}