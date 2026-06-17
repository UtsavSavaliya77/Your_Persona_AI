"use client";

import type { ReactNode } from "react";
import { Bell, Clock, Languages, Moon, Palette, Save, Settings, Sun, User, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { PageContainer } from "@/components/layout/PageContainer";
import { MiniBadge, PageHeading, Pill, SoftCard } from "@/components/layout/PersonaUI";
import { useUserStore } from "@/store/useUserStore";
import { useUIStore } from "@/store/useUIStore";
import type { AssistantFrequency, AssistantTone, NotificationPreference, PreferredLanguage, VoicePreference, WorkType } from "@/types/user.types";

const languageOptions: PreferredLanguage[] = ["Hinglish", "English", "Hindi", "Marathi", "Gujarati"];
const toneOptions: AssistantTone[] = ["Friendly & Warm", "Calm & Minimal", "Direct & Practical", "Motivational", "Elder Brother Style"];
const frequencyOptions: AssistantFrequency[] = ["Gentle", "Balanced", "Active"];
const voiceOptions: VoicePreference[] = ["Calm Male Voice", "Calm Female Voice", "Energetic Male Voice", "Energetic Female Voice", "No Voice"];
const notificationOptions: NotificationPreference[] = ["Gentle reminders", "Balanced reminders", "Active reminders", "Only critical reminders"];
const workTypes: WorkType[] = ["Founder / Creator", "Developer", "Designer", "Student", "Manager", "Freelancer", "Other"];

export function SettingsScreen() {
  const { user, updateProfile, resetUser } = useUserStore();
  const { theme, setTheme } = useUIStore();

  const name = user?.name || "Utsav";
  const email = user?.email || "utsav@example.com";
  const phone = user?.phone || "+91 99999 99999";

  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading
          eyebrow="Settings"
          title="Customize Your Persona"
          description="Update profile details, assistant tone, language, quiet hours, notification style, voice choice, and app appearance."
        />

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="space-y-5">
            <SoftCard>
              <div className="flex items-center gap-3">
                <User className="h-6 w-6 text-violet-600" />
                <h2 className="font-serif text-2xl font-bold">Profile</h2>
              </div>

              <div className="mt-5 space-y-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">Name</span>
                  <Input value={name} onChange={(event) => updateProfile({ name: event.target.value })} className="h-12 rounded-2xl border-violet-100" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">Email</span>
                  <Input value={email} onChange={(event) => updateProfile({ email: event.target.value })} className="h-12 rounded-2xl border-violet-100" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">Phone</span>
                  <Input value={phone} onChange={(event) => updateProfile({ phone: event.target.value })} className="h-12 rounded-2xl border-violet-100" />
                </label>
              </div>
            </SoftCard>

            <SoftCard>
              <div className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-violet-600" />
                <h2 className="font-serif text-2xl font-bold">Quiet hours</h2>
              </div>
              <div className="mt-5 flex items-center justify-between rounded-3xl border border-violet-100 bg-white p-4 dark:border-violet-500/20 dark:bg-white/10">
                <div>
                  <p className="font-semibold">Pause non-critical reminders</p>
                  <p className="text-sm text-[#62639a]">{user?.quietHours.startTime || "10:30 PM"} – {user?.quietHours.endTime || "7:00 AM"}</p>
                </div>
                <Switch
                  checked={Boolean(user?.quietHours.enabled)}
                  onCheckedChange={() =>
                    updateProfile({
                      quietHours: {
                        enabled: !user?.quietHours.enabled,
                        startTime: user?.quietHours.startTime || "10:30 PM",
                        endTime: user?.quietHours.endTime || "7:00 AM",
                      },
                    })
                  }
                />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Input
                  value={user?.quietHours.startTime || "10:30 PM"}
                  onChange={(event) => updateProfile({ quietHours: { enabled: Boolean(user?.quietHours.enabled), startTime: event.target.value, endTime: user?.quietHours.endTime || "7:00 AM" } })}
                  className="h-12 rounded-2xl border-violet-100"
                />
                <Input
                  value={user?.quietHours.endTime || "7:00 AM"}
                  onChange={(event) => updateProfile({ quietHours: { enabled: Boolean(user?.quietHours.enabled), startTime: user?.quietHours.startTime || "10:30 PM", endTime: event.target.value } })}
                  className="h-12 rounded-2xl border-violet-100"
                />
              </div>
            </SoftCard>

            <SoftCard>
              <div className="flex items-center gap-3">
                <Palette className="h-6 w-6 text-violet-600" />
                <h2 className="font-serif text-2xl font-bold">Appearance</h2>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {(["light", "dark", "system"] as const).map((item) => (
                  <button key={item} type="button" onClick={() => setTheme(item)}>
                    <Pill active={theme === item}>{item === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />} {item}</Pill>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-[#62639a]">Theme selection is saved automatically and applies across the full site, including dashboard, assistant pages, integrations, privacy center, and settings.</p>
            </SoftCard>
          </div>

          <div className="space-y-5">
            <SoftCard>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Settings className="h-6 w-6 text-violet-600" />
                  <h2 className="font-serif text-2xl font-bold">Assistant behavior</h2>
                </div>
                <MiniBadge tone="green">Live local updates</MiniBadge>
              </div>

              <div className="mt-6 space-y-6">
                <OptionSection
                  icon={<Languages className="h-5 w-5" />}
                  title="Preferred language"
                  value={user?.preferredLanguage || "Hinglish"}
                  options={languageOptions}
                  onSelect={(value) => updateProfile({ preferredLanguage: value as PreferredLanguage })}
                />
                <OptionSection
                  icon={<Save className="h-5 w-5" />}
                  title="Assistant tone"
                  value={user?.assistantTone || "Friendly & Warm"}
                  options={toneOptions}
                  onSelect={(value) => updateProfile({ assistantTone: value as AssistantTone })}
                />
                <OptionSection
                  icon={<Bell className="h-5 w-5" />}
                  title="Reminder frequency"
                  value={user?.assistantFrequency || "Balanced"}
                  options={frequencyOptions}
                  onSelect={(value) => updateProfile({ assistantFrequency: value as AssistantFrequency })}
                />
                <OptionSection
                  icon={<Volume2 className="h-5 w-5" />}
                  title="Voice preference"
                  value={user?.voicePreference || "Calm Male Voice"}
                  options={voiceOptions}
                  onSelect={(value) => updateProfile({ voicePreference: value as VoicePreference })}
                />
                <OptionSection
                  icon={<Bell className="h-5 w-5" />}
                  title="Notification style"
                  value={user?.notificationPreference || "Gentle reminders"}
                  options={notificationOptions}
                  onSelect={(value) => updateProfile({ notificationPreference: value as NotificationPreference })}
                />
                <OptionSection
                  icon={<User className="h-5 w-5" />}
                  title="Work type"
                  value={user?.workType || "Founder / Creator"}
                  options={workTypes}
                  onSelect={(value) => updateProfile({ workType: value as WorkType })}
                />
              </div>
            </SoftCard>

            <SoftCard className="bg-gradient-to-br from-violet-50 via-white to-pink-50 dark:from-violet-500/15 dark:via-white/5 dark:to-fuchsia-500/10">
              <h2 className="font-serif text-2xl font-bold">Settings summary</h2>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {[
                  ["Name", user?.name || "Utsav"],
                  ["Language", user?.preferredLanguage || "Hinglish"],
                  ["Tone", user?.assistantTone || "Friendly & Warm"],
                  ["Voice", user?.voicePreference || "Calm Male Voice"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-3xl border border-violet-100 bg-white/70 p-4 dark:border-violet-500/20 dark:bg-white/10">
                    <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">{label}</p>
                    <p className="mt-1 font-semibold">{value}</p>
                  </div>
                ))}
              </div>
              <Button type="button" onClick={resetUser} variant="outline" className="mt-5 rounded-2xl border-violet-200 bg-white dark:border-violet-500/25 dark:bg-white/10">
                Reset to Utsav demo profile
              </Button>
            </SoftCard>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

function OptionSection({
  icon,
  title,
  value,
  options,
  onSelect,
}: {
  icon: ReactNode;
  title: string;
  value: string;
  options: readonly string[];
  onSelect: (value: string) => void;
}) {
  return (
    <div className="rounded-[26px] border border-violet-100 bg-white p-5 dark:border-violet-500/20 dark:bg-white/10">
      <div className="flex items-center gap-3 text-violet-600">
        {icon}
        <p className="font-semibold text-[#11135a]">{title}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((option) => (
          <button key={option} type="button" onClick={() => onSelect(option)}>
            <Pill active={value === option}>{option}</Pill>
          </button>
        ))}
      </div>
    </div>
  );
}

export default SettingsScreen;
