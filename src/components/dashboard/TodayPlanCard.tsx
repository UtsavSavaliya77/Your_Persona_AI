"use client";

import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";

function getTone(type: string): "violet" | "green" | "red" | "orange" | "blue" {
  if (type === "meeting") return "blue";
  if (type === "focus") return "green";
  if (type === "personal") return "violet";
  if (type === "mood") return "orange";
  return "violet";
}

export function TodayPlanCard() {
  const { structuredPlan } = useDailyPlanStore();

  return (
    <SoftCard className="h-full">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Today&apos;s Plan
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#62639a]">
            {structuredPlan.summary}
          </p>
        </div>

        <Button
          asChild
          variant="outline"
          className="rounded-2xl border-violet-200 bg-white"
        >
          <Link href="/daily-plan">
            Full Plan
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-6 space-y-4">
        {structuredPlan.timeline.map((item) => (
          <div
            key={item.id}
            className="grid gap-3 rounded-[24px] border border-violet-100 bg-white/70 p-4 sm:grid-cols-[90px_1fr_auto]"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-violet-600">
              <Clock className="h-4 w-4" />
              {item.time}
            </div>

            <div>
              <p className="font-semibold text-[#11135a]">{item.title}</p>
              <p className="mt-1 text-sm leading-6 text-[#62639a]">
                {item.description}
              </p>
            </div>

            <div className="flex items-start">
              <MiniBadge tone={getTone(item.type)}>{item.type}</MiniBadge>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-[24px] bg-gradient-to-br from-emerald-50 to-violet-50 p-4">
        <div className="flex gap-3">
          <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-semibold text-[#11135a]">Smart suggestion</p>
            <p className="mt-1 text-sm leading-6 text-[#62639a]">
              {structuredPlan.suggestions[0]}
            </p>
          </div>
        </div>
      </div>
    </SoftCard>
  );
}