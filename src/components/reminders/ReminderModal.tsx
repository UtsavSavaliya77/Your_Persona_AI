import type { Dispatch, FormEventHandler, SetStateAction } from "react";
import { Bell, CalendarDays, Clock3, Mail, MessageCircle, Smartphone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { ReminderChannel, ReminderPriority, ReminderType } from "@/types/reminder.types";
import { channelOptions } from "./reminder-page.constants";
import type { ReminderFormState } from "./reminder-page.types";
import { FormField } from "./ReminderShared";

interface ReminderModalProps {
  modalMode: "create" | "edit" | null;
  form: ReminderFormState;
  setForm: Dispatch<SetStateAction<ReminderFormState>>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onClose: () => void;
}

const reminderTypes: { label: string; value: ReminderType }[] = [
  { label: "Personal", value: "personal" },
  { label: "Work", value: "work" },
  { label: "Health", value: "health" },
  { label: "Family", value: "family" },
  { label: "Travel", value: "travel" },
  { label: "Learning", value: "learning" },
  { label: "Finance", value: "finance" },
];

const priorityOptions: { label: string; value: ReminderPriority; helper: string }[] = [
  { label: "High", value: "high", helper: "needs attention" },
  { label: "Medium", value: "medium", helper: "normal reminder" },
  { label: "Normal", value: "normal", helper: "soft nudge" },
  { label: "Low", value: "low", helper: "quiet reminder" },
];

const repeatOptions = ["Once", "Daily", "Weekly Mon", "Weekly Mon, Wed, Fri", "Monthly", "Yearly"];

function channelIcon(channel: ReminderChannel) {
  if (channel === "email" || channel === "email-mock") return <Mail className="h-4 w-4" />;
  if (channel === "whatsapp" || channel === "whatsapp-mock") return <MessageCircle className="h-4 w-4" />;
  if (channel === "sms" || channel === "sms-mock") return <Smartphone className="h-4 w-4" />;

  return <Bell className="h-4 w-4" />;
}

export function ReminderModal({ modalMode, form, setForm, onSubmit, onClose }: ReminderModalProps) {
  if (!modalMode) return null;

  function updateField<Key extends keyof ReminderFormState>(field: Key, value: ReminderFormState[Key]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function toggleChannel(channel: ReminderChannel) {
    setForm((current) => {
      const hasChannel = current.channels.includes(channel);
      const channels = hasChannel
        ? current.channels.filter((item) => item !== channel)
        : [...current.channels, channel];

      return { ...current, channels: channels.length ? channels : ["push"] };
    });
  }

  const fieldClass =
    "mt-2 h-12 rounded-2xl border-violet-100 bg-white text-[#11135a] shadow-sm placeholder:text-[#8b8cb5] focus-visible:ring-violet-300 dark:border-violet-500/25 dark:bg-black/30 dark:text-violet-50 dark:placeholder:text-violet-200/50";
  const selectClass =
    "mt-2 h-12 w-full rounded-2xl border border-violet-100 bg-white px-4 text-sm font-bold text-[#11135a] shadow-sm outline-none transition focus:border-violet-400 focus:ring-3 focus:ring-violet-300/40 dark:border-violet-500/25 dark:bg-black/30 dark:text-violet-50";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="max-h-[100vh] w-full overflow-hidden lg:rounded-t-[32px] border border-violet-100 bg-white shadow-[0_28px_110px_rgba(17,19,90,0.28)] sm:max-w-5xl sm:rounded-[32px] dark:border-violet-500/25 dark:bg-[#0b0b0f] dark:text-violet-50 dark:shadow-[0_28px_110px_rgba(0,0,0,0.55)]">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-violet-100 bg-white/95 px-5 py-4 backdrop-blur-xl sm:px-7 dark:border-violet-500/20 dark:bg-[#0b0b0f]/95">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">
              {modalMode === "edit" ? "Update schedule" : "Create reminder"}
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#11135a] dark:text-violet-50 sm:text-3xl">
              {modalMode === "edit" ? "Edit Reminder" : "New Reminder"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-violet-100 bg-white p-2 text-violet-700 shadow-sm transition hover:bg-violet-50 dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100 dark:hover:bg-white/15"
            aria-label="Close reminder form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="grid max-h-[calc(100vh-88px)] gap-0 overflow-y-auto">
          <div className="space-y-5 p-5 sm:p-7">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <FormField label="Reminder title">
                  <Input
                    autoFocus
                    required
                    value={form.title}
                    onChange={(event) => updateField("title", event.target.value)}
                    className={fieldClass}
                    placeholder="Medicine, team meeting, payment..."
                  />
                </FormField>
              </div>

              <div className="md:col-span-2">
                <FormField label="Notes">
                  <Textarea
                    value={form.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    className="min-h-24 rounded-2xl border-violet-100 bg-white text-[#11135a] shadow-sm placeholder:text-[#8b8cb5] focus-visible:ring-violet-300 dark:border-violet-500/25 dark:bg-black/30 dark:text-violet-50 dark:placeholder:text-violet-200/50"
                    placeholder="What exactly should Persona remind you about?"
                  />
                </FormField>
              </div>

              <FormField label="Type">
                <select
                  value={form.type}
                  onChange={(event) => updateField("type", event.target.value as ReminderType)}
                  className={selectClass}
                >
                  {reminderTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Priority">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {priorityOptions.map((priority) => (
                    <button
                      key={priority.value}
                      type="button"
                      onClick={() => updateField("priority", priority.value)}
                      className={cn(
                        "mt-2 rounded-2xl border px-3 py-3 text-left transition hover:-translate-y-0.5",
                        form.priority === priority.value
                          ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-200 dark:border-violet-300 dark:bg-violet-500 dark:shadow-black/30"
                          : "border-violet-100 bg-white text-[#4f5086] hover:border-violet-300 hover:bg-violet-50 dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100 dark:hover:bg-white/15",
                      )}
                    >
                      <span className="block text-sm font-black">{priority.label}</span>
                      <span className="mt-1 block text-[11px] font-semibold opacity-75">{priority.helper}</span>
                    </button>
                  ))}
                </div>
              </FormField>

              <FormField label="Date">
                <div className="relative">
                  <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-500" />
                  <Input
                    type="date"
                    value={form.date}
                    onChange={(event) => updateField("date", event.target.value)}
                    className={cn(fieldClass, "pl-11")}
                  />
                </div>
              </FormField>

              <FormField label="Time">
                <div className="space-y-2">
                  <div className="relative">
                    <Clock3 className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-500" />
                    <Input
                      value={form.time}
                      onChange={(event) => updateField("time", event.target.value)}
                      className={cn(fieldClass, "pl-11")}
                      placeholder="9:00 AM"
                    />
                  </div>
                </div>
              </FormField>

              <FormField label="Repeat">
                <select
                  value={form.repeat}
                  onChange={(event) => updateField("repeat", event.target.value)}
                  className={selectClass}
                >
                  {repeatOptions.map((repeat) => (
                    <option key={repeat}>{repeat}</option>
                  ))}
                </select>
              </FormField>

              <div className="md:col-span-2">
                <FormField label="Delivery channels">
                  <div className="mt-2 grid gap-2 p-2 sm:grid-cols-2 lg:grid-cols-4">
                    {channelOptions.map((channel) => {
                      const selected = form.channels.includes(channel.value);

                      return (
                        <button
                          key={channel.value}
                          type="button"
                          onClick={() => toggleChannel(channel.value)}
                          className={cn(
                            "flex min-h-12 items-center justify-center gap-2 rounded-2xl border px-3 text-sm font-black transition",
                            selected
                              ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-200 dark:border-violet-300 dark:bg-violet-500 dark:shadow-black/30"
                              : "border-violet-100 bg-white text-violet-700 hover:border-violet-300 hover:bg-violet-50 dark:border-violet-500/25 dark:bg-black/20 dark:text-violet-100 dark:hover:bg-white/10",
                          )}
                        >
                          {channelIcon(channel.value)}
                          {channel.label}
                        </button>
                      );
                    })}
                  </div>
                </FormField>
              </div>
            </div>
            <div className="mt-2 flex flex-row gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="h-12 flex-1 rounded-2xl border-violet-200 bg-white text-violet-700 dark:border-violet-500/30 dark:bg-white/10 dark:text-violet-100"
              >
                Cancel
              </Button>
              <Button type="submit" className="h-12 flex-1 rounded-2xl bg-violet-600 px-6 text-white hover:bg-violet-700">
                {modalMode === "edit" ? "Save Changes" : "Create Reminder"}
              </Button>
            </div>

          </div>

          {/* <aside className="border-t border-violet-100 bg-violet-50/40 p-5 sm:p-7 lg:border-l lg:border-t-0 dark:border-violet-500/20 dark:bg-white/[0.03]"> */}
          {/* <div className="rounded-[28px] border border-violet-100 bg-white p-5 shadow-[0_16px_55px_rgba(88,60,180,0.08)] dark:border-violet-500/25 dark:bg-white/10">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">Preview</p>
              <h3 className="mt-3 text-xl font-black text-[#11135a] dark:text-violet-50">
                {form.title || "Reminder title"}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#62639a] dark:text-violet-200/70">
                {form.message || "Reminder notes will appear here so you can check the final notification copy."}
              </p>

              <div className="mt-5 space-y-3 text-sm font-bold text-[#4f5086] dark:text-violet-100">
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-violet-50 px-4 py-3 dark:bg-black/25">
                  <span>Date</span>
                  <span className="text-[#11135a] dark:text-violet-50">{form.date || "No date"}</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-violet-50 px-4 py-3 dark:bg-black/25">
                  <span>Time</span>
                  <span className="text-[#11135a] dark:text-violet-50">{form.time || "No time"}</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-violet-50 px-4 py-3 dark:bg-black/25">
                  <span>Repeat</span>
                  <span className="text-[#11135a] dark:text-violet-50">{form.repeat}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {form.channels.map((channel) => (
                  <span key={channel} className="inline-flex items-center gap-2 rounded-xl bg-violet-100 px-3 py-2 text-xs font-black text-violet-700 dark:bg-violet-500/20 dark:text-violet-100">
                    {channelIcon(channel)}
                    {channel}
                  </span>
                ))}
              </div>
            </div> */}

          {/* <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="h-12 flex-1 rounded-2xl border-violet-200 bg-white text-violet-700 dark:border-violet-500/30 dark:bg-white/10 dark:text-violet-100"
              >
                Cancel
              </Button>
              <Button type="submit" className="h-12 flex-1 rounded-2xl bg-violet-600 px-6 text-white hover:bg-violet-700">
                {modalMode === "edit" ? "Save Changes" : "Create Reminder"}
              </Button>
            </div> */}
          {/* </aside> */}
        </form>
      </div>
    </div>
  );
}
