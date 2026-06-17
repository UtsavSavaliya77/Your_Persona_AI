export const ASSISTANT_TONES = [
    {
      label: "Friendly & Warm",
      value: "friendly-warm",
      description: "Soft, caring, and personal without being too formal.",
      sample: "Hey Utsav, 11 baje client meeting hai. Notes ek baar check kar lena.",
    },
    {
      label: "Calm & Minimal",
      value: "calm-minimal",
      description: "Short, peaceful reminders with very little noise.",
      sample: "Client meeting at 11:00 AM. Review notes before joining.",
    },
    {
      label: "Direct & Practical",
      value: "direct-practical",
      description: "Clear, action-focused, and straight to the point.",
      sample: "Prepare for client meeting now. Check notes and design file.",
    },
    {
      label: "Motivational",
      value: "motivational",
      description: "Encouraging tone for productivity and momentum.",
      sample: "You’ve got this. Prepare once and the client meeting will go smoothly.",
    },
    {
      label: "Elder Brother Style",
      value: "elder-brother",
      description: "Caring, protective, and slightly informal.",
      sample: "Bhai, 11 baje meeting hai. Pehle se notes aur design file ready rakh.",
    },
  ] as const;
  
  export const DEFAULT_ASSISTANT_TONE = "friendly-warm";
  
  export const ASSISTANT_FREQUENCIES = [
    {
      label: "Gentle",
      value: "gentle",
      description: "Only important reminders and check-ins.",
    },
    {
      label: "Balanced",
      value: "balanced",
      description: "Important reminders plus helpful planning nudges.",
    },
    {
      label: "Active",
      value: "active",
      description: "Frequent reminders, follow-ups, and motivation.",
    },
  ] as const;
  
  export type AssistantToneValue = (typeof ASSISTANT_TONES)[number]["value"];
  export type AssistantFrequencyValue =
    (typeof ASSISTANT_FREQUENCIES)[number]["value"];