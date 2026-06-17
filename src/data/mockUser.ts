export const mockUser = {
    id: "user_001",
    name: "Utsav",
    email: "utsav@example.com",
    phone: "+91 99999 99999",
    avatarUrl: "/avatar/avatar.jpg",
    gender: "male",
    preferredLanguage: "Hinglish",
    timezone: "Asia/Kolkata",
    workType: "Founder / Creator",
    assistantTone: "Friendly & Warm",
    assistantFrequency: "Balanced",
    voicePreference: "Calm Male Voice",
    notificationPreference: "Gentle reminders",
    quietHours: {
      enabled: true,
      startTime: "10:30 PM",
      endTime: "7:00 AM",
    },
    onboarding: {
      completed: false,
      currentDay: 1,
      completedDays: [1],
    },
    privacy: {
      memoryEnabled: true,
      sensitiveMemoryConsent: false,
      activityLoggingEnabled: true,
      personalizationEnabled: true,
    },
    createdAt: "2026-06-12T09:00:00.000Z",
    updatedAt: "2026-06-12T09:00:00.000Z",
  } as const;
  
  export type MockUser = typeof mockUser;