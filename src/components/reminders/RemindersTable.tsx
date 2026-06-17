import { Bell, Check, Clock3, Copy, Edit3, MoreHorizontal, Trash2, VolumeX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Reminder } from "@/types/reminder.types";
import {
  channelIcon,
  channelLabel,
  getDateLabel,
  iconTone,
  normalChannels,
  priorityClass,
  priorityLabel,
  reminderIcon,
  statusClass,
  statusLabel,
  typeClass,
  typeLabel,
} from "./reminder-page.utils";
import { ActionButton, BadgePill } from "./ReminderShared";

interface RemindersTableProps {
  reminders: Reminder[];
  selectedIds: string[];
  activeMenuId: string | null;
  allVisibleSelected: boolean;
  onToggleSelectAll: () => void;
  onToggleSelected: (id: string) => void;
  onToggleMenu: (id: string) => void;
  onEdit: (reminder: Reminder) => void;
  onToggleComplete: (reminder: Reminder) => void;
  onDuplicate: (reminder: Reminder) => void;
  onSnooze: (reminder: Reminder, snoozeFor: string) => void;
  onMute: (reminder: Reminder) => void;
  onDelete: (reminder: Reminder) => void;
  onClearFilters: () => void;
}

function ReminderActions({
  reminder,
  onDuplicate,
  onEdit,
  onMute,
  onSnooze,
  onToggleComplete,
  onDelete,
}: Pick<RemindersTableProps, "onDuplicate" | "onEdit" | "onMute" | "onSnooze" | "onToggleComplete" | "onDelete"> & {
  reminder: Reminder;
}) {
  return (
    <div className="w-56 rounded-2xl border border-violet-100 bg-white p-2 text-left shadow-[0_18px_65px_rgba(88,60,180,0.16)] dark:border-violet-500/25 dark:bg-[#101017] dark:shadow-[0_18px_65px_rgba(0,0,0,0.45)]">
      <ActionButton icon={<Edit3 className="h-4 w-4" />} label="Edit" onClick={() => onEdit(reminder)} />
      <ActionButton
        icon={<Check className="h-4 w-4" />}
        label={reminder.status === "completed" ? "Mark upcoming" : "Mark completed"}
        onClick={() => onToggleComplete(reminder)}
      />
      <ActionButton icon={<Copy className="h-4 w-4" />} label="Duplicate" onClick={() => onDuplicate(reminder)} />
      <ActionButton
        icon={<Clock3 className="h-4 w-4" />}
        label="Snooze 10 min"
        onClick={() => onSnooze(reminder, "10 min")}
      />
      <ActionButton
        icon={<VolumeX className="h-4 w-4" />}
        label="Mute today"
        onClick={() => onMute(reminder)}
      />
      <ActionButton
        icon={<Trash2 className="h-4 w-4" />}
        label="Delete"
        danger
        onClick={() => onDelete(reminder)}
      />
    </div>
  );
}

export function RemindersTable({
  reminders,
  selectedIds,
  activeMenuId,
  allVisibleSelected,
  onToggleSelectAll,
  onToggleSelected,
  onToggleMenu,
  onEdit,
  onToggleComplete,
  onDuplicate,
  onSnooze,
  onMute,
  onDelete,
  onClearFilters,
}: RemindersTableProps) {
  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-[26px] border border-violet-100 bg-white shadow-[0_20px_90px_rgba(88,60,180,0.08)] dark:border-violet-500/20 dark:bg-white/10 dark:shadow-[0_20px_90px_rgba(0,0,0,0.28)]">
      <div className="flex items-center justify-between gap-3 border-b border-violet-100 bg-violet-50/30 px-4 py-3 hidden dark:border-violet-500/20 dark:bg-white/[0.04]">
        <label className="flex items-center gap-3 text-sm font-black text-[#3e3f7a] dark:text-violet-100">
          <input
            type="checkbox"
            checked={allVisibleSelected}
            onChange={onToggleSelectAll}
            aria-label="Select all visible reminders"
            className="h-4 w-4 rounded border-violet-200 accent-violet-600"
          />
          Select all
        </label>
        <span className="rounded-xl bg-white px-3 py-1.5 text-xs font-black text-violet-700 dark:bg-white/10 dark:text-violet-100">
          {reminders.length} visible
        </span>
      </div>

      {/* <div className="grid gap-3 p-3 lg:hidden">
        {reminders.map((reminder) => {
          const channels = normalChannels(reminder);
          const selected = selectedIds.includes(reminder.id);

          return (
            <article
              key={reminder.id}
              className={cn(
                "relative rounded-[24px] border border-violet-100 bg-white p-4 shadow-sm transition dark:border-violet-500/20 dark:bg-black/20",
                selected && "border-violet-400 bg-violet-50/60 dark:border-violet-300/60 dark:bg-violet-500/10",
              )}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => onToggleSelected(reminder.id)}
                  aria-label={`Select ${reminder.title}`}
                  className="mt-3 h-4 w-4 rounded border-violet-200 accent-violet-600"
                />
                <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl", iconTone(reminder.type))}>
                  {reminderIcon(reminder.type)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-black text-[#11135a] dark:text-violet-50">{reminder.title}</h3>
                      <p className="mt-1 line-clamp-2 text-sm font-medium leading-5 text-[#62639a] dark:text-violet-200/70">
                        {reminder.message}
                      </p>
                    </div>
                    <div className="relative shrink-0">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => onToggleMenu(reminder.id)}
                        className="rounded-full text-violet-700 hover:bg-violet-50 dark:text-violet-100 dark:hover:bg-white/10"
                        aria-label={`Open actions for ${reminder.title}`}
                      >
                        <MoreHorizontal className="h-5 w-5" />
                      </Button>
                      {activeMenuId === reminder.id ? (
                        <div className="absolute right-0 top-10 z-20">
                          <ReminderActions
                            reminder={reminder}
                            onEdit={onEdit}
                            onToggleComplete={onToggleComplete}
                            onDuplicate={onDuplicate}
                            onSnooze={onSnooze}
                            onMute={onMute}
                            onDelete={onDelete}
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                    <div className="rounded-2xl bg-violet-50 px-3 py-2 dark:bg-white/5">
                      <p className="text-[11px] font-black uppercase tracking-wide text-[#7778a8] dark:text-violet-200/60">Time</p>
                      <p className="mt-1 font-black text-[#11135a] dark:text-violet-50">{reminder.time}</p>
                      <p className={cn("mt-0.5 text-xs font-bold text-[#696a9e] dark:text-violet-200/70", reminder.status === "overdue" && "text-rose-500 dark:text-rose-300")}>
                        {getDateLabel(reminder.date)}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-violet-50 px-3 py-2 dark:bg-white/5">
                      <p className="text-[11px] font-black uppercase tracking-wide text-[#7778a8] dark:text-violet-200/60">Repeat</p>
                      <p className="mt-1 font-black text-[#11135a] dark:text-violet-50">{reminder.repeat ?? "Once"}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <BadgePill className={typeClass(reminder.type)}>{typeLabel(reminder.type)}</BadgePill>
                    <BadgePill className={priorityClass(reminder.priority)}>{priorityLabel(reminder.priority)}</BadgePill>
                    <BadgePill className={statusClass(reminder.status)}>{statusLabel(reminder.status)}</BadgePill>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {channels.map((channel) => (
                      <span
                        key={`${reminder.id}-${channel}`}
                        title={channelLabel(channel)}
                        className="flex h-9 items-center gap-2 rounded-xl border border-violet-100 bg-white px-3 text-xs font-black text-violet-600 shadow-sm dark:border-violet-500/20 dark:bg-white/10 dark:text-violet-100"
                      >
                        {channelIcon(channel)}
                        {channelLabel(channel)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div> */}

      <div className="w-full max-w-full overflow-x-auto lg:block">
        <table className="min-w-[1050px] w-full text-left text-sm">
          <thead className="bg-violet-50/30 text-xs font-black uppercase tracking-[0.03em] text-[#62639a] dark:bg-white/[0.04] dark:text-violet-200/70">
            <tr>
              <th className="w-12 px-5 py-4">
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={onToggleSelectAll}
                  aria-label="Select all visible reminders"
                  className="h-4 w-4 rounded border-violet-200 accent-violet-600"
                />
              </th>
              <th className="px-3 py-4">Reminder</th>
              <th className="px-3 py-4">Type</th>
              <th className="px-3 py-4">Priority</th>
              <th className="px-3 py-4">Time</th>
              <th className="px-3 py-4">Repeat</th>
              <th className="px-3 py-4">Channels</th>
              <th className="px-3 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reminders.map((reminder) => {
              const channels = normalChannels(reminder);
              const selected = selectedIds.includes(reminder.id);

              return (
                <tr
                  key={reminder.id}
                  className={cn(
                    "border-t border-violet-100/80 transition hover:bg-violet-50/30 dark:border-violet-500/15 dark:hover:bg-white/5",
                    selected && "bg-violet-50/40 dark:bg-violet-500/10",
                  )}
                >
                  <td className="px-5 py-4 align-middle">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => onToggleSelected(reminder.id)}
                      aria-label={`Select ${reminder.title}`}
                      className="h-4 w-4 rounded border-violet-200 accent-violet-600"
                    />
                  </td>
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-4">
                      <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl", iconTone(reminder.type))}>
                        {reminderIcon(reminder.type)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-black text-[#11135a] dark:text-violet-50">{reminder.title}</p>
                        <p className="mt-1 max-w-[260px] truncate text-xs font-medium text-[#62639a] dark:text-violet-200/70">
                          {reminder.message}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4">
                    <BadgePill className={typeClass(reminder.type)}>{typeLabel(reminder.type)}</BadgePill>
                  </td>
                  <td className="px-3 py-4">
                    <BadgePill className={priorityClass(reminder.priority)}>{priorityLabel(reminder.priority)}</BadgePill>
                  </td>
                  <td className="px-3 py-4">
                    <p className="font-bold text-[#11135a] dark:text-violet-50">{reminder.time}</p>
                    <p
                      className={cn(
                        "mt-1 text-xs font-bold text-[#696a9e] dark:text-violet-200/70",
                        reminder.status === "overdue" && "text-rose-500 dark:text-rose-300",
                      )}
                    >
                      {getDateLabel(reminder.date)}
                    </p>
                  </td>
                  <td className="px-3 py-4 text-xs font-bold leading-5 text-[#62639a] dark:text-violet-200/70">
                    {reminder.repeat ?? "Once"}
                  </td>
                  <td className="px-3 py-4">
                    <div className="flex flex-wrap gap-2">
                      {channels.map((channel) => (
                        <span
                          key={`${reminder.id}-${channel}`}
                          title={channelLabel(channel)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-100 bg-white text-violet-600 shadow-sm dark:border-violet-500/20 dark:bg-white/10 dark:text-violet-100"
                        >
                          {channelIcon(channel)}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-3 py-4">
                    <BadgePill className={statusClass(reminder.status)}>{statusLabel(reminder.status)}</BadgePill>
                  </td>
                  <td className="relative px-5 py-4 text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => onToggleMenu(reminder.id)}
                      className="rounded-full text-violet-700 hover:bg-violet-50 dark:text-violet-100 dark:hover:bg-white/10"
                      aria-label={`Open actions for ${reminder.title}`}
                    >
                      <MoreHorizontal className="h-5 w-5" />
                    </Button>

                    {activeMenuId === reminder.id ? (
                      <div className="absolute right-5 top-12 z-20">
                        <ReminderActions
                          reminder={reminder}
                          onEdit={onEdit}
                          onToggleComplete={onToggleComplete}
                          onDuplicate={onDuplicate}
                          onSnooze={onSnooze}
                          onMute={onMute}
                          onDelete={onDelete}
                        />
                      </div>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!reminders.length ? (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-50 text-violet-600 dark:bg-violet-500/20 dark:text-violet-100">
            <Bell className="h-8 w-8" />
          </div>
          <h3 className="mt-4 text-lg font-black text-[#11135a] dark:text-violet-50">No reminders found</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-[#62639a] dark:text-violet-200/70">
            Try changing the search, clearing filters, or adding a new reminder.
          </p>
          <Button type="button" onClick={onClearFilters} className="mt-5 rounded-2xl bg-violet-600 text-white hover:bg-violet-700">
            Clear Filters
          </Button>
        </div>
      ) : null}
    </div>
  );
}
