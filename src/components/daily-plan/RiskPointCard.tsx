"use client";

import { AlertTriangle, CheckCircle2, RotateCcw, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";

function getRiskTone(
  severity: string,
): "violet" | "green" | "red" | "orange" | "blue" {
  if (severity === "high") return "red";
  if (severity === "medium") return "orange";
  return "blue";
}

export function RiskPointCard() {
  const {
    structuredPlan,
    handledRiskIds,
    markRiskHandled,
    clearHandledRisks,
  } = useDailyPlanStore();

  return (
    <SoftCard className="h-full">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Potential Risks
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#62639a]">
            Identify blockers before they disturb your day.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
          <ShieldAlert className="h-6 w-6" />
        </div>
      </div>

      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={clearHandledRisks}
        className="mb-4 rounded-xl border-violet-200 bg-white"
      >
        <RotateCcw className="mr-2 h-3.5 w-3.5" />
        Reset handled risks
      </Button>

      <div className="space-y-4">
        {structuredPlan.riskPoints.map((risk) => {
          const isHandled = handledRiskIds.includes(risk.id);

          return (
            <div
              key={risk.id}
              className={`rounded-[24px] border p-4 ${
                isHandled
                  ? "border-emerald-100 bg-emerald-50"
                  : "border-violet-100 bg-white/75"
              }`}
            >
              <div className="flex gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                    isHandled
                      ? "bg-emerald-100 text-emerald-600"
                      : "bg-orange-100 text-orange-600"
                  }`}
                >
                  {isHandled ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <AlertTriangle className="h-5 w-5" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-semibold text-[#11135a]">{risk.title}</p>
                    <MiniBadge tone={isHandled ? "green" : getRiskTone(risk.severity)}>
                      {isHandled ? "handled" : risk.severity}
                    </MiniBadge>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-[#62639a]">
                    {risk.description}
                  </p>

                  <Button
                    type="button"
                    size="sm"
                    disabled={isHandled}
                    onClick={() => markRiskHandled(risk.id)}
                    variant="outline"
                    className="mt-4 rounded-xl border-violet-200 bg-white"
                  >
                    {isHandled ? "Handled" : "Mark Handled"}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SoftCard>
  );
}