"use client";

import { FormEvent, useState } from "react";
import { Plus, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { useTaskStore } from "@/store/useTaskStore";
import { useReminderStore } from "@/store/useReminderStore";

export function QuickAddTask() {
  const { addTask } = useTaskStore();
  const { addReminder } = useReminderStore();

  const [title, setTitle] = useState("Prepare client notes");
  const [dueTime, setDueTime] = useState("10:30 AM");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setMessage("Please enter a task title.");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);

    addTask({
      title: cleanTitle,
      description: "Quick task added from dashboard.",
      dueDate: today,
      dueTime: dueTime.trim() || "Today",
      priority: "important",
      category: "work",
      reminderType: "context",
      repeatRule: "none",
      contextNotes: "Added using dashboard quick add.",
      estimatedMinutes: 30,
      tags: ["quick-add"],
    });

    addReminder({
      title: cleanTitle,
      time: dueTime.trim() || "Today",
      date: today,
      message: `Reminder for ${cleanTitle}`,
      priority: "important",
      type: "context",
      channel: "in-app",
      relatedTaskId: null,
    });

    setMessage("Task and reminder added locally.");
    setTitle("");
  }

  return (
    <SoftCard>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Quick Add
          </h2>
          <p className="mt-2 text-sm text-[#62639a]">
            Add a local task and reminder instantly.
          </p>
        </div>

        <MiniBadge>Mock</MiniBadge>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        <Input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="h-12 rounded-2xl border-violet-100"
          placeholder="Task title"
        />

        <Input
          value={dueTime}
          onChange={(event) => setDueTime(event.target.value)}
          className="h-12 rounded-2xl border-violet-100"
          placeholder="Due time e.g. 10:30 AM"
        />

        <Button
          type="submit"
          className="h-12 w-full rounded-2xl bg-violet-600 hover:bg-violet-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      </form>

      {message ? (
        <div className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
          {message}
        </div>
      ) : null}

      <div className="mt-5 rounded-[24px] bg-gradient-to-br from-violet-50 to-pink-50 p-4">
        <div className="flex gap-3">
          <Sparkles className="mt-1 h-5 w-5 shrink-0 text-violet-600" />
          <p className="text-sm leading-6 text-[#62639a]">
            This does not create a real notification. It only updates Zustand and
            localStorage.
          </p>
        </div>
      </div>
    </SoftCard>
  );
}