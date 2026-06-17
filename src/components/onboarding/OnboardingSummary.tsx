"use client";

import { Brain, CheckCircle2, Heart, Sparkles } from "lucide-react";

import {
  AssistantBlob,
  MiniBadge,
  SoftCard,
} from "@/components/layout/PersonaUI";
import { useOnboardingStore } from "@/store/useOnboardingStore";

interface OnboardingSummaryProps {
  currentDay: number;
}

export function OnboardingSummary({ currentDay }: OnboardingSummaryProps) {
  const { answers, completedDays } = useOnboardingStore();

  const totalAnswers = Object.keys(answers).length;

  const insightItems = [
    {
      icon: Brain,
      title: "Routine learning",
      value: currentDay >= 1 ? "Started" : "Pending",
    },
    {
      icon: Sparkles,
      title: "Work pattern",
      value: currentDay >= 2 ? "Improving" : "Pending",
    },
    {
      icon: Heart,
      title: "Personal care",
      value: currentDay >= 3 ? "Learning" : "Pending",
    },
    {
      icon: CheckCircle2,
      title: "Assistant style",
      value: currentDay >= 4 ? "Ready" : "Pending",
    },
  ];

  return (
    <div className="space-y-5">
      <SoftCard>
        <div className="flex items-center gap-4">
          <AssistantBlob className="h-16 w-16 text-3xl" />

          <div>
            <h3 className="font-serif text-xl font-bold text-[#11135a]">
              Persona Insights
            </h3>
            <p className="mt-1 text-sm leading-6 text-[#62639a]">
              Your assistant is slowly understanding your rhythm.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-3xl bg-violet-50 p-4">
            <p className="text-2xl font-bold text-[#11135a]">{totalAnswers}</p>
            <p className="text-xs font-semibold text-[#62639a]">
              Answers saved
            </p>
          </div>

          <div className="rounded-3xl bg-violet-50 p-4">
            <p className="text-2xl font-bold text-[#11135a]">
              {completedDays.length}/4
            </p>
            <p className="text-xs font-semibold text-[#62639a]">
              Days complete
            </p>
          </div>
        </div>
      </SoftCard>

      <SoftCard>
        <h3 className="font-serif text-xl font-bold text-[#11135a]">
          Training Status
        </h3>

        <div className="mt-4 space-y-4">
          {insightItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center justify-between gap-3 border-b border-violet-100 pb-4 last:border-none last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                    <Icon className="h-5 w-5" />
                  </div>

                  <p className="text-sm font-semibold text-[#11135a]">
                    {item.title}
                  </p>
                </div>

                <MiniBadge tone={item.value === "Pending" ? "orange" : "green"}>
                  {item.value}
                </MiniBadge>
              </div>
            );
          })}
        </div>
      </SoftCard>

      <SoftCard className="bg-gradient-to-br from-orange-50 to-pink-50">
        <p className="text-3xl">💡</p>
        <h3 className="mt-3 font-serif text-xl font-bold text-[#11135a]">
          Tip for today
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#62639a]">
          Answer honestly. Your Persona should adapt to your real routine, not a
          perfect version of it.
        </p>
      </SoftCard>
    </div>
  );
}

export default OnboardingSummary;