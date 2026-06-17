export const ROUTES = {
    HOME: "/",
  
    AUTH: {
      LOGIN: "/auth/login",
      SIGNUP: "/auth/signup",
    },
  
    ONBOARDING: {
      ROOT: "/onboarding",
      DAY_1: "/onboarding/day-1",
      DAY_2: "/onboarding/day-2",
      DAY_3: "/onboarding/day-3",
      DAY_4: "/onboarding/day-4",
    },
  
    APP: {
      DASHBOARD: "/dashboard",
      DAILY_PLAN: "/daily-plan",
      TASKS: "/tasks",
      REMINDERS: "/reminders",
      ASSISTANT: "/assistant",
      CHAT: "/chat",
      VOICE_MODE: "/voice-mode",
      MOOD_TRACKER: "/mood-tracker",
      INSIGHTS: "/insights",
      INTEGRATIONS: "/integrations",
      PRIVACY_CENTER: "/privacy-center",
      SETTINGS: "/settings",
    },
  } as const;
  
  export const PUBLIC_ROUTES = [
    ROUTES.HOME,
    ROUTES.AUTH.LOGIN,
    ROUTES.AUTH.SIGNUP,
  ] as const;
  
  export const ONBOARDING_ROUTES = [
    ROUTES.ONBOARDING.ROOT,
    ROUTES.ONBOARDING.DAY_1,
    ROUTES.ONBOARDING.DAY_2,
    ROUTES.ONBOARDING.DAY_3,
    ROUTES.ONBOARDING.DAY_4,
  ] as const;
  
  export const APP_ROUTES = [
    ROUTES.APP.DASHBOARD,
    ROUTES.APP.DAILY_PLAN,
    ROUTES.APP.TASKS,
    ROUTES.APP.REMINDERS,
    ROUTES.APP.ASSISTANT,
    ROUTES.APP.CHAT,
    ROUTES.APP.VOICE_MODE,
    ROUTES.APP.MOOD_TRACKER,
    ROUTES.APP.INSIGHTS,
    ROUTES.APP.INTEGRATIONS,
    ROUTES.APP.PRIVACY_CENTER,
    ROUTES.APP.SETTINGS,
  ] as const;
  
  export const SIDEBAR_NAV_ITEMS = [
    {
      title: "Dashboard",
      href: ROUTES.APP.DASHBOARD,
      description: "Today plan, reminders, tasks, and assistant summary",
    },
    {
      title: "Daily Plan",
      href: ROUTES.APP.DAILY_PLAN,
      description: "Turn your typed day plan into a mock timeline",
    },
    {
      title: "Tasks",
      href: ROUTES.APP.TASKS,
      description: "Create, edit, filter, and complete demo tasks",
    },
    {
      title: "Reminders",
      href: ROUTES.APP.REMINDERS,
      description: "View reminder timeline, snooze, mute, and priority states",
    },
    {
      title: "Assistant",
      href: ROUTES.APP.ASSISTANT,
      description: "Mock assistant chat, quick actions, smart context, and insights",
    },
    {
      title: "Voice Mode",
      href: ROUTES.APP.VOICE_MODE,
      description: "Fake voice recording UI and transcript preview",
    },
    {
      title: "Mood Tracker",
      href: ROUTES.APP.MOOD_TRACKER,
      description: "Mood selection, notes, and mock history",
    },
    {
      title: "Insights",
      href: ROUTES.APP.INSIGHTS,
      description: "View personal insights, patterns, and local mock memories",
    },
    {
      title: "Integrations",
      href: ROUTES.APP.INTEGRATIONS,
      description: "Mock connected states for WhatsApp, calendar, and voice",
    },
    {
      title: "Privacy Center",
      href: ROUTES.APP.PRIVACY_CENTER,
      description: "Consent toggles, mock export, delete, and activity logs",
    },
    {
      title: "Settings",
      href: ROUTES.APP.SETTINGS,
      description: "Profile, language, tone, quiet hours, and privacy settings",
    },
  ] as const;
  
  export const ONBOARDING_STEPS = [
    {
      day: 1,
      title: "Routine",
      href: ROUTES.ONBOARDING.DAY_1,
      description: "Wake, sleep, work, meals, and reminder style",
    },
    {
      day: 2,
      title: "Work",
      href: ROUTES.ONBOARDING.DAY_2,
      description: "Meetings, focus blocks, recurring tasks, and stress points",
    },
    {
      day: 3,
      title: "Personal + Health",
      href: ROUTES.ONBOARDING.DAY_3,
      description: "Family, health routines, hydration, mood, and relaxation",
    },
    {
      day: 4,
      title: "Assistant Calibration",
      href: ROUTES.ONBOARDING.DAY_4,
      description: "Tone, language, frequency, annoyance limits, and voice notes",
    },
  ] as const;
  
  export type AppRoute = (typeof APP_ROUTES)[number];
  export type PublicRoute = (typeof PUBLIC_ROUTES)[number];
  export type OnboardingRoute = (typeof ONBOARDING_ROUTES)[number];