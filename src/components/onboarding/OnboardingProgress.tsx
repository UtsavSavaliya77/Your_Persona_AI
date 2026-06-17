"use client";

import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";

import { ONBOARDING_STEPS } from "@/constants/routes";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { cn } from "@/lib/utils";

interface OnboardingProgressProps {
  currentDay?: number;
}

export function OnboardingProgress({ currentDay = 1 }: OnboardingProgressProps) {
  const { completedDays } = useOnboardingStore();

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {ONBOARDING_STEPS.map((step) => {
        const isCompleted = completedDays.includes(step.day);
        const isActive = step.day === currentDay;

        return (
          <Link
            key={step.day}
            href={step.href}
            className={cn(
              "rounded-[24px] border p-4 transition-all",
              isActive
                ? "border-violet-300 bg-violet-50 shadow-[0_16px_40px_rgba(124,58,237,0.12)]"
                : "border-violet-100 bg-white/80 hover:border-violet-200 hover:bg-violet-50/60",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-2xl font-bold",
                  isCompleted
                    ? "bg-emerald-100 text-emerald-600"
                    : isActive
                      ? "bg-violet-600 text-white"
                      : "bg-violet-100 text-violet-600",
                )}
              >
                {isCompleted ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  step.day
                )}
              </div>

              {isActive ? (
                <span className="rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">
                  Active
                </span>
              ) : (
                <Circle className="h-4 w-4 text-violet-200" />
              )}
            </div>

            <p className="mt-4 text-xs font-bold uppercase tracking-wide text-violet-600">
              Day {step.day}
            </p>
            <h3 className="mt-1 font-serif text-lg font-bold text-[#11135a]">
              {step.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#62639a]">
              {step.description}
            </p>
          </Link>
        );
      })}
    </div>
  );
}