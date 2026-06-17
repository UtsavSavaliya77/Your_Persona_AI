import { Mic } from "lucide-react";

import { cn } from "@/lib/utils";
import { feelingOptions, quickActions, type FeelingId } from "./assistant-page.constants";
import { SoftPanel, WaveBars } from "./AssistantShared";

interface AssistantActionPanelsProps {
  selectedFeeling: FeelingId;
  voiceActive: boolean;
  toast: string;
  onToggleVoice: () => void;
  onSelectFeeling: (feeling: (typeof feelingOptions)[number]) => void;
  onQuickAction: (prompt: string) => void;
}

export function AssistantActionPanels({
  selectedFeeling,
  voiceActive,
  toast,
  onToggleVoice,
  onSelectFeeling,
  onQuickAction,
}: AssistantActionPanelsProps) {
  return (
    <section className="grid gap-4 lg:grid-cols-[1fr]">
      <SoftPanel className="p-5">
        <h2 className="font-serif text-lg font-bold">Voice Mode</h2>
        <div className="mt-4 flex items-center justify-center gap-4 text-violet-400">
          <WaveBars />
          <button
            type="button"
            onClick={onToggleVoice}
            className={cn(
              "flex h-20 w-20 items-center justify-center rounded-full text-white shadow-[0_18px_35px_rgba(99,71,220,0.35)] transition",
              voiceActive ? "bg-rose-500" : "bg-violet-600 hover:bg-violet-700",
            )}
          >
            <Mic className="h-9 w-9" />
          </button>
          <WaveBars />
        </div>
        <p className="mt-2 text-center text-xs font-medium text-[#62639a]">Tap to speak</p>
        <p className="mt-2 text-center text-sm font-bold text-[#11135a]">
          {voiceActive ? "I'm listening..." : "Ready to listen"}
        </p>
      </SoftPanel>

      <SoftPanel className="p-5">
        <h2 className="font-serif text-lg font-bold">How are you feeling now?</h2>
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-5 gap-2">
          {feelingOptions.map((feeling) => (
            <button
              key={feeling.id}
              type="button"
              onClick={() => onSelectFeeling(feeling)}
              className={cn(
                "rounded-2xl border px-2 py-3 text-center transition hover:border-violet-300 hover:bg-violet-50",
                selectedFeeling === feeling.id
                  ? "border-violet-500 bg-violet-50 shadow-[0_8px_22px_rgba(99,71,220,0.18)]"
                  : "border-violet-100 bg-white",
              )}
            >
              <span className="block text-2xl">{feeling.emoji}</span>
              <span className="mt-1 block text-[11px] font-semibold text-[#3e3f7a]">{feeling.label}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-700">
          {toast}
        </div>
      </SoftPanel>

      <SoftPanel className="p-5">
        <h2 className="font-serif text-lg font-bold">Quick Actions</h2>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => onQuickAction(action.prompt)}
              className="flex items-center gap-2 rounded-2xl border border-violet-100 bg-white px-3 py-3 text-left text-xs font-semibold text-[#3e3f7a] transition hover:border-violet-200 hover:bg-violet-50"
            >
              <span className="text-violet-600">{action.icon}</span>
              {action.label}
            </button>
          ))}
        </div>
      </SoftPanel>
    </section>
  );
}
