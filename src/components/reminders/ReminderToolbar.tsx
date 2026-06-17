import { Filter, RotateCcw, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { ReminderChannel, ReminderPriority, ReminderStatus } from "@/types/reminder.types";
import { tabs } from "./reminder-page.constants";
import type { ReminderTab, SortMode } from "./reminder-page.types";
import { FilterSelect } from "./ReminderShared";

interface ReminderToolbarProps {
  activeTab: ReminderTab;
  searchTerm: string;
  showFilters: boolean;
  priorityFilter: "all" | ReminderPriority;
  channelFilter: "all" | ReminderChannel;
  statusFilter: "all" | ReminderStatus;
  sortMode: SortMode;
  onTabChange: (tab: ReminderTab) => void;
  onSearchChange: (value: string) => void;
  onToggleFilters: () => void;
  onPriorityFilterChange: (value: "all" | ReminderPriority) => void;
  onChannelFilterChange: (value: "all" | ReminderChannel) => void;
  onStatusFilterChange: (value: "all" | ReminderStatus) => void;
  onSortChange: (value: SortMode) => void;
  onClearFilters: () => void;
}

export function ReminderToolbar({
  activeTab,
  searchTerm,
  showFilters,
  priorityFilter,
  channelFilter,
  statusFilter,
  sortMode,
  onTabChange,
  onSearchChange,
  onToggleFilters,
  onPriorityFilterChange,
  onChannelFilterChange,
  onStatusFilterChange,
  onSortChange,
  onClearFilters,
}: ReminderToolbarProps) {
  return (
    <div className="w-full min-w-0 max-w-full rounded-[26px] border border-violet-100 bg-white p-4 shadow-[0_18px_80px_rgba(88,60,180,0.06)] dark:border-violet-500/20 dark:bg-white/10 dark:shadow-[0_18px_80px_rgba(0,0,0,0.24)]">
      <div className="flex min-w-0 flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="-mx-1 flex min-w-0 flex-nowrap gap-2 overflow-x-auto px-1 pb-1 xl:flex-wrap xl:overflow-visible">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => onTabChange(tab.value)}
              className={cn(
                "h-10 shrink-0 rounded-xl border border-violet-100 bg-white px-5 text-sm font-bold text-[#4e5390] transition hover:border-violet-200 hover:bg-violet-50 dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100 dark:hover:bg-white/15",
                activeTab === tab.value &&
                  "border-violet-600 bg-violet-600 text-white shadow-[0_12px_25px_rgba(109,67,226,0.25)] hover:bg-violet-600 dark:border-violet-300 dark:bg-violet-500",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center xl:w-[520px] xl:max-w-full">
          <div className="relative min-w-0">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-500" />
            <Input
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search reminders..."
              className="h-11 rounded-2xl border-violet-100 bg-violet-50/30 pl-10 text-sm dark:border-violet-500/25 dark:bg-black/20 dark:text-violet-50"
            />
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={onToggleFilters}
            className={cn(
              "h-11 rounded-2xl border-violet-100 bg-white px-5 text-violet-700 hover:bg-violet-50 dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100 dark:hover:bg-white/15",
              showFilters && "border-violet-400 bg-violet-50 dark:border-violet-300/50 dark:bg-violet-500/20",
            )}
          >
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>

          <label className="flex h-11 items-center gap-2 rounded-2xl border border-violet-100 bg-white px-4 text-sm font-bold text-[#4e5390] dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100">
            Sort:
            <select
              value={sortMode}
              onChange={(event) => onSortChange(event.target.value as SortMode)}
              className="bg-transparent text-violet-700 outline-none dark:text-violet-100"
            >
              <option value="time">Time</option>
              <option value="date">Date</option>
              <option value="priority">Priority</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>
      </div>

      {showFilters ? (
        <div className="mt-4 grid gap-3 rounded-2xl border border-violet-100 bg-violet-50/40 p-4 sm:grid-cols-2 xl:grid-cols-4 dark:border-violet-500/20 dark:bg-black/20">
          <FilterSelect
            label="Priority"
            value={priorityFilter}
            onChange={(value) => onPriorityFilterChange(value as "all" | ReminderPriority)}
            options={[
              ["all", "All priorities"],
              ["high", "High"],
              ["medium", "Medium"],
              ["normal", "Normal"],
              ["low", "Low"],
            ]}
          />
          <FilterSelect
            label="Channel"
            value={channelFilter}
            onChange={(value) => onChannelFilterChange(value as "all" | ReminderChannel)}
            options={[
              ["all", "All channels"],
              ["push", "Push"],
              ["whatsapp", "WhatsApp"],
              ["email", "Email"],
              ["sms", "SMS"],
            ]}
          />
          <FilterSelect
            label="Status"
            value={statusFilter}
            onChange={(value) => onStatusFilterChange(value as "all" | ReminderStatus)}
            options={[
              ["all", "All status"],
              ["upcoming", "Upcoming"],
              ["overdue", "Overdue"],
              ["snoozed", "Snoozed"],
              ["muted-today", "Muted"],
              ["completed", "Completed"],
            ]}
          />
          <div className="flex items-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClearFilters}
              className="h-11 w-full rounded-2xl border-violet-100 bg-white text-violet-700 dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Clear
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
