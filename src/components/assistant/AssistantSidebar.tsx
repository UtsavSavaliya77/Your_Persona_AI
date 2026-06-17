import type { ReactNode } from "react";
import { ArrowRight, HeartPulse, MessageCircle, Mic, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { suggestedCards, type FeelingOption } from "./assistant-page.constants";
import { AssistantMascot, SoftPanel } from "./AssistantShared";

interface AssistantSidebarProps {
  selectedFeeling: FeelingOption;
  assistantCount: number;
  userCount: number;
  onOpenInsights: () => void;
  onOpenNote: () => void;
  onSuggestedPrompt: (prompt: string) => void;
}

export function AssistantSidebar({
  selectedFeeling,
  assistantCount,
  userCount,
  onOpenInsights,
  onOpenNote,
  onSuggestedPrompt,
}: AssistantSidebarProps) {
  return (
    <aside className="space-y-4">
      <SoftPanel className="relative overflow-hidden p-5">
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-bold">Assistant Insights</h2>
              <p className="mt-1 text-sm font-semibold text-[#3e3f7a]">(So Far)</p>
            </div>
            <AssistantMascot className="h-16 w-16 text-3xl" />
          </div>

          <div className="mt-4 space-y-4">
            <InsightRow icon={<MessageCircle className="h-5 w-5" />} title="You've chatted" value={`${assistantCount + userCount} times`} />
            <InsightRow icon={<MessageCircle className="h-5 w-5" />} title="Common topics" value="Focus, Stress, Planning" />
            <InsightRow icon={<HeartPulse className="h-5 w-5" />} title="Top mood" value="Overwhelmed" tone="rose" />
            <InsightRow icon={<Mic className="h-5 w-5" />} title="You're showing up" value="Consistently 💜" tone="green" />
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={onOpenInsights}
            className="mt-5 h-10 w-full rounded-2xl border-violet-200 bg-white text-violet-700 hover:bg-violet-50"
          >
            View full insights
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </SoftPanel>

      <SoftPanel className="p-5">
        <h2 className="font-serif text-xl font-bold">Today&apos;s Check-in</h2>
        <p className="mt-1 text-sm font-semibold text-[#62639a]">You said you feel:</p>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-2xl">
            {selectedFeeling.emoji}
          </div>
          <p className="font-bold text-[#11135a]">{selectedFeeling.label}</p>
        </div>
        <p className="mt-4 text-sm font-medium leading-6 text-[#3e3f7a]">
          Keep going, Utsav. Small steps matter.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={onOpenNote}
          className="mt-4 h-10 rounded-2xl border-violet-200 bg-white px-5 text-violet-700 hover:bg-violet-50"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add a note
        </Button>
      </SoftPanel>

      <SoftPanel className="p-5">
        <h2 className="font-serif text-xl font-bold">Suggested for You</h2>
        <div className="mt-4 space-y-3">
          {suggestedCards.map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => onSuggestedPrompt(card.prompt)}
              className="flex w-full items-center gap-3 rounded-2xl border border-violet-100 bg-white p-3 text-left transition hover:border-violet-200 hover:bg-violet-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-violet-600">
                {card.icon}
              </span>
              <span>
                <span className="block text-sm font-bold text-[#11135a]">{card.title}</span>
                <span className="block text-xs font-medium text-[#62639a]">{card.subtitle}</span>
              </span>
            </button>
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => onSuggestedPrompt("Show me more suggested wellbeing and productivity activities.")}
          className="mt-4 h-10 w-full rounded-2xl border-violet-200 bg-white text-violet-700 hover:bg-violet-50"
        >
          Explore more
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </SoftPanel>

      <div className="relative overflow-hidden rounded-[24px] border border-orange-100 bg-gradient-to-br from-violet-50 to-violet-300 p-5 shadow-[0_18px_50px_rgba(88,60,180,0.06)]">
        <h2 className="font-serif text-xl font-bold text-orange-700">Tip for today 💡</h2>
        <p className="mt-3 max-w-[210px] text-sm font-semibold leading-6 text-[#3e3f7a]">
          You don&apos;t have to do it all. Just do what you can, with what you have.
        </p>
        <div className="absolute bottom-4 right-5 text-4xl">💞</div>
      </div>
    </aside>
  );
}

function InsightRow({
  icon,
  title,
  value,
  tone = "violet",
}: {
  icon: ReactNode;
  title: string;
  value: string;
  tone?: "violet" | "rose" | "green";
}) {
  const toneClass = {
    violet: "bg-violet-50 text-violet-600",
    rose: "bg-rose-50 text-rose-500",
    green: "bg-emerald-50 text-emerald-500",
  }[tone];

  return (
    <div className="flex items-center gap-3">
      <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl", toneClass)}>{icon}</span>
      <div>
        <p className="text-xs font-bold text-[#62639a]">{title}</p>
        <p className="text-sm font-bold text-[#11135a]">{value}</p>
      </div>
    </div>
  );
}
