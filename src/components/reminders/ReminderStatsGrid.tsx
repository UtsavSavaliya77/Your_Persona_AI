import type { ReactNode } from "react";
import { AlertCircle, Bell, CalendarCheck2, CheckCircle2, Clock3 } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ReminderTab } from "./reminder-page.types";

interface ReminderStats {
  all: number;
  completed: number;
  today: number;
  overdue: number;
  upcoming: number;
}

interface ReminderStatsGridProps {
  stats: ReminderStats;
  activeTab: ReminderTab;
  onTabChange: (tab: ReminderTab) => void;
}

export function ReminderStatsGrid({ stats, activeTab, onTabChange }: ReminderStatsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      <StatSummaryCard
        icon={<Bell className="h-7 w-7" />}
        title="All Reminders"
        value={stats.all}
        hint="Total"
        active={activeTab === "all"}
        onClick={() => onTabChange("all")}
      />
      <StatSummaryCard
        icon={<CheckCircle2 className="h-7 w-7 text-emerald-500 dark:text-emerald-300" />}
        title="Completed"
        value={stats.completed}
        hint="This Week"
        active={activeTab === "completed"}
        onClick={() => onTabChange("completed")}
      />
      <StatSummaryCard
        icon={<Clock3 className="h-7 w-7 text-orange-500 dark:text-orange-300" />}
        title="Due Today"
        value={stats.today}
        hint="Stay Focused"
        active={activeTab === "today"}
        onClick={() => onTabChange("today")}
      />
      <StatSummaryCard
        icon={<AlertCircle className="h-7 w-7 text-rose-500 dark:text-rose-300" />}
        title="Overdue"
        value={stats.overdue}
        hint="Take Action"
        active={activeTab === "overdue"}
        onClick={() => onTabChange("overdue")}
      />
      <StatSummaryCard
        icon={<CalendarCheck2 className="h-7 w-7" />}
        title="Upcoming"
        value={stats.upcoming}
        hint="Next 7 Days"
        active={activeTab === "upcoming"}
        onClick={() => onTabChange("upcoming")}
      />
    </div>
  );
}

function StatSummaryCard({
  icon,
  title,
  value,
  hint,
  active,
  onClick,
}: {
  icon: ReactNode;
  title: string;
  value: number;
  hint: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group rounded-[26px] border border-violet-100 bg-white p-4 text-left shadow-[0_20px_80px_rgba(88,60,180,0.06)] transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_24px_90px_rgba(88,60,180,0.1)] sm:p-5 dark:border-violet-500/20 dark:bg-white/10 dark:shadow-[0_20px_80px_rgba(0,0,0,0.24)] dark:hover:bg-white/15",
        active && "border-violet-300 ring-2 ring-violet-100 dark:border-violet-300/50 dark:ring-violet-400/20",
      )}
    >
      <div className="flex items-center gap-4 xl:flex-col xl:items-start 2xl:flex-row 2xl:items-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-50 to-purple-100 text-violet-600 dark:from-violet-500/20 dark:to-purple-500/20 dark:text-violet-100 sm:h-16 sm:w-16">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-2xl font-black text-[#11135a] dark:text-violet-50">{value}</div>
          <p className="truncate text-sm font-semibold text-[#67679e] dark:text-violet-100">{title}</p>
          <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#7b66d9] dark:text-violet-200/70">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            {hint}
          </p>
        </div>
      </div>
    </button>
  );
}
