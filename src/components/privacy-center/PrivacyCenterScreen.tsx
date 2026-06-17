"use client";

import { Download, Eye, FileText, Lock, RefreshCw, ShieldCheck, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PageContainer } from "@/components/layout/PageContainer";
import { MiniBadge, PageHeading, SoftCard, StatCard } from "@/components/layout/PersonaUI";
import { useMemoryStore } from "@/store/useMemoryStore";
import { useMoodStore } from "@/store/useMoodStore";
import { useUserStore } from "@/store/useUserStore";
import type { UserPrivacySettings } from "@/types/user.types";

const privacyRows = [
  {
    key: "personalizationEnabled" as const,
    title: "Personalized responses",
    description: "Allow Persona to adapt answers using your routine and preferences.",
  },
  {
    key: "memoryEnabled" as const,
    title: "Memory",
    description: "Use saved local memories to personalize reminders, planning, and assistant messages.",
  },
  {
    key: "sensitiveMemoryConsent" as const,
    title: "Sensitive memory consent",
    description: "Allow sensitive categories such as health, family care, or emotional notes in the real product.",
  },
  {
    key: "activityLoggingEnabled" as const,
    title: "Activity logging",
    description: "Keep local activity history for dashboard and insight previews.",
  },
];

const dataCategories = [
  ["Profile data", "Name, phone, language, timezone, and work type."],
  ["Routine data", "Daily plan, focus blocks, quiet hours, and reminders."],
  ["Mood data", "Mood scores, notes, energy, stress, and triggers."],
  ["Memory data", "Local memories used for personalization."],
  ["Voice data", "No real audio is stored in this prototype."],
];

const localStorageKeys = [
  "your-persona-user-store",
  "your-persona-mood-store",
  "your-persona-memory-store",
  "your-persona-ui-store",
  "your-persona-task-store",
  "your-persona-reminder-store",
  "your-persona-daily-plan-store",
  "your-persona-onboarding-store",
  "your-persona-chat-store",
  "your-persona-integrations",
];

export function PrivacyCenterScreen() {
  const { user, updateProfile, resetUser } = useUserStore();
  const { moodLogs, resetMoodLogs } = useMoodStore();
  const { memories, resetMemories } = useMemoryStore();
  const privacy = user?.privacy;

  function togglePrivacy(key: keyof UserPrivacySettings) {
    updateProfile({
      privacy: {
        memoryEnabled: privacy?.memoryEnabled ?? true,
        sensitiveMemoryConsent: privacy?.sensitiveMemoryConsent ?? false,
        activityLoggingEnabled: privacy?.activityLoggingEnabled ?? true,
        personalizationEnabled: privacy?.personalizationEnabled ?? true,
        [key]: !privacy?.[key],
      },
    });
  }

  function exportLocalData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      user,
      moodLogs,
      memories,
      integrations: JSON.parse(window.localStorage.getItem("your-persona-integrations") || "[]"),
      note: "This file contains frontend demo data stored locally in this browser.",
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `your-persona-local-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function resetPrivacySettings() {
    resetUser();
    window.alert("Privacy and profile settings were reset to the Utsav demo profile locally.");
  }

  function deleteLocalData() {
    const confirmed = window.confirm(
      "This will clear Your Persona local demo data in this browser and reload the app. Continue?",
    );

    if (!confirmed) return;

    localStorageKeys.forEach((key) => window.localStorage.removeItem(key));
    resetMoodLogs();
    resetMemories();
    resetUser();
    window.location.reload();
  }

  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading
          eyebrow="Privacy Center"
          title="Control what Your Persona can remember"
          description="A working local privacy dashboard for data categories, consent toggles, export, delete, and trust signals. No backend database is connected."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<Lock />} value="Local" label="Data mode" hint="Browser storage" />
          <StatCard icon={<ShieldCheck />} value="0" label="Third-party access" hint="No API connected" />
          <StatCard icon={<Eye />} value={privacy?.activityLoggingEnabled ? "On" : "Off"} label="Activity logs" hint="Local state" />
          <StatCard icon={<FileText />} value="JSON" label="Export format" hint="Download works" />
        </div>

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <SoftCard>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-bold">Consent controls</h2>
                <p className="mt-1 text-sm leading-6 text-[#62639a]">Toggle how the assistant uses local data for personalization.</p>
              </div>
              <MiniBadge tone="green">Saved locally</MiniBadge>
            </div>

            <div className="mt-5 space-y-4">
              {privacyRows.map((row) => (
                <div key={row.key} className="flex items-center justify-between gap-5 rounded-[26px] border border-violet-100 bg-white p-5">
                  <div>
                    <p className="font-semibold">{row.title}</p>
                    <p className="mt-1 text-sm leading-6 text-[#62639a]">{row.description}</p>
                  </div>
                  <Switch checked={Boolean(privacy?.[row.key])} onCheckedChange={() => togglePrivacy(row.key)} />
                </div>
              ))}
            </div>
          </SoftCard>

          <div className="space-y-5">
            <SoftCard className="bg-gradient-to-br from-violet-50 via-white to-pink-50">
              <h2 className="font-serif text-2xl font-bold">Data actions</h2>
              <p className="mt-2 text-sm leading-6 text-[#62639a]">These actions now work on the browser&apos;s local demo data. They do not touch any server because this project has no backend yet.</p>
              <div className="mt-5 grid gap-3">
                <Button
                  type="button"
                  onClick={exportLocalData}
                  className="rounded-2xl bg-violet-600 hover:bg-violet-700"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Export my local data
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetPrivacySettings}
                  className="rounded-2xl border-violet-200"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Reset privacy settings
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={deleteLocalData}
                  className="rounded-2xl border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete local app data
                </Button>
              </div>
            </SoftCard>

            <SoftCard>
              <h2 className="font-serif text-2xl font-bold">Security promise</h2>
              <div className="mt-5 space-y-3">
                {[
                  "No microphone recording is uploaded",
                  "No WhatsApp, Google, or Outlook API access",
                  "No backend database connected in this prototype",
                  "All toggles are saved in local browser storage",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-3xl border border-violet-100 bg-white p-4">
                    <ShieldCheck className="h-5 w-5 text-emerald-600" />
                    <p className="text-sm font-semibold">{item}</p>
                  </div>
                ))}
              </div>
            </SoftCard>
          </div>
        </div>

        <SoftCard>
          <h2 className="font-serif text-2xl font-bold">Data categories</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {dataCategories.map(([title, detail], index) => (
              <div key={title} className="rounded-[26px] border border-violet-100 bg-violet-50/10 p-5">
                <MiniBadge tone={index === 4 ? "orange" : "violet"}>{index === 4 ? "not stored" : "local"}</MiniBadge>
                <h3 className="mt-4 font-serif text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#62639a]">{detail}</p>
              </div>
            ))}
          </div>
        </SoftCard>
      </div>
    </PageContainer>
  );
}

export default PrivacyCenterScreen;
