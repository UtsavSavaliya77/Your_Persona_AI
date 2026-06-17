"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";

import { PageContainer } from "@/components/layout/PageContainer";
import { useReminderStore } from "@/store/useReminderStore";
import type {
  Reminder,
  ReminderChannel,
  ReminderPriority,
  ReminderStatus,
} from "@/types/reminder.types";
import { DEMO_TODAY, defaultForm } from "./reminder-page.constants";
import type { ReminderFormState, ReminderTab, SortMode } from "./reminder-page.types";
import {
  channelLabel,
  isToday,
  isUpcoming,
  normalChannels,
  priorityLabel,
  priorityScore,
  statusLabel,
  timeScore,
  typeLabel,
} from "./reminder-page.utils";
import { ReminderBulkActions } from "./ReminderBulkActions";
import { ReminderControls } from "./ReminderControls";
import { ReminderModal } from "./ReminderModal";
import { ReminderNotice } from "./ReminderNotice";
import { ReminderPageHeader } from "./ReminderPageHeader";
import { ReminderStatsGrid } from "./ReminderStatsGrid";
import { ReminderTip } from "./ReminderTip";
import { ReminderToolbar } from "./ReminderToolbar";
import { RemindersTable } from "./RemindersTable";

export default function RemindersPage() {
  const {
    reminders,
    addReminder,
    updateReminder,
    deleteReminder,
    completeReminder,
    snoozeReminder,
    muteReminderToday,
    resetReminders,
  } = useReminderStore();

  const [activeTab, setActiveTab] = useState<ReminderTab>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<"all" | ReminderPriority>("all");
  const [channelFilter, setChannelFilter] = useState<"all" | ReminderChannel>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | ReminderStatus>("all");
  const [sortMode, setSortMode] = useState<SortMode>("time");
  const [showFilters, setShowFilters] = useState(false);
  const [showQuickMenu, setShowQuickMenu] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [tipVisible, setTipVisible] = useState(true);
  const [defaultChannels, setDefaultChannels] = useState<ReminderChannel[]>([
    "push",
    "whatsapp",
    "email",
  ]);
  const [defaultRepeat, setDefaultRepeat] = useState("No Repeat");
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ReminderFormState>(defaultForm);

  const stats = useMemo(() => {
    return {
      all: reminders.length,
      completed: reminders.filter((reminder) => reminder.status === "completed").length,
      today: reminders.filter(
        (reminder) => isToday(reminder) && reminder.status !== "completed",
      ).length,
      overdue: reminders.filter((reminder) => reminder.status === "overdue").length,
      upcoming: reminders.filter((reminder) => isUpcoming(reminder)).length,
    };
  }, [reminders]);

  const filteredReminders = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return reminders
      .filter((reminder) => {
        const channels = normalChannels(reminder);
        const reminderType = typeLabel(reminder.type).toLowerCase();

        if (activeTab === "today" && !isToday(reminder)) return false;
        if (activeTab === "upcoming" && !isUpcoming(reminder)) return false;
        if (activeTab === "overdue" && reminder.status !== "overdue") return false;
        if (activeTab === "completed" && reminder.status !== "completed") return false;
        if (
          ["personal", "work", "health", "family"].includes(activeTab) &&
          reminderType !== activeTab
        ) {
          return false;
        }

        if (priorityFilter !== "all" && reminder.priority !== priorityFilter) {
          if (priorityLabel(reminder.priority).toLowerCase() !== priorityLabel(priorityFilter).toLowerCase()) {
            return false;
          }
        }

        if (statusFilter !== "all" && reminder.status !== statusFilter) return false;

        if (channelFilter !== "all") {
          const selectedChannel = channelLabel(channelFilter);
          const hasChannel = channels.some((channel) => channelLabel(channel) === selectedChannel);
          if (!hasChannel) return false;
        }

        if (!normalizedSearch) return true;

        const haystack = [
          reminder.title,
          reminder.message,
          typeLabel(reminder.type),
          priorityLabel(reminder.priority),
          statusLabel(reminder.status),
          reminder.repeat ?? "",
          channels.map(channelLabel).join(" "),
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(normalizedSearch);
      })
      .sort((first, second) => {
        if (sortMode === "name") return first.title.localeCompare(second.title);
        if (sortMode === "priority") return priorityScore(first.priority) - priorityScore(second.priority);
        if (sortMode === "date") return first.date.localeCompare(second.date) || timeScore(first.time) - timeScore(second.time);
        return timeScore(first.time) - timeScore(second.time);
      });
  }, [activeTab, channelFilter, priorityFilter, reminders, searchTerm, sortMode, statusFilter]);

  const allVisibleSelected =
    filteredReminders.length > 0 &&
    filteredReminders.every((reminder) => selectedIds.includes(reminder.id));

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2400);
  }

  function openCreateModal(prefill?: Partial<ReminderFormState>) {
    setForm({
      ...defaultForm,
      channels: defaultChannels.length ? defaultChannels : ["push"],
      repeat: defaultRepeat === "No Repeat" ? "Once" : defaultRepeat,
      ...prefill,
    });
    setEditingId(null);
    setModalMode("create");
    setShowQuickMenu(false);
  }

  function openEditModal(reminder: Reminder) {
    setForm({
      title: reminder.title,
      message: reminder.message,
      type: reminder.type,
      priority: reminder.priority,
      date: reminder.date,
      time: reminder.time,
      repeat: reminder.repeat ?? "Once",
      channels: normalChannels(reminder),
    });
    setEditingId(reminder.id);
    setModalMode("edit");
    setActiveMenuId(null);
  }

  function closeModal() {
    setModalMode(null);
    setEditingId(null);
    setForm(defaultForm);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanTitle = form.title.trim();
    const cleanMessage = form.message.trim();

    if (!cleanTitle) {
      showNotice("Please add a reminder title.");
      return;
    }

    const channels = form.channels.length ? form.channels : ["push" as ReminderChannel];

    if (modalMode === "edit" && editingId) {
      updateReminder(editingId, {
        title: cleanTitle,
        message: cleanMessage || "No extra notes",
        type: form.type,
        priority: form.priority,
        date: form.date,
        time: form.time,
        repeat: form.repeat,
        channel: channels[0],
        channels,
      });
      showNotice("Reminder updated.");
    } else {
      addReminder({
        title: cleanTitle,
        message: cleanMessage || "No extra notes",
        type: form.type,
        priority: form.priority,
        date: form.date,
        time: form.time,
        repeat: form.repeat,
        channel: channels[0],
        channels,
        status: form.date < DEMO_TODAY ? "overdue" : "upcoming",
      });
      showNotice("New reminder added.");
    }

    closeModal();
  }

  function toggleSelected(id: string) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selectedId) => selectedId !== id)
        : [...current, id],
    );
  }

  function toggleSelectAll() {
    if (allVisibleSelected) {
      setSelectedIds((current) =>
        current.filter((id) => !filteredReminders.some((reminder) => reminder.id === id)),
      );
      return;
    }

    setSelectedIds((current) => Array.from(new Set([...current, ...filteredReminders.map((reminder) => reminder.id)])));
  }

  function bulkComplete() {
    selectedIds.forEach((id) => completeReminder(id));
    showNotice(`${selectedIds.length} reminder${selectedIds.length === 1 ? "" : "s"} completed.`);
    setSelectedIds([]);
  }

  function bulkSnooze(snoozeFor = "10 min") {
    if (!selectedIds.length) {
      showNotice(`Default snooze set to ${snoozeFor}. Select reminders to apply it.`);
      return;
    }

    selectedIds.forEach((id) => snoozeReminder(id, snoozeFor));
    showNotice(`${selectedIds.length} reminder${selectedIds.length === 1 ? "" : "s"} snoozed for ${snoozeFor}.`);
    setSelectedIds([]);
  }

  function bulkMute(muteFor = "Until Tomorrow") {
    if (!selectedIds.length) {
      showNotice(`Mute preset selected: ${muteFor}. Select reminders to apply it.`);
      return;
    }

    selectedIds.forEach((id) => muteReminderToday(id));
    showNotice(`${selectedIds.length} reminder${selectedIds.length === 1 ? "" : "s"} muted ${muteFor.toLowerCase()}.`);
    setSelectedIds([]);
  }

  function bulkDelete() {
    selectedIds.forEach((id) => deleteReminder(id));
    showNotice(`${selectedIds.length} reminder${selectedIds.length === 1 ? "" : "s"} deleted.`);
    setSelectedIds([]);
  }

  function duplicateReminder(reminder: Reminder) {
    addReminder({
      title: `${reminder.title} Copy`,
      message: reminder.message,
      type: reminder.type,
      priority: reminder.priority,
      date: reminder.date,
      time: reminder.time,
      repeat: reminder.repeat,
      channel: normalChannels(reminder)[0],
      channels: normalChannels(reminder),
      status: reminder.status === "completed" ? "upcoming" : reminder.status,
      relatedTaskId: reminder.relatedTaskId,
    });
    setActiveMenuId(null);
    showNotice("Reminder duplicated.");
  }

  function toggleReminderComplete(reminder: Reminder) {
    if (reminder.status === "completed") {
      updateReminder(reminder.id, { status: "upcoming" });
    } else {
      completeReminder(reminder.id);
    }
    setActiveMenuId(null);
    showNotice("Reminder status updated.");
  }

  function snoozeSingleReminder(reminder: Reminder, snoozeFor: string) {
    snoozeReminder(reminder.id, snoozeFor);
    setActiveMenuId(null);
    showNotice(`Reminder snoozed for ${snoozeFor}.`);
  }

  function muteSingleReminder(reminder: Reminder) {
    muteReminderToday(reminder.id);
    setActiveMenuId(null);
    showNotice("Reminder muted for today.");
  }

  function deleteSingleReminder(reminder: Reminder) {
    deleteReminder(reminder.id);
    setActiveMenuId(null);
    setSelectedIds((current) => current.filter((id) => id !== reminder.id));
    showNotice("Reminder deleted.");
  }

  function applyRepeatToSelected(value: string) {
    setDefaultRepeat(value);

    if (!selectedIds.length) {
      showNotice(`Default repeat set to ${value}.`);
      return;
    }

    selectedIds.forEach((id) => updateReminder(id, { repeat: value }));
    showNotice(`Repeat updated for ${selectedIds.length} reminder${selectedIds.length === 1 ? "" : "s"}.`);
    setSelectedIds([]);
  }

  function toggleDefaultChannel(channel: ReminderChannel) {
    setDefaultChannels((current) => {
      const next = current.includes(channel)
        ? current.filter((item) => item !== channel)
        : [...current, channel];

      return next.length ? next : ["push"];
    });
    showNotice("Default channels updated.");
  }

  function clearFilters() {
    setActiveTab("all");
    setSearchTerm("");
    setPriorityFilter("all");
    setChannelFilter("all");
    setStatusFilter("all");
    setSortMode("time");
    setSelectedIds([]);
    showNotice("Filters cleared.");
  }

  function resetDemoReminders() {
    resetReminders();
    setShowQuickMenu(false);
    showNotice("Demo reminders restored.");
  }

  return (
    <PageContainer className="pb-8" size="wide">
      <div className="min-w-0 space-y-6">
        <ReminderPageHeader
          showQuickMenu={showQuickMenu}
          onCreateReminder={() => openCreateModal()}
          onToggleQuickMenu={() => setShowQuickMenu((open) => !open)}
          onQuickCreate={openCreateModal}
          onResetDemo={resetDemoReminders}
        />

        <ReminderNotice notice={notice} />

        <ReminderStatsGrid stats={stats} activeTab={activeTab} onTabChange={setActiveTab} />

        <ReminderToolbar
          activeTab={activeTab}
          searchTerm={searchTerm}
          showFilters={showFilters}
          priorityFilter={priorityFilter}
          channelFilter={channelFilter}
          statusFilter={statusFilter}
          sortMode={sortMode}
          onTabChange={setActiveTab}
          onSearchChange={setSearchTerm}
          onToggleFilters={() => setShowFilters((show) => !show)}
          onPriorityFilterChange={setPriorityFilter}
          onChannelFilterChange={setChannelFilter}
          onStatusFilterChange={setStatusFilter}
          onSortChange={setSortMode}
          onClearFilters={clearFilters}
        />

        <ReminderBulkActions
          selectedCount={selectedIds.length}
          onComplete={bulkComplete}
          onSnooze={() => bulkSnooze("30 min")}
          onDelete={bulkDelete}
          onClear={() => setSelectedIds([])}
        />

        <RemindersTable
          reminders={filteredReminders}
          selectedIds={selectedIds}
          activeMenuId={activeMenuId}
          allVisibleSelected={allVisibleSelected}
          onToggleSelectAll={toggleSelectAll}
          onToggleSelected={toggleSelected}
          onToggleMenu={(id) => setActiveMenuId(activeMenuId === id ? null : id)}
          onEdit={openEditModal}
          onToggleComplete={toggleReminderComplete}
          onDuplicate={duplicateReminder}
          onSnooze={snoozeSingleReminder}
          onMute={muteSingleReminder}
          onDelete={deleteSingleReminder}
          onClearFilters={clearFilters}
        />

        <ReminderControls
          defaultRepeat={defaultRepeat}
          defaultChannels={defaultChannels}
          onSnooze={bulkSnooze}
          onMute={bulkMute}
          onRepeatChange={applyRepeatToSelected}
          onToggleChannel={toggleDefaultChannel}
        />

        <ReminderTip visible={tipVisible} onDismiss={() => setTipVisible(false)} />
      </div>

      <ReminderModal
        modalMode={modalMode}
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        onClose={closeModal}
      />
    </PageContainer>
  );
}
