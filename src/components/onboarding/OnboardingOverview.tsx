"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  HeartPulse,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AssistantBlob,
  HumanIllustration,
  MiniBadge,
  PageHeading,
  SoftCard,
} from "@/components/layout/PersonaUI";
import { OnboardingProgress } from "@/components/onboarding/OnboardingProgress";
import { ONBOARDING_STEPS } from "@/constants/routes";
import { useOnboardingStore } from "@/store/useOnboardingStore";

export function OnboardingOverview() {
  const { currentDay, completedDays } = useOnboardingStore();

  const nextDay =
    completedDays.length >= 4 ? 4 : Math.min(Math.max(currentDay, 1), 4);

  return (
    <main className="min-h-screen bg-[#fbfaff] px-4 py-5 text-[#11135a] sm:px-6 xl:px-8">
      <div className="mx-auto max-w-[1380px] space-y-5">
        <SoftCard className="relative overflow-hidden bg-gradient-to-br from-white via-violet-50 to-pink-50 p-5 sm:p-8">
          <div className="absolute -right-30 -top-30 h-52 w-52 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="absolute -bottom-30 -left-30 h-44 w-44 rounded-full bg-violet-200/40 blur-3xl" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <MiniBadge>Frontend-only mock training</MiniBadge>

              <div className="mt-5">
                <PageHeading
                  eyebrow="Your Persona"
                  title="Persona Training Period"
                  description="For the next 4 days, your assistant learns your routine, work style, personal responsibilities, and communication preferences."
                />
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="rounded-2xl bg-violet-600 px-7 shadow-lg shadow-violet-200 hover:bg-violet-700"
                >
                  <Link href={`/onboarding/day-${nextDay}`}>
                    Continue Training
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-2xl border-violet-200 bg-white/80"
                >
                  <Link href="/dashboard">Skip to Dashboard</Link>
                </Button>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: CalendarDays,
                    label: "Routine",
                    value: "Day 1",
                  },
                  {
                    icon: HeartPulse,
                    label: "Personal care",
                    value: "Day 3",
                  },
                  {
                    icon: MessageCircle,
                    label: "Tone",
                    value: "Day 4",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-3xl border border-violet-100 bg-white/80 p-4"
                    >
                      <Icon className="h-5 w-5 text-violet-600" />
                      <p className="mt-3 text-sm font-bold">{item.label}</p>
                      <p className="text-xs text-[#62639a]">{item.value}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <HumanIllustration className="min-h-[260px]" />
              <SoftCard className="absolute bottom-5 left-5 hidden w-64 p-4 md:block">
                <div className="flex items-center gap-3">
                  <AssistantBlob className="h-12 w-12 text-2xl" />
                  <div>
                    <p className="font-semibold">Training progress</p>
                    <p className="text-sm text-[#62639a]">
                      {completedDays.length}/4 days complete
                    </p>
                  </div>
                </div>
              </SoftCard>
            </div>
          </div>
        </SoftCard>

        <OnboardingProgress currentDay={nextDay} />

        <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <SoftCard>
            <h2 className="font-serif text-2xl font-bold">
              What we&apos;ll learn
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {ONBOARDING_STEPS.map((step) => (
                <div
                  key={step.day}
                  className="rounded-[24px] border border-violet-100 bg-white/80 p-5"
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-violet-600">
                    Day {step.day}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#62639a]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard className="bg-gradient-to-br from-violet-50 to-pink-50">
            <ShieldCheck className="h-9 w-9 text-violet-600" />
            <h2 className="mt-4 font-serif text-2xl font-bold">
              Prototype privacy note
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#62639a]">
              This onboarding flow only saves answers in local Zustand
              persistence. No backend, auth API, AI API, or external service is
              called.
            </p>

            <div className="mt-5 rounded-3xl bg-white/70 p-4">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-violet-600" />
                <p className="text-sm font-semibold">
                  You can edit or reset answers later.
                </p>
              </div>
            </div>
          </SoftCard>
        </div>
      </div>
    </main>
  );
}