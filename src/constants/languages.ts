export const LANGUAGES = [
    {
      label: "Hinglish",
      value: "hinglish",
      example: "Aaj ka main focus design finalization hai.",
    },
    {
      label: "English",
      value: "english",
      example: "Your main focus today is design finalization.",
    },
    {
      label: "Hindi",
      value: "hindi",
      example: "Aaj ka mukhya focus design finalization hai.",
    },
    {
      label: "Marathi",
      value: "marathi",
      example: "Aajcha main focus design finalization aahe.",
    },
    {
      label: "Gujarati",
      value: "gujarati",
      example: "Aaje tamaro main focus design finalization che.",
    },
  ] as const;
  
  export const DEFAULT_LANGUAGE = "hinglish";
  
  export type LanguageValue = (typeof LANGUAGES)[number]["value"];