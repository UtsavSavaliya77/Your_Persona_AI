"use client";

import { CheckCircle2, Lightbulb, RotateCcw, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SoftCard } from "@/components/layout/PersonaUI";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";

export function SuggestionPanel() {
  const {
    structuredPlan,
    appliedSuggestions,
    applySuggestion,
    clearAppliedSuggestions,
  } = useDailyPlanStore();

  return (
    <SoftCard className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-pink-50">
      <div className="absolute -right-30 -top-30 h-52 w-52 rounded-full bg-violet-200/40 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <Sparkles className="h-6 w-6" />
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-[#11135a]">
                Assistant Suggestions
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#62639a]">
                Helpful local suggestions based on the mock plan output.
              </p>
            </div>
          </div>

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={clearAppliedSuggestions}
            className="rounded-xl border-violet-200 bg-white"
          >
            <RotateCcw className="mr-2 h-3.5 w-3.5" />
            Clear Applied
          </Button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {structuredPlan.suggestions.map((suggestion) => {
            const isApplied = appliedSuggestions.includes(suggestion);

            return (
              <div
                key={suggestion}
                className="rounded-[24px] border border-violet-100 bg-white/80 p-4"
              >
                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                    {isApplied ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <Lightbulb className="h-5 w-5" />
                    )}
                  </div>

                  <div>
                    <p className="text-sm leading-6 text-[#62639a]">
                      {suggestion}
                    </p>

                    <Button
                      type="button"
                      size="sm"
                      disabled={isApplied}
                      onClick={() => applySuggestion(suggestion)}
                      className="mt-4 rounded-xl bg-violet-600 hover:bg-violet-700"
                    >
                      {isApplied ? "Applied" : "Apply"}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {appliedSuggestions.length > 0 ? (
          <div className="mt-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            {appliedSuggestions.length} suggestion
            {appliedSuggestions.length > 1 ? "s" : ""} applied locally.
          </div>
        ) : null}
      </div>
    </SoftCard>
  );
}