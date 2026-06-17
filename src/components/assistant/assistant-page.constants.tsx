import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Heart,
  HeartPulse,
  Timer,
} from "lucide-react";

export const feelingOptions = [
  { id: "great", label: "Great", emoji: "😊", prompt: "I feel great today. Help me keep this momentum." },
  { id: "good", label: "Good", emoji: "🙂", prompt: "I feel good today. Help me plan calmly." },
  { id: "okay", label: "Okay", emoji: "😐", prompt: "I feel okay today. Help me choose one next step." },
  { id: "tired", label: "Tired", emoji: "😔", prompt: "I feel tired. Help me reduce my workload into small steps." },
  { id: "overwhelmed", label: "Overwhelmed", emoji: "😟", prompt: "I feel overwhelmed. Please help me breathe and prioritize." },
] as const;

export type FeelingOption = (typeof feelingOptions)[number];
export type FeelingId = FeelingOption["id"];

export const promptChips = [
  {
    label: "Re-prioritize my tasks",
    icon: <CheckCircle2 className="h-4 w-4" />,
    prompt: "Re-prioritize my tasks and tell me what to do first.",
  },
  {
    label: "Help me create a plan",
    icon: <CalendarDays className="h-4 w-4" />,
    prompt: "Help me create a realistic plan for the rest of my day.",
  },
  {
    label: "Just listen",
    icon: <Heart className="h-4 w-4" />,
    prompt: "Just listen while I explain what is feeling heavy.",
  },
] as const;

export const quickActions = [
  {
    label: "Plan my day",
    icon: <CalendarDays className="h-4 w-4" />,
    prompt: "Plan my day with calm focus and realistic breaks.",
  },
  {
    label: "Review my tasks",
    icon: <CheckCircle2 className="h-4 w-4" />,
    prompt: "Review my tasks and suggest the top priority.",
  },
  {
    label: "Breathing exercise",
    icon: <HeartPulse className="h-4 w-4" />,
    prompt: "Guide me through a short breathing exercise.",
  },
  {
    label: "Journaling prompt",
    icon: <BookOpen className="h-4 w-4" />,
    prompt: "Give me a gentle journaling prompt for today.",
  },
] as const;

export const suggestedCards = [
  {
    title: "5-min Breathing",
    subtitle: "Reset your mind",
    icon: <HeartPulse className="h-5 w-5" />,
    prompt: "Start a 5 minute breathing reset.",
  },
  {
    title: "Gratitude Journal",
    subtitle: "Boost positivity",
    icon: <BookOpen className="h-5 w-5" />,
    prompt: "Give me three gratitude journal prompts.",
  },
  {
    title: "Focus Timer",
    subtitle: "25 min deep work",
    icon: <Timer className="h-5 w-5" />,
    prompt: "Set up a 25 minute focus timer plan.",
  },
] as const;
