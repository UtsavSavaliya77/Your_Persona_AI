"use client";

import { CheckCircle2, Focus, Lock, Unlock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";

export function FocusBlockCard() {
  const {
    structuredPlan,
    protectedFocusBlockIds,
    toggleFocusBlockProtection,
  } = useDailyPlanStore();

  const totalCount = structuredPlan.focusBlocks.length || 1;
  const progress = Math.round((protectedFocusBlockIds.length / totalCount) * 100);

  return (
    <SoftCard>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Focus Blocks
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#62639a]">
            Protect or unlock focus blocks locally.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
          <Focus className="h-6 w-6" />
        </div>
      </div>

      <div className="mb-5 rounded-[24px] bg-violet-50 p-4">
        <div className="mb-2 flex items-center justify-between text-sm font-semibold">
          <span>Focus protection</span>
          <span>{progress}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-violet-600 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-4">
        {structuredPlan.focusBlocks.map((block) => {
          const isProtected = protectedFocusBlockIds.includes(block.id);

          return (
            <div
              key={block.id}
              className="rounded-[24px] border border-violet-100 bg-white/75 p-4"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-[#11135a]">{block.title}</p>
                    <MiniBadge tone={block.intensity === "deep" ? "green" : "blue"}>
                      {block.intensity}
                    </MiniBadge>
                  </div>

                  <p className="mt-2 text-sm text-[#62639a]">
                    {block.startTime} - {block.endTime}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-sm font-medium text-[#62639a]">
                    {isProtected ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        Protected from distractions
                      </>
                    ) : (
                      <>
                        <Unlock className="h-4 w-4 text-orange-500" />
                        Flexible scheduling allowed
                      </>
                    )}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => toggleFocusBlockProtection(block.id)}
                  className="rounded-2xl border-violet-200 bg-white"
                >
                  {isProtected ? (
                    <>
                      <Unlock className="mr-2 h-4 w-4" />
                      Unlock
                    </>
                  ) : (
                    <>
                      <Lock className="mr-2 h-4 w-4" />
                      Protect
                    </>
                  )}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </SoftCard>
  );
}