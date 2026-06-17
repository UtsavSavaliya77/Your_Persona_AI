import type { ChangeEvent, KeyboardEventHandler } from "react";
import { Mic, Send } from "lucide-react";

import { UserAvatar } from "@/components/layout/UserAvatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types/chat.types";
import { promptChips } from "./assistant-page.constants";
import { timeLabel } from "./assistant-page.utils";
import { AssistantMascot } from "./AssistantShared";

interface AssistantChatPanelProps {
  messages: ChatMessage[];
  isTyping: boolean;
  inputValue: string;
  voiceActive: boolean;
  onInputChange: (value: string) => void;
  onInputKeyDown: KeyboardEventHandler<HTMLInputElement>;
  onSend: () => void;
  onPromptClick: (prompt: string) => void;
  onToggleVoice: () => void;
  onResetChat: () => void;
}

export function AssistantChatPanel({
  messages,
  isTyping,
  inputValue,
  voiceActive,
  onInputChange,
  onInputKeyDown,
  onSend,
  onPromptClick,
  onToggleVoice,
  onResetChat,
}: AssistantChatPanelProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onInputChange(event.target.value);
  }

  return (
    <section className="rounded-[24px] border border-violet-100 bg-white/90 p-4 shadow-[0_18px_50px_rgba(88,60,180,0.07)] backdrop-blur-xl">
      <div className="flex h-[520px] flex-col">
        <div className="flex-1 space-y-5 overflow-y-auto pr-1">
          {messages.length ? (
            messages.map((message) => <MessageBubble key={message.id} message={message} />)
          ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-[22px] border border-dashed border-violet-200 bg-violet-50/50 p-6 text-center">
              <AssistantMascot className="mb-3 h-16 w-16 text-3xl" />
              <p className="font-serif text-2xl font-bold">No conversation yet</p>
              <p className="mt-2 max-w-md text-sm leading-6 text-[#62639a]">
                Start by sharing how you feel, asking for a plan, or choosing one of the gentle prompt buttons.
              </p>
              <Button
                type="button"
                onClick={onResetChat}
                className="mt-4 rounded-2xl bg-violet-600 hover:bg-violet-700"
              >
                Restore demo chat
              </Button>
            </div>
          )}

          {isTyping ? (
            <div className="inline-flex rounded-3xl bg-violet-50 px-5 py-3 text-sm font-semibold text-violet-700">
              Persona is typing...
            </div>
          ) : null}
        </div>

        <div className="pt-4">
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            {promptChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => onPromptClick(chip.prompt)}
                className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-xs font-semibold text-violet-700 shadow-sm transition hover:border-violet-200 hover:bg-violet-50"
              >
                <span className="text-emerald-500">{chip.icon}</span>
                {chip.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-violet-100 bg-white px-4 py-3 shadow-sm">
            <Input
              value={inputValue}
              onChange={handleChange}
              onKeyDown={onInputKeyDown}
              placeholder="Type your message..."
              className="h-10 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
            />
            <button
              type="button"
              onClick={onToggleVoice}
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition",
                voiceActive ? "bg-rose-100 text-rose-600" : "bg-white text-violet-700 hover:bg-violet-50",
              )}
              aria-label={voiceActive ? "Stop voice mode" : "Start voice mode"}
            >
              <Mic className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onSend}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
              aria-label="Send message"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex items-start gap-3", isUser ? "justify-end" : "justify-start")}>
      {!isUser ? <AssistantMascot className="h-11 w-11 shrink-0 text-xl" /> : null}

      <div className={cn("max-w-[78%]", isUser && "order-first")}>
        <div
          className={cn(
            "rounded-[18px] px-5 py-3 text-sm font-medium leading-6 shadow-sm",
            isUser
              ? "bg-violet-100 text-[#3e3f7a]"
              : "bg-gradient-to-br from-violet-50 to-fuchsia-50 text-[#2f306b]",
          )}
        >
          <p className="whitespace-pre-line">{message.content}</p>
        </div>
        <div className={cn("mt-2 flex items-center gap-2 text-[11px] font-medium text-[#7778a8]", isUser && "justify-end")}>
          <span>{timeLabel(message.createdAt)}</span>
          {isUser ? <span className="text-violet-500">✓✓</span> : null}
        </div>
      </div>

      {isUser ? <UserAvatar size="sm" /> : null}
    </div>
  );
}
