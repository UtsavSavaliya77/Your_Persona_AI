export const APP_CONFIG = {
    name: "Your Persona",
    shortName: "Persona",
    description:
      "A frontend-only clickable UI prototype for a personal AI assistant experience.",
    version: "0.1.0",
    environment: "prototype",
  
    scope: {
      mode: "frontend-only",
      dataSource: "mock-data",
      persistence: "localStorage",
      backendEnabled: false,
      apiCallsEnabled: false,
      realAuthEnabled: false,
      realIntegrationsEnabled: false,
    },
  
    demoUser: {
      defaultName: "Utsav",
      defaultEmail: "utsav@example.com",
      timezone: "Asia/Kolkata",
      language: "Hinglish",
    },
  
    product: {
      onboardingDays: 4,
      activeModeStartsOnDay: 5,
      maxQuestionsPerOnboardingDay: 5,
    },
  
    ui: {
      defaultTheme: "light",
      defaultAccent: "warm",
      sidebarWidth: 280,
      mobileBreakpoint: 768,
    },
  
    privacy: {
      sensitiveMemoryTypes: [
        "health",
        "family medical",
        "personal relationships",
        "financial",
        "legal",
        "location routine",
        "private emotional notes",
      ],
    },
  } as const;
  
  export const NO_API_RULES = [
    "Do not create src/app/api.",
    "Do not use fetch().",
    "Do not use axios.",
    "Do not use React Query or SWR.",
    "Do not use server actions.",
    "Do not use OpenAI SDK.",
    "Do not use WhatsApp SDK or webhooks.",
    "Do not use calendar provider SDKs.",
    "Do not use speech-to-text or text-to-speech APIs.",
    "Use mock data, local state, Zustand, and localStorage only.",
  ] as const;