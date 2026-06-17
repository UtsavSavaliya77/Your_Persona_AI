export const mockChatMessages = [
  {
    id: "msg_001",
    role: "assistant",
    content:
      "Hi Utsav! How are you doing today? 💜\nWant to talk about something or plan your next steps?",
    createdAt: "2026-05-16T10:20:00.000Z",
    status: "sent",
  },
  {
    id: "msg_002",
    role: "user",
    content: "Aaj thoda overwhelmed feel ho raha hai.",
    createdAt: "2026-05-16T10:21:00.000Z",
    status: "sent",
  },
  {
    id: "msg_003",
    role: "assistant",
    content:
      "It's okay to feel that way sometimes.\nBreathe. You're not alone, I've got you. 💜\nWhat's feeling heavy right now?",
    createdAt: "2026-05-16T10:21:20.000Z",
    status: "sent",
  },
  {
    id: "msg_004",
    role: "user",
    content: "Kaafi kaam hai. Focus karna mushkil ho raha hai.",
    createdAt: "2026-05-16T10:22:00.000Z",
    status: "sent",
  },
  {
    id: "msg_005",
    role: "assistant",
    content:
      "Let's break it down together.\nOne step at a time. You'll feel light again. ✨\nWould you like me to help you:\n\n• Re-prioritize your tasks\n• Create a realistic plan\n• Or just listen?",
    createdAt: "2026-05-16T10:22:20.000Z",
    status: "sent",
  },
] as const;

export const mockSuggestedPrompts = [
  "Re-prioritize my tasks",
  "Help me create a plan",
  "Just listen",
  "Start a breathing reset",
  "Give me a journaling prompt",
] as const;

export const mockAssistantReplies = [
  {
    id: "reply_001",
    keywords: ["overwhelmed", "stress", "heavy", "tired", "thak", "mushkil"],
    reply:
      "I hear you. Let's make this lighter: pause for one breath, pick only one important task, and keep the next 25 minutes simple. You don't need to solve everything at once. 💜",
  },
  {
    id: "reply_002",
    keywords: ["plan", "day", "aaj", "realistic"],
    reply:
      "Here's a calm plan: first handle the Phoenix review, then take a 5-minute reset, then do one focused 25-minute work sprint. Keep the evening light.",
  },
  {
    id: "reply_003",
    keywords: ["priority", "re-prioritize", "important", "tasks"],
    reply:
      "Top priority: Review PRD for Phoenix. Next: respond to urgent messages. Later: low-pressure personal reminders. Let's protect your focus first.",
  },
  {
    id: "reply_004",
    keywords: ["breathing", "breathe", "calm", "reset"],
    reply:
      "Let's do a quick reset: inhale for 4, hold for 2, exhale for 6. Repeat this three times. Then choose the smallest next action.",
  },
  {
    id: "reply_005",
    keywords: ["journal", "journaling", "gratitude"],
    reply:
      "Journal prompt: What is one thing that feels heavy, one thing I can release, and one tiny action that would make today feel better?",
  },
  {
    id: "reply_006",
    keywords: ["listen", "talk", "feel"],
    reply:
      "I'm here. Share it slowly. No pressure to make it perfect — just say what's on your mind, and I'll stay with you. 💜",
  },
] as const;

export function getMockAssistantReply(message: string) {
  const normalizedMessage = message.toLowerCase();

  const matchedReply = mockAssistantReplies.find((item) =>
    item.keywords.some((keyword) => normalizedMessage.includes(keyword)),
  );

  return (
    matchedReply?.reply ??
    "Samajh gaya. Let's keep it simple: tell me one thing you want to feel better about, and I'll help you take the next small step."
  );
}

export type MockChatMessage = (typeof mockChatMessages)[number];
