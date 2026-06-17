export const TASK_CATEGORIES = [
    {
      label: "Work",
      value: "work",
      description: "General work tasks and deliverables",
    },
    {
      label: "Meetings",
      value: "meetings",
      description: "Calls, meetings, reviews, and discussions",
    },
    {
      label: "Deep Work",
      value: "deep-work",
      description: "Focused work blocks without interruption",
    },
    {
      label: "Personal",
      value: "personal",
      description: "Personal tasks, errands, and home responsibilities",
    },
    {
      label: "Health",
      value: "health",
      description: "Hydration, medication, walk, exercise, and wellbeing",
    },
    {
      label: "Family",
      value: "family",
      description: "Family care and relationship responsibilities",
    },
    {
      label: "Learning",
      value: "learning",
      description: "Reading, courses, practice, and skill building",
    },
    {
      label: "Finance",
      value: "finance",
      description: "Payments, bills, invoices, and budget tasks",
    },
  ] as const;
  
  export const TASK_STATUSES = [
    {
      label: "To Do",
      value: "todo",
    },
    {
      label: "In Progress",
      value: "in-progress",
    },
    {
      label: "Done",
      value: "done",
    },
  ] as const;
  
  export const TASK_PRIORITIES = [
    {
      label: "Critical",
      value: "critical",
      description: "Must be done today",
    },
    {
      label: "Important",
      value: "important",
      description: "High value, but not emergency",
    },
    {
      label: "Normal",
      value: "normal",
      description: "Useful but flexible",
    },
    {
      label: "Low",
      value: "low",
      description: "Can be delayed",
    },
  ] as const;
  
  export type TaskCategoryValue = (typeof TASK_CATEGORIES)[number]["value"];
  export type TaskStatusValue = (typeof TASK_STATUSES)[number]["value"];
  export type TaskPriorityValue = (typeof TASK_PRIORITIES)[number]["value"];