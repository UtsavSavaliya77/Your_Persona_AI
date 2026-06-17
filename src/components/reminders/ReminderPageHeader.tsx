import { Briefcase, ChevronDown, Pill, Plus, RotateCcw } from "lucide-react";

import { UserAvatar } from "@/components/layout/UserAvatar";
import { Button } from "@/components/ui/button";
import type { ReminderFormState } from "./reminder-page.types";
import { ActionButton } from "./ReminderShared";

interface ReminderPageHeaderProps {
  showQuickMenu: boolean;
  onCreateReminder: () => void;
  onToggleQuickMenu: () => void;
  onQuickCreate: (prefill: Partial<ReminderFormState>) => void;
  onResetDemo: () => void;
}

export function ReminderPageHeader({
  showQuickMenu,
  onCreateReminder,
  onToggleQuickMenu,
  onQuickCreate,
  onResetDemo,
}: ReminderPageHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">Smart reminders</p>
        <h1 className="mt-2 font-serif text-3xl font-black tracking-tight text-[#11135a] sm:text-4xl dark:text-violet-50">
          Reminders
        </h1>
        <p className="mt-3 max-w-2xl text-sm font-medium leading-6 text-[#555891] dark:text-violet-200/70">
          Never miss what matters. Stay on track with smart reminders that work on mobile, tablet, and desktop.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-violet-100 bg-white px-3 py-2 shadow-sm lg:flex dark:border-violet-500/20 dark:bg-white/10">
          <UserAvatar size="sm" />
          <span className="text-sm font-bold text-[#11135a] dark:text-violet-50">Utsav</span>
        </div>
        <div className="relative flex w-full sm:w-auto">
          <Button
            type="button"
            onClick={onCreateReminder}
            className="h-11 flex-1 rounded-l-2xl rounded-r-none bg-violet-600 px-5 text-white hover:bg-violet-700 sm:flex-none"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Reminder
          </Button>
          <Button
            type="button"
            onClick={onToggleQuickMenu}
            className="h-11 rounded-l-none rounded-r-2xl border-l border-white/20 bg-violet-700 px-3 text-white hover:bg-violet-800"
            aria-label="Open quick reminder menu"
          >
            <ChevronDown className="h-4 w-4" />
          </Button>

          {showQuickMenu ? (
            <div className="absolute right-0 top-12 z-30 w-full min-w-64 rounded-2xl border border-violet-100 bg-white p-2 shadow-[0_22px_70px_rgba(88,60,180,0.18)] sm:w-72 dark:border-violet-500/25 dark:bg-[#101017] dark:shadow-[0_22px_70px_rgba(0,0,0,0.45)]">
              <ActionButton
                icon={<Pill className="h-4 w-4" />}
                label="Add medicine reminder"
                onClick={() =>
                  onQuickCreate({
                    title: "Medicine",
                    message: "Take medicine after meal",
                    type: "health",
                    priority: "high",
                    time: "9:00 AM",
                    repeat: "Daily",
                  })
                }
              />
              <ActionButton
                icon={<Briefcase className="h-4 w-4" />}
                label="Add work reminder"
                onClick={() =>
                  onQuickCreate({
                    title: "Project Review",
                    message: "Prepare notes before meeting",
                    type: "work",
                    priority: "high",
                    time: "10:00 AM",
                    repeat: "Weekly Mon",
                  })
                }
              />
              <ActionButton
                icon={<RotateCcw className="h-4 w-4" />}
                label="Reset demo reminders"
                onClick={onResetDemo}
              />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
