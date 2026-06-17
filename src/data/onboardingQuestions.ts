export const onboardingQuestions = [
    {
      day: 1,
      title: "Routine",
      subtitle: "Basic life rhythm samajhte hain.",
      route: "/onboarding/day-1",
      questions: [
        {
          id: "day1_q1",
          question: "Usually aap kis time wake up karte ho?",
          inputType: "single-select",
          options: ["Before 6 AM", "6-8 AM", "8-10 AM", "After 10 AM"],
        },
        {
          id: "day1_q2",
          question: "Aapka normal work start time kya hota hai?",
          inputType: "single-select",
          options: ["Before 9 AM", "9-11 AM", "After 11 AM", "Flexible"],
        },
        {
          id: "day1_q3",
          question: "Meals ya breaks ke liye reminders chahiye?",
          inputType: "multi-select",
          options: ["Breakfast", "Lunch", "Evening snack", "Dinner", "Hydration"],
        },
        {
          id: "day1_q4",
          question: "Reminder style kaisa prefer karoge?",
          inputType: "single-select",
          options: ["Gentle", "Balanced", "Direct", "Motivational"],
        },
      ],
    },
    {
      day: 2,
      title: "Work",
      subtitle: "Work, meetings, focus aur stress points.",
      route: "/onboarding/day-2",
      questions: [
        {
          id: "day2_q1",
          question: "Aapka main work type kya hai?",
          inputType: "single-select",
          options: [
            "Founder / Creator",
            "Developer",
            "Designer",
            "Student",
            "Manager",
            "Freelancer",
          ],
        },
        {
          id: "day2_q2",
          question: "Meetings usually kitni frequent hoti hain?",
          inputType: "single-select",
          options: ["Rare", "Few per week", "Daily", "Too many"],
        },
        {
          id: "day2_q3",
          question: "Deep work ke liye best time kab hota hai?",
          inputType: "single-select",
          options: ["Morning", "After lunch", "Evening", "Late night"],
        },
        {
          id: "day2_q4",
          question: "Work me sabse common stress point kya hai?",
          inputType: "multi-select",
          options: [
            "Too many tasks",
            "Unclear priorities",
            "Late feedback",
            "Meetings",
            "Context switching",
          ],
        },
      ],
    },
    {
      day: 3,
      title: "Personal + Health",
      subtitle: "Family, health, mood aur relaxation preferences.",
      route: "/onboarding/day-3",
      questions: [
        {
          id: "day3_q1",
          question: "Personal responsibilities me reminders useful honge?",
          inputType: "multi-select",
          options: [
            "Family care",
            "Medicine",
            "Bills",
            "Shopping",
            "Calls",
            "Appointments",
          ],
        },
        {
          id: "day3_q2",
          question: "Health routines me kya track karna hai?",
          inputType: "multi-select",
          options: ["Hydration", "Walk", "Exercise", "Sleep", "Medication"],
        },
        {
          id: "day3_q3",
          question: "Mood usually kis cheez se affect hota hai?",
          inputType: "multi-select",
          options: [
            "Missed deadlines",
            "Meetings",
            "Family stress",
            "Low sleep",
            "Too much screen time",
          ],
        },
        {
          id: "day3_q4",
          question: "Relaxation ke liye kya suggest karna useful hoga?",
          inputType: "multi-select",
          options: ["Short walk", "Music", "Breathing", "Tea break", "No suggestion"],
        },
      ],
    },
    {
      day: 4,
      title: "Assistant Calibration",
      subtitle: "Assistant ka tone, frequency aur boundaries set karte hain.",
      route: "/onboarding/day-4",
      questions: [
        {
          id: "day4_q1",
          question: "Assistant ka tone kaisa hona chahiye?",
          inputType: "single-select",
          options: [
            "Friendly & Warm",
            "Calm & Minimal",
            "Direct & Practical",
            "Motivational",
            "Elder Brother Style",
          ],
        },
        {
          id: "day4_q2",
          question: "Aap kis language style me reminders prefer karoge?",
          inputType: "single-select",
          options: ["Hinglish", "English", "Hindi", "Marathi", "Gujarati"],
        },
        {
          id: "day4_q3",
          question: "Reminder frequency kitni honi chahiye?",
          inputType: "single-select",
          options: ["Gentle", "Balanced", "Active"],
        },
        {
          id: "day4_q4",
          question: "Annoyance limit kya rakhein?",
          inputType: "single-select",
          options: [
            "Only critical reminders",
            "Important + routine reminders",
            "Frequent follow-ups okay",
            "Ask before increasing frequency",
          ],
        },
        {
          id: "day4_q5",
          question: "End-of-day review chahiye?",
          inputType: "single-select",
          options: ["Yes, daily", "Only weekdays", "Only when busy", "No"],
        },
      ],
    },
  ] as const;
  
  export type OnboardingDay = (typeof onboardingQuestions)[number];
  export type OnboardingQuestion = OnboardingDay["questions"][number];