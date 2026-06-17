"use client";

import { type FormEvent, useMemo, useState, type ReactNode } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  ListFilter,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  MiniBadge,
  PageHeading,
  SoftCard,
  StatCard,
} from "@/components/layout/PersonaUI";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  TASK_CATEGORIES,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from "@/constants/taskCategories";
import { cn } from "@/lib/utils";
import { useTaskStore } from "@/store/useTaskStore";
import type {
  CreateTaskInput,
  ReminderIntent,
  Task,
  TaskCategory,
  TaskPriority,
  TaskRepeatRule,
  TaskStatus,
  UpdateTaskInput,
} from "@/types/task.types";

type NormalizedStatus = "todo" | "in-progress" | "done";
type NormalizedPriority = "critical" | "important" | "normal" | "low";
type DueFilter = "all" | "today" | "tomorrow" | "week" | "overdue" | "no-date";
type SortKey = "due-asc" | "priority-desc" | "title-asc" | "status-asc";
type BadgeTone = "violet" | "green" | "red" | "orange" | "blue";
type TaskFormMode = "create" | "edit";

type TaskFormState = {
  title: string;
  description: string;
  category: string;
  priority: string;
  status: NormalizedStatus;
  dueDate: string;
  dueTime: string;
  reminderType: string;
  repeatRule: string;
  estimatedMinutes: string;
  tags: string;
  contextNotes: string;
};

const dateFilters: { label: string; value: DueFilter }[] = [
  { label: "All dates", value: "all" },
  { label: "Today", value: "today" },
  { label: "Tomorrow", value: "tomorrow" },
  { label: "This Week", value: "week" },
  { label: "Overdue", value: "overdue" },
  { label: "No Date", value: "no-date" },
];

const sortOptions: { label: string; value: SortKey }[] = [
  { label: "Due soon", value: "due-asc" },
  { label: "Priority", value: "priority-desc" },
  { label: "Title A-Z", value: "title-asc" },
  { label: "Status", value: "status-asc" },
];

const priorityRank: Record<NormalizedPriority, number> = {
  critical: 0,
  important: 1,
  normal: 2,
  low: 3,
};

const statusRank: Record<NormalizedStatus, number> = {
  todo: 0,
  "in-progress": 1,
  done: 2,
};

function normalizeCategory(category: Task["category"]): string {
  return String(category).toLowerCase();
}

function normalizeStatus(status: Task["status"]): NormalizedStatus {
  const value = String(status).toLowerCase();

  if (value === "done" || value === "completed") return "done";
  if (value.includes("progress")) return "in-progress";

  return "todo";
}

function normalizePriority(priority: Task["priority"]): NormalizedPriority {
  const value = String(priority).toLowerCase();

  if (value === "critical" || value === "high") return "critical";
  if (value === "important") return "important";
  if (value === "low") return "low";

  return "normal";
}

function getLocalDateKey(date = new Date()) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}

function parseDateKey(dateKey?: string) {
  if (!dateKey) return null;

  const [year, month, day] = dateKey.split("-").map(Number);

  if (!year || !month || !day) return null;

  return new Date(year, month - 1, day);
}

function startOfToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

function addDays(date: Date, days: number) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function getDueBucket(task: Task): DueFilter | "later" {
  const dueDate = parseDateKey(task.dueDate);

  if (!dueDate) return "no-date";

  const today = startOfToday();
  const tomorrow = addDays(today, 1);
  const nextWeek = addDays(today, 7);

  if (dueDate < today && normalizeStatus(task.status) !== "done") return "overdue";
  if (dueDate.getTime() === today.getTime()) return "today";
  if (dueDate.getTime() === tomorrow.getTime()) return "tomorrow";
  if (dueDate > tomorrow && dueDate <= nextWeek) return "week";

  return "later";
}

function matchesDueFilter(task: Task, dueFilter: DueFilter) {
  if (dueFilter === "all") return true;

  return getDueBucket(task) === dueFilter;
}

function getTaskSearchText(task: Task) {
  return [
    task.title,
    task.description,
    task.category,
    task.priority,
    task.status,
    task.dueDate,
    task.dueTime,
    task.contextNotes,
    ...(task.tags ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function compareTasks(sortKey: SortKey) {
  return (left: Task, right: Task) => {
    if (sortKey === "priority-desc") {
      return (
        priorityRank[normalizePriority(left.priority)] -
        priorityRank[normalizePriority(right.priority)]
      );
    }

    if (sortKey === "title-asc") {
      return left.title.localeCompare(right.title);
    }

    if (sortKey === "status-asc") {
      return statusRank[normalizeStatus(left.status)] - statusRank[normalizeStatus(right.status)];
    }

    const leftDate = parseDateKey(left.dueDate)?.getTime() ?? Number.MAX_SAFE_INTEGER;
    const rightDate = parseDateKey(right.dueDate)?.getTime() ?? Number.MAX_SAFE_INTEGER;

    if (leftDate !== rightDate) return leftDate - rightDate;

    return (left.dueTime ?? left.due ?? "").localeCompare(right.dueTime ?? right.due ?? "");
  };
}

function formatCategoryLabel(category: Task["category"]) {
  const normalized = normalizeCategory(category);
  const categoryConfig = TASK_CATEGORIES.find((item) => item.value === normalized);

  return categoryConfig?.label ?? String(category);
}

function formatPriorityLabel(priority: Task["priority"]) {
  const normalized = normalizePriority(priority);
  const priorityConfig = TASK_PRIORITIES.find((item) => item.value === normalized);

  return priorityConfig?.label ?? String(priority);
}

function formatStatusLabel(status: Task["status"]) {
  const normalized = normalizeStatus(status);
  const statusConfig = TASK_STATUSES.find((item) => item.value === normalized);

  return statusConfig?.label ?? String(status);
}

function formatDue(task: Task) {
  const dueDate = parseDateKey(task.dueDate);
  const dateLabel = dueDate
    ? dueDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "No date";

  return task.dueTime ? `${dateLabel}, ${task.dueTime}` : dateLabel;
}

function priorityTone(priority: Task["priority"]): BadgeTone {
  const normalized = normalizePriority(priority);

  if (normalized === "critical") return "red";
  if (normalized === "important") return "orange";
  if (normalized === "low") return "blue";

  return "violet";
}

function statusTone(status: Task["status"]): BadgeTone {
  const normalized = normalizeStatus(status);

  if (normalized === "done") return "green";
  if (normalized === "in-progress") return "blue";

  return "violet";
}

function sectionTitle(bucket: DueFilter | "later") {
  const labels: Record<DueFilter | "later", string> = {
    all: "All dates",
    today: "Today",
    tomorrow: "Tomorrow",
    week: "This Week",
    overdue: "Overdue",
    "no-date": "No Date",
    later: "Later",
  };

  return labels[bucket];
}

function createEmptyTaskForm(): TaskFormState {
  return {
    title: "",
    description: "",
    category: "work",
    priority: "normal",
    status: "todo",
    dueDate: getLocalDateKey(),
    dueTime: "",
    reminderType: "context",
    repeatRule: "none",
    estimatedMinutes: "30",
    tags: "",
    contextNotes: "",
  };
}

function taskToFormState(task: Task): TaskFormState {
  return {
    title: task.title ?? "",
    description: task.description ?? "",
    category: normalizeCategory(task.category),
    priority: normalizePriority(task.priority),
    status: normalizeStatus(task.status),
    dueDate: task.dueDate ?? "",
    dueTime: task.dueTime ?? task.due ?? "",
    reminderType: task.reminderType ?? "context",
    repeatRule: task.repeatRule ?? "none",
    estimatedMinutes: String(task.estimatedMinutes ?? 30),
    tags: (task.tags ?? []).join(", "),
    contextNotes: task.contextNotes ?? "",
  };
}

function parseTags(value: string) {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function parseEstimatedMinutes(value: string) {
  const minutes = Number.parseInt(value, 10);
  return Number.isFinite(minutes) && minutes > 0 ? minutes : undefined;
}

function compactText(value: string) {
  const cleanValue = value.trim();
  return cleanValue ? cleanValue : undefined;
}

function taskFormToPayload(form: TaskFormState): CreateTaskInput {
  return {
    title: form.title.trim(),
    description: compactText(form.description),
    category: form.category as TaskCategory,
    priority: form.priority as TaskPriority,
    status: form.status as TaskStatus,
    dueDate: compactText(form.dueDate),
    dueTime: compactText(form.dueTime),
    reminderType: (compactText(form.reminderType) ?? "none") as ReminderIntent,
    repeatRule: (compactText(form.repeatRule) ?? "none") as TaskRepeatRule,
    contextNotes: compactText(form.contextNotes),
    estimatedMinutes: parseEstimatedMinutes(form.estimatedMinutes),
    tags: parseTags(form.tags),
  };
}

function FilterChip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-2xl border px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5",
        active
          ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-200 dark:border-violet-300 dark:bg-violet-500 dark:shadow-black/20"
          : "border-violet-100 bg-white text-[#4f5086] hover:border-violet-300 dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100",
      )}
    >
      {children}
    </button>
  );
}

function FormField({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-[#3e3f7a] dark:text-violet-100">{label}</Label>
      {children}
    </div>
  );
}

function TaskFormDialog({
  error,
  form,
  mode,
  onChange,
  onOpenChange,
  onSubmit,
  open,
}: {
  error: string;
  form: TaskFormState;
  mode: TaskFormMode;
  onChange: (form: TaskFormState) => void;
  onOpenChange: (open: boolean) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  open: boolean;
}) {
  function updateField(field: keyof TaskFormState, value: string) {
    onChange({ ...form, [field]: value });
  }

  const inputClass =
    "h-11 rounded-2xl border-violet-100 bg-white text-[#11135a] dark:border-violet-500/25 dark:bg-black/30 dark:text-violet-50";
  const selectClass =
    "h-11 w-full rounded-2xl border border-violet-100 bg-white px-3 text-sm font-medium text-[#11135a] outline-none transition focus:border-violet-400 dark:border-violet-500/25 dark:bg-black/30 dark:text-violet-50";
  const textareaClass =
    "min-h-24 rounded-2xl border-violet-100 bg-white text-[#11135a] dark:border-violet-500/25 dark:bg-black/30 dark:text-violet-50";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-[28px] border-violet-100 bg-white p-6 text-[#11135a] sm:max-w-3xl dark:border-violet-500/25 dark:bg-[#090515] dark:text-violet-50">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-bold">
            {mode === "create" ? "Add Task" : "Edit Task"}
          </DialogTitle>
          <DialogDescription className="text-[#62639a] dark:text-violet-200/70">
            {mode === "create"
              ? "Fill the details below, then save to add the task."
              : "Update the task details and save your changes."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-5">
          {error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-100">
              {error}
            </div>
          ) : null}

          <div className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <FormField label="Title">
                <Input
                  required
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  className={inputClass}
                  placeholder="Task title"
                />
              </FormField>
            </div>

            <FormField label="Category">
              <select
                value={form.category}
                onChange={(event) => updateField("category", event.target.value)}
                className={selectClass}
              >
                {TASK_CATEGORIES.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Priority">
              <select
                value={form.priority}
                onChange={(event) => updateField("priority", event.target.value)}
                className={selectClass}
              >
                {TASK_PRIORITIES.map((priority) => (
                  <option key={priority.value} value={priority.value}>
                    {priority.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Status">
              <select
                value={form.status}
                onChange={(event) => updateField("status", event.target.value)}
                className={selectClass}
              >
                {TASK_STATUSES.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Due Date">
              <Input
                type="date"
                value={form.dueDate}
                onChange={(event) => updateField("dueDate", event.target.value)}
                className={inputClass}
              />
            </FormField>

            <FormField label="Due Time">
              <Input
                value={form.dueTime}
                onChange={(event) => updateField("dueTime", event.target.value)}
                className={inputClass}
                placeholder="e.g. 5:00 PM"
              />
            </FormField>

            <FormField label="Estimated Minutes">
              <Input
                type="number"
                min={1}
                value={form.estimatedMinutes}
                onChange={(event) => updateField("estimatedMinutes", event.target.value)}
                className={inputClass}
                placeholder="30"
              />
            </FormField>

            <FormField label="Reminder Type">
              <Input
                value={form.reminderType}
                onChange={(event) => updateField("reminderType", event.target.value)}
                className={inputClass}
                placeholder="context"
              />
            </FormField>

            <FormField label="Repeat Rule">
              <Input
                value={form.repeatRule}
                onChange={(event) => updateField("repeatRule", event.target.value)}
                className={inputClass}
                placeholder="none, daily, weekly..."
              />
            </FormField>

            <div className="md:col-span-2">
              <FormField label="Tags">
                <Input
                  value={form.tags}
                  onChange={(event) => updateField("tags", event.target.value)}
                  className={inputClass}
                  placeholder="work, calls, follow-up"
                />
              </FormField>
            </div>

            <div className="md:col-span-2">
              <FormField label="Description">
                <Textarea
                  value={form.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  className={textareaClass}
                  placeholder="Task details..."
                />
              </FormField>
            </div>

            <div className="md:col-span-2">
              <FormField label="Context Notes">
                <Textarea
                  value={form.contextNotes}
                  onChange={(event) => updateField("contextNotes", event.target.value)}
                  className={textareaClass}
                  placeholder="Extra reminders, context, or instructions..."
                />
              </FormField>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-violet-100 pt-5 sm:flex-row sm:justify-end dark:border-violet-500/20">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="h-11 rounded-2xl border-violet-200 dark:border-violet-500/30 dark:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-11 rounded-2xl bg-violet-600 hover:bg-violet-700"
            >
              {mode === "create" ? "Save Task" : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function TaskCard({
  task,
  selected,
  onEdit,
  onSelect,
  onToggleComplete,
}: {
  task: Task;
  selected: boolean;
  onEdit: (task: Task) => void;
  onSelect: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
}) {
  const isDone = normalizeStatus(task.status) === "done";

  return (
    <article
      onClick={() => onSelect(task)}
      className={cn(
        "cursor-pointer rounded-[24px] border border-violet-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 dark:border-violet-500/20 dark:bg-black/20 dark:hover:bg-white/10",
        selected && "border-violet-400 bg-violet-50/70 ring-2 ring-violet-100 dark:border-violet-300/60 dark:bg-violet-500/10 dark:ring-violet-400/15",
      )}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          aria-label={`Mark ${task.title} complete`}
          checked={isDone}
          onChange={(event) => {
            event.stopPropagation();
            onToggleComplete(task);
          }}
          onClick={(event) => event.stopPropagation()}
          className="mt-1 h-4 w-4 rounded border-violet-200 accent-violet-600"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={cn(
                  "line-clamp-2 text-base font-black text-[#11135a] dark:text-violet-50",
                  isDone && "line-through opacity-60",
                )}
              >
                {task.title}
              </h3>
              {task.description ? (
                <p className="mt-1 line-clamp-2 text-sm leading-5 text-[#62639a] dark:text-violet-200/70">
                  {task.description}
                </p>
              ) : null}
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={(event) => {
                event.stopPropagation();
                onEdit(task);
              }}
              className="shrink-0 rounded-2xl border-violet-200 dark:border-violet-500/30 dark:bg-white/10"
            >
              <Pencil className="mr-1 h-3.5 w-3.5" />
              Edit
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <MiniBadge tone="green">{formatCategoryLabel(task.category)}</MiniBadge>
            <MiniBadge tone={priorityTone(task.priority)}>{formatPriorityLabel(task.priority)}</MiniBadge>
            <MiniBadge tone={statusTone(task.status)}>{formatStatusLabel(task.status)}</MiniBadge>
          </div>

          <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <div className="rounded-2xl bg-violet-50 px-3 py-2 dark:bg-white/5">
              <p className="text-[11px] font-black uppercase tracking-wide text-[#7778a8] dark:text-violet-200/60">Due</p>
              <p className="mt-1 font-bold text-[#11135a] dark:text-violet-50">{formatDue(task)}</p>
            </div>
            <div className="rounded-2xl bg-violet-50 px-3 py-2 dark:bg-white/5">
              <p className="text-[11px] font-black uppercase tracking-wide text-[#7778a8] dark:text-violet-200/60">Estimate</p>
              <p className="mt-1 font-bold text-[#11135a] dark:text-violet-50">
                {task.estimatedMinutes ? `${task.estimatedMinutes} min` : "Not set"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function TaskTable({
  title,
  tasks,
  selectedTaskId,
  onEdit,
  onSelect,
  onToggleComplete,
}: {
  title: string;
  tasks: Task[];
  selectedTaskId: string | null;
  onEdit: (task: Task) => void;
  onSelect: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
}) {
  return (
    <SoftCard className="w-full min-w-0 max-w-full">
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3">
        <h2 className="font-serif text-2xl font-bold text-[#11135a] dark:text-violet-50">
          {title}
        </h2>
        <MiniBadge>{tasks.length} task{tasks.length === 1 ? "" : "s"}</MiniBadge>
      </div>

      <div className="grid gap-3 lg:hidden">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            selected={selectedTaskId === task.id}
            onEdit={onEdit}
            onSelect={onSelect}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </div>

      <div className="hidden w-full max-w-full overflow-x-auto lg:block">
        <table className="min-w-[860px] w-full text-left text-sm">
          <thead className="text-[#62639a] dark:text-violet-200/70">
            <tr>
              <th className="w-12 py-3">Done</th>
              <th className="py-3">Task</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Due</th>
              <th>Status</th>
              <th className="w-24 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => {
              const isDone = normalizeStatus(task.status) === "done";
              const isSelected = selectedTaskId === task.id;

              return (
                <tr
                  key={task.id}
                  onClick={() => onSelect(task)}
                  className={cn(
                    "cursor-pointer border-t border-violet-100 transition dark:border-violet-500/15",
                    isSelected
                      ? "bg-violet-50/80 dark:bg-violet-500/15"
                      : "hover:bg-violet-50/60 dark:hover:bg-white/5",
                  )}
                >
                  <td className="py-4">
                    <input
                      type="checkbox"
                      aria-label={`Mark ${task.title} complete`}
                      checked={isDone}
                      onChange={(event) => {
                        event.stopPropagation();
                        onToggleComplete(task);
                      }}
                      onClick={(event) => event.stopPropagation()}
                      className="h-4 w-4 rounded border-violet-200 accent-violet-600"
                    />
                  </td>
                  <td className="py-4">
                    <p
                      className={cn(
                        "font-semibold text-[#11135a] dark:text-violet-50",
                        isDone && "line-through opacity-60",
                      )}
                    >
                      {task.title}
                    </p>
                    {task.description ? (
                      <p className="mt-1 line-clamp-1 max-w-md text-xs text-[#62639a] dark:text-violet-200/70">
                        {task.description}
                      </p>
                    ) : null}
                  </td>
                  <td><MiniBadge tone="green">{formatCategoryLabel(task.category)}</MiniBadge></td>
                  <td><MiniBadge tone={priorityTone(task.priority)}>{formatPriorityLabel(task.priority)}</MiniBadge></td>
                  <td className="text-[#4f5086] dark:text-violet-100">{formatDue(task)}</td>
                  <td><MiniBadge tone={statusTone(task.status)}>{formatStatusLabel(task.status)}</MiniBadge></td>
                  <td className="text-right">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={(event) => {
                        event.stopPropagation();
                        onEdit(task);
                      }}
                      className="rounded-2xl border-violet-200 dark:border-violet-500/30 dark:bg-white/10"
                    >
                      <Pencil className="mr-1 h-3.5 w-3.5" />
                      Edit
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </SoftCard>
  );
}

export default function TasksFunctionalPageView() {
  const {
    tasks,
    filters,
    addTask,
    resetFilters,
    setFilters,
    setStatus,
    updateTask,
  } = useTaskStore();

  const [dueFilter, setDueFilter] = useState<DueFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("due-asc");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [taskFormMode, setTaskFormMode] = useState<TaskFormMode>("create");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [taskForm, setTaskForm] = useState<TaskFormState>(() => createEmptyTaskForm());
  const [taskFormError, setTaskFormError] = useState("");

  const filteredTasks = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    return tasks
      .filter((task) => {
        const matchesSearch = !search || getTaskSearchText(task).includes(search);
        const matchesCategory =
          filters.category === "all" ||
          normalizeCategory(task.category) === String(filters.category).toLowerCase();
        const matchesStatus =
          filters.status === "all" ||
          normalizeStatus(task.status) === String(filters.status).toLowerCase();
        const matchesPriority =
          filters.priority === "all" ||
          normalizePriority(task.priority) === String(filters.priority).toLowerCase();

        return (
          matchesSearch &&
          matchesCategory &&
          matchesStatus &&
          matchesPriority &&
          matchesDueFilter(task, dueFilter)
        );
      })
      .sort(compareTasks(sortKey));
  }, [dueFilter, filters.category, filters.priority, filters.search, filters.status, sortKey, tasks]);

  const groupedTasks = useMemo(() => {
    const order: (DueFilter | "later")[] = ["overdue", "today", "tomorrow", "week", "later", "no-date"];
    const groups = new Map<DueFilter | "later", Task[]>();

    filteredTasks.forEach((task) => {
      const bucket = dueFilter === "all" ? getDueBucket(task) : dueFilter;
      groups.set(bucket, [...(groups.get(bucket) ?? []), task]);
    });

    return order
      .filter((bucket) => groups.has(bucket))
      .map((bucket) => ({ title: sectionTitle(bucket), tasks: groups.get(bucket) ?? [] }));
  }, [dueFilter, filteredTasks]);

  const selectedTask = useMemo(() => {
    return (
      filteredTasks.find((task) => task.id === selectedTaskId) ??
      filteredTasks[0] ??
      null
    );
  }, [filteredTasks, selectedTaskId]);

  const completedCount = tasks.filter((task) => normalizeStatus(task.status) === "done").length;
  const todayCount = tasks.filter((task) => getDueBucket(task) === "today").length;

  function openAddTaskForm() {
    setTaskFormMode("create");
    setEditingTaskId(null);
    setTaskForm(createEmptyTaskForm());
    setTaskFormError("");
    setIsTaskFormOpen(true);
  }

  function openEditTaskForm(task: Task) {
    setTaskFormMode("edit");
    setEditingTaskId(task.id);
    setSelectedTaskId(task.id);
    setTaskForm(taskToFormState(task));
    setTaskFormError("");
    setIsTaskFormOpen(true);
  }

  function handleTaskFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!taskForm.title.trim()) {
      setTaskFormError("Please enter a task title.");
      return;
    }

    const payload = taskFormToPayload(taskForm);

    if (taskFormMode === "edit") {
      if (!editingTaskId) {
        setTaskFormError("Select a task before editing.");
        return;
      }

      updateTask(editingTaskId, payload as UpdateTaskInput);
      setSelectedTaskId(editingTaskId);
    } else {
      const newTaskId = addTask(payload);
      setSelectedTaskId(newTaskId);
    }

    setTaskFormError("");
    setIsTaskFormOpen(false);
  }

  function handleResetFilters() {
    resetFilters();
    setDueFilter("all");
    setSortKey("due-asc");
  }

  function handleToggleComplete(task: Task) {
    const nextStatus: TaskStatus = normalizeStatus(task.status) === "done" ? "todo" : "done";
    setStatus(task.id, nextStatus);
  }

  return (
    <PageContainer>
      <TaskFormDialog
        error={taskFormError}
        form={taskForm}
        mode={taskFormMode}
        onChange={setTaskForm}
        onOpenChange={setIsTaskFormOpen}
        onSubmit={handleTaskFormSubmit}
        open={isTaskFormOpen}
      />

      <div className="min-w-0 space-y-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <PageHeading
            title="Tasks"
            description="Search, filter, sort, create, edit, and complete local tasks from one working page."
          />

          <div className="grid gap-3 sm:flex sm:flex-wrap">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowFilters((value) => !value)}
              className="h-11 rounded-2xl border-violet-200 dark:border-violet-500/30 dark:bg-white/10"
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </Button>
            <Button
              type="button"
              onClick={openAddTaskForm}
              className="h-11 rounded-2xl bg-violet-600 hover:bg-violet-700"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </div>
        </div>

        <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<ListFilter />} value={tasks.length} label="All Tasks" />
          <StatCard icon={<Search />} value={filteredTasks.length} label="Visible" />
          <StatCard icon={<CalendarDays />} value={todayCount} label="Due Today" />
          <StatCard icon={<CheckCircle2 />} value={completedCount} label="Completed" />
        </div>

        <SoftCard>
          <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_220px_auto] lg:items-center">
            <div className="relative min-w-0">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7778a8] dark:text-violet-200/70" />
              <Input
                value={filters.search}
                onChange={(event) => setFilters({ search: event.target.value })}
                className="h-12 rounded-2xl border-violet-100 pl-11 dark:border-violet-500/25 dark:bg-black/20"
                placeholder="Search title, notes, category, priority, tags..."
              />
            </div>

            <select
              value={sortKey}
              onChange={(event) => setSortKey(event.target.value as SortKey)}
              className="h-12 rounded-2xl border border-violet-100 bg-white px-4 text-sm font-medium text-[#4f5086] outline-none transition focus:border-violet-400 dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  Sort: {option.label}
                </option>
              ))}
            </select>

            <Button
              type="button"
              variant="outline"
              onClick={handleResetFilters}
              className="h-12 rounded-2xl border-violet-200 dark:border-violet-500/30 dark:bg-white/10"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>

          {showFilters ? (
            <div className="mt-5 space-y-5">
              <div>
                <p className="mb-3 text-sm font-semibold text-[#3e3f7a] dark:text-violet-100">Category</p>
                <div className="flex flex-wrap gap-3">
                  <FilterChip
                    active={filters.category === "all"}
                    onClick={() => setFilters({ category: "all" })}
                  >
                    All
                  </FilterChip>
                  {TASK_CATEGORIES.map((category) => (
                    <FilterChip
                      key={category.value}
                      active={filters.category === category.value}
                      onClick={() => setFilters({ category: category.value as TaskCategory })}
                    >
                      {category.label}
                    </FilterChip>
                  ))}
                </div>
              </div>

              <div className="grid min-w-0 gap-5 xl:grid-cols-3">
                <div>
                  <p className="mb-3 text-sm font-semibold text-[#3e3f7a] dark:text-violet-100">Status</p>
                  <div className="flex flex-wrap gap-3">
                    <FilterChip
                      active={filters.status === "all"}
                      onClick={() => setFilters({ status: "all" })}
                    >
                      All
                    </FilterChip>
                    {TASK_STATUSES.map((status) => (
                      <FilterChip
                        key={status.value}
                        active={filters.status === status.value}
                        onClick={() => setFilters({ status: status.value as TaskStatus })}
                      >
                        {status.label}
                      </FilterChip>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm font-semibold text-[#3e3f7a] dark:text-violet-100">Priority</p>
                  <div className="flex flex-wrap gap-3">
                    <FilterChip
                      active={filters.priority === "all"}
                      onClick={() => setFilters({ priority: "all" })}
                    >
                      All
                    </FilterChip>
                    {TASK_PRIORITIES.map((priority) => (
                      <FilterChip
                        key={priority.value}
                        active={filters.priority === priority.value}
                        onClick={() => setFilters({ priority: priority.value as TaskPriority })}
                      >
                        {priority.label}
                      </FilterChip>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm font-semibold text-[#3e3f7a] dark:text-violet-100">Due Date</p>
                  <div className="flex flex-wrap gap-3">
                    {dateFilters.map((filter) => (
                      <FilterChip
                        key={filter.value}
                        active={dueFilter === filter.value}
                        onClick={() => setDueFilter(filter.value)}
                      >
                        {filter.label}
                      </FilterChip>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </SoftCard>

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-5">
            {groupedTasks.length ? (
              groupedTasks.map((group) => (
                <TaskTable
                  key={group.title}
                  title={group.title}
                  tasks={group.tasks}
                  selectedTaskId={selectedTask?.id ?? null}
                  onEdit={openEditTaskForm}
                  onSelect={(task) => setSelectedTaskId(task.id)}
                  onToggleComplete={handleToggleComplete}
                />
              ))
            ) : (
              <SoftCard className="text-center">
                <Clock className="mx-auto h-10 w-10 text-violet-500" />
                <h2 className="mt-4 font-serif text-2xl font-bold text-[#11135a] dark:text-violet-50">
                  No matching tasks
                </h2>
                <p className="mt-2 text-sm text-[#62639a] dark:text-violet-200/70">
                  Change the search text or reset filters to see more tasks.
                </p>
                <Button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 rounded-2xl bg-violet-600 hover:bg-violet-700"
                >
                  Reset Filters
                </Button>
              </SoftCard>
            )}
          </div>

          <SoftCard className="h-fit min-w-0 max-w-full xl:sticky xl:top-24">
            {selectedTask ? (
              <>
                <div className="flex items-center justify-between gap-3">
                  <MiniBadge tone={statusTone(selectedTask.status)}>
                    {formatStatusLabel(selectedTask.status)}
                  </MiniBadge>
                  <MiniBadge tone={priorityTone(selectedTask.priority)}>
                    {formatPriorityLabel(selectedTask.priority)}
                  </MiniBadge>
                </div>

                <h2 className="mt-6 font-serif text-2xl font-bold text-[#11135a] dark:text-violet-50">
                  {selectedTask.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  <MiniBadge tone="green">{formatCategoryLabel(selectedTask.category)}</MiniBadge>
                  {(selectedTask.tags ?? []).slice(0, 3).map((tag) => (
                    <MiniBadge key={tag} tone="blue">#{tag}</MiniBadge>
                  ))}
                </div>

                <div className="mt-8 space-y-4 text-sm text-[#4f5086] dark:text-violet-100">
                  <p><b>Due:</b> {formatDue(selectedTask)}</p>
                  <p><b>Reminder:</b> {selectedTask.reminderType ?? "none"}</p>
                  {selectedTask.estimatedMinutes ? (
                    <p><b>Estimate:</b> {selectedTask.estimatedMinutes} minutes</p>
                  ) : null}
                  {selectedTask.description ? (
                    <p className="leading-6 text-[#62639a] dark:text-violet-200/70">
                      {selectedTask.description}
                    </p>
                  ) : null}
                  {selectedTask.contextNotes ? (
                    <p className="rounded-2xl bg-violet-50 p-4 leading-6 text-[#62639a] dark:bg-black/20 dark:text-violet-200/70">
                      {selectedTask.contextNotes}
                    </p>
                  ) : null}
                </div>

                <div className="mt-6 grid gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => openEditTaskForm(selectedTask)}
                    className="rounded-2xl border-violet-200 dark:border-violet-500/30 dark:bg-white/10"
                  >
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit Task
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStatus(selectedTask.id, "in-progress")}
                    className="rounded-2xl border-blue-200 text-blue-700 dark:border-blue-400/30 dark:bg-white/10 dark:text-blue-100"
                  >
                    Mark In Progress
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setStatus(selectedTask.id, "done")}
                    className="rounded-2xl bg-emerald-500 hover:bg-emerald-600"
                  >
                    Complete Task
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setStatus(selectedTask.id, "todo")}
                    className="rounded-2xl text-violet-600 dark:text-violet-200"
                  >
                    Move Back To Do
                  </Button>
                </div>
              </>
            ) : (
              <div className="py-8 text-center">
                <Clock className="mx-auto h-10 w-10 text-violet-500" />
                <h2 className="mt-4 font-serif text-2xl font-bold text-[#11135a] dark:text-violet-50">
                  Select a task
                </h2>
                <p className="mt-2 text-sm text-[#62639a] dark:text-violet-200/70">
                  Choose a task from the list to see details and status actions.
                </p>
              </div>
            )}
          </SoftCard>
        </div>
      </div>
    </PageContainer>
  );
}
