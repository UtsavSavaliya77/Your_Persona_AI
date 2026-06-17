"use client";

import { RotateCcw, Send, Sparkles, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MiniBadge, Pill, SoftCard } from "@/components/layout/PersonaUI";
import { useDailyPlanStore } from "@/store/useDailyPlanStore";

const planTemplates = [
  {
    label: "Balanced Day",
    input:
      "Aaj 11 baje client meeting hai, lunch ke baad design finalize karna hai, evening me mummy ke eye drops lene hain.",
  },
  {
    label: "Deep Work Day",
    input:
      "Aaj ka main focus design finalization hai. 2 deep work blocks chahiye aur distractions kam rakhne hain.",
  },
  {
    label: "Meeting Heavy Day",
    input:
      "Aaj back-to-back meetings hain. Client call, team standup, review meeting aur evening me project update bhejna hai.",
  },
  {
    label: "Personal Care Day",
    input:
      "Aaj work light hai. Hydration, walk, family call, medicine reminder aur evening reflection chahiye.",
  },
];

export function PlanInputBox() {
  const {
    planInput,
    selectedTemplate,
    setPlanInput,
    useTemplate: applyTemplate,
    generateMockPlan,
    clearPlanInput,
    resetDailyPlan,
    isGenerated,
  } = useDailyPlanStore();

  return (
    <SoftCard className="relative overflow-hidden bg-gradient-to-br from-white via-violet-50 to-pink-50">
      <div className="absolute -right-30 -top-30 h-52 w-52 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="absolute -bottom-30 -left-30 h-44 w-44 rounded-full bg-violet-200/40 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <MiniBadge>Mock daily planner</MiniBadge>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#11135a]">
              What&apos;s the plan for today?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#62639a]">
              Type your day in natural language. The prototype generates a local
              mock timeline, priorities, focus blocks, risks, and suggestions.
            </p>
          </div>

          <MiniBadge tone={isGenerated ? "green" : "orange"}>
            {isGenerated ? "Generated locally" : "Default demo"}
          </MiniBadge>
        </div>

        <div className="relative">
          <Textarea
            value={planInput}
            onChange={(event) => setPlanInput(event.target.value)}
            className="resize-none rounded-[24px] border-violet-100 bg-white/85 p-5 pr-16 text-base leading-7 shadow-sm"
            placeholder="Example: Aaj 11 baje client meeting hai, 2 baje design finalize karna hai..."
          />

          <Button
            type="button"
            onClick={generateMockPlan}
            disabled={!planInput.trim()}
            className="absolute bottom-3 right-4 h-11 w-11 rounded-2xl bg-violet-600 p-0 shadow-lg shadow-violet-200 hover:bg-violet-700"
            aria-label="Generate mock plan"
          >
            <Send className="h-5 w-5"/>
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          {planTemplates.map((template) => (
            <button
              key={template.label}
              type="button"
              onClick={() => applyTemplate(template.label, template.input)}
            >
              <Pill active={selectedTemplate === template.label}>
                {template.label}
              </Pill>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            onClick={generateMockPlan}
            disabled={!planInput.trim()}
            className="rounded-2xl bg-violet-600 shadow-lg shadow-violet-200 hover:bg-violet-700"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Mock Plan
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={clearPlanInput}
            className="rounded-2xl border-violet-200 bg-white/80"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear Input
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={resetDailyPlan}
            className="rounded-2xl border-violet-200 bg-white/80"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset Demo
          </Button>
        </div>
      </div>
    </SoftCard>
  );
}