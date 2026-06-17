"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AssistantBlob,
  HumanIllustration,
  MiniBadge,
  SoftCard,
} from "@/components/layout/PersonaUI";
import { useUserStore } from "@/store/useUserStore";

export function DashboardHero() {
  const { user } = useUserStore();

  const name = user?.name || "Utsav";

  return (
    <SoftCard className="relative overflow-hidden bg-gradient-to-br from-white via-violet-50 to-pink-50 p-5 sm:p-7">
      <div className="absolute -right-30 -top-30 h-52 w-52 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="absolute -bottom-30 -left-30 h-44 w-44 rounded-full bg-violet-200/40 blur-3xl" />

      <div className="relative z-10 grid items-center gap-6 lg:grid-cols-[1fr_360px]">
        <div>
          <MiniBadge>Day 5 Active Mode</MiniBadge>

          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight text-[#11135a] sm:text-5xl">
            Good morning, {name} ☀️
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-8 text-[#62639a]">
            You&apos;ve got a focused day ahead. Client meeting, design work, and
            family care are your main priorities today.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="rounded-2xl bg-violet-600 shadow-lg shadow-violet-200 hover:bg-violet-700"
            >
              <Link href="/daily-plan">
                Open Daily Plan
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="rounded-2xl border-violet-200 bg-white/80"
            >
              <Link href="/chat">
                Ask Assistant
                <Sparkles className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              {
                label: "Best focus block",
                value: "1:30 PM",
              },
              {
                label: "Next reminder",
                value: "10:30 AM",
              },
              {
                label: "Tone",
                value: user?.assistantTone || "Friendly",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-violet-100 bg-white/70 p-4"
              >
                <p className="text-xs font-semibold text-[#62639a]">
                  {item.label}
                </p>
                <p className="mt-1 text-lg font-bold text-[#11135a]">
                  {item.value}
                </p>
              </div>
            ))}
          </div> */}
        </div>

        <div className="relative">
          <HumanIllustration className="min-h-[260px]" />

          <SoftCard className="absolute bottom-2 left-4 hidden w-60 p-4 sm:block">
            <div className="flex items-center gap-3">
              <AssistantBlob className="h-8 w-8 text-sm" />
              <div>
                <p className="text-sm font-bold text-[#11135a]">
                  Persona is active
                </p>
                <p className="text-xs text-[#62639a]">
                  Local mock assistant only
                </p>
              </div>
            </div>
          </SoftCard>

          <div className="absolute right-4 top-4 hidden rounded-2xl bg-white/85 px-4 py-3 text-sm font-semibold text-violet-600 shadow-lg sm:flex">
            <CalendarDays className="mr-2 h-4 w-4" />
            Today
          </div>
        </div>
      </div>
    </SoftCard>
  );
}