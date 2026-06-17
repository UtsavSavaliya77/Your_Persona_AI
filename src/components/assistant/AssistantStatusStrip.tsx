import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Clock3, Sparkles, Target, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { FeelingOption } from "./assistant-page.constants";

interface AssistantStatusStripProps {
  selectedFeeling: FeelingOption;
}

export function AssistantStatusStrip({ selectedFeeling }: AssistantStatusStripProps) {
  return (
    <section className="rounded-[24px] border border-violet-100 bg-white/90 p-4 shadow-[0_18px_50px_rgba(88,60,180,0.06)] backdrop-blur-xl">
      <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
        <StatusItem icon={<Sparkles className="h-5 w-5" />} label="Today is" value="Friday, 16 May" />
        <StatusItem icon={<Clock3 className="h-5 w-5" />} label="Focus" value="Plan my day & stay calm" />
        <StatusItem icon={<Zap className="h-5 w-5" />} label="Mood" value={`${selectedFeeling.label} ${selectedFeeling.emoji}`} tone="orange" />
        <StatusItem icon={<Target className="h-5 w-5" />} label="Top Priority" value="Review PRD for Phoenix" tone="rose" />
        <Button
          asChild
          variant="outline"
          className="h-11 rounded-2xl border-violet-200 bg-white px-5 text-violet-700 hover:bg-violet-50"
        >
          <Link href="/daily-plan">
            View Plan
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function StatusItem({
  icon,
  label,
  value,
  tone = "violet",
}: {
  icon: ReactNode;
  label: string;
  value: string;
  tone?: "violet" | "orange" | "rose";
}) {
  const toneClass = {
    violet: "bg-violet-50 text-violet-600",
    orange: "bg-orange-50 text-orange-500",
    rose: "bg-rose-50 text-rose-500",
  }[tone];

  return (
    <div className="flex items-center gap-3 border-violet-100 lg:border-r lg:pr-3 last:border-r-0">
      <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl", toneClass)}>
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-bold text-[#11135a]">{label}</span>
        <span className="block truncate text-xs font-medium text-[#62639a]">{value}</span>
      </span>
    </div>
  );
}
