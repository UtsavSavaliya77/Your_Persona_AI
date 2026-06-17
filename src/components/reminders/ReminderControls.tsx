import { Clock3, Repeat2, Send, VolumeX } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ReminderChannel } from "@/types/reminder.types";
import { channelOptions } from "./reminder-page.constants";
import { ControlCard, MiniButton } from "./ReminderShared";

interface ReminderControlsProps {
  defaultRepeat: string;
  defaultChannels: ReminderChannel[];
  onSnooze: (value: string) => void;
  onMute: (value: string) => void;
  onRepeatChange: (value: string) => void;
  onToggleChannel: (channel: ReminderChannel) => void;
}

export function ReminderControls({
  defaultRepeat,
  defaultChannels,
  onSnooze,
  onMute,
  onRepeatChange,
  onToggleChannel,
}: ReminderControlsProps) {
  return (
    <div className="grid gap-4 rounded-[26px] border border-violet-100 bg-white p-4 shadow-[0_18px_80px_rgba(88,60,180,0.06)] md:grid-cols-2 xl:grid-cols-4 dark:border-violet-500/20 dark:bg-white/10 dark:shadow-[0_18px_80px_rgba(0,0,0,0.24)]">
      <ControlCard
        icon={<Clock3 className="h-5 w-5" />}
        title="Snooze"
        description="Temporarily pause reminders"
      >
        <div className="flex flex-wrap gap-2">
          {["10 min", "30 min", "1 hour", "Custom"].map((option) => (
            <MiniButton key={option} onClick={() => onSnooze(option)}>{option}</MiniButton>
          ))}
        </div>
      </ControlCard>

      <ControlCard
        icon={<VolumeX className="h-5 w-5" />}
        title="Mute"
        description="Silence selected reminders"
      >
        <div className="flex flex-wrap gap-2">
          {["1 hour", "Until Tomorrow", "Custom"].map((option) => (
            <MiniButton key={option} onClick={() => onMute(option)}>{option}</MiniButton>
          ))}
        </div>
      </ControlCard>

      <ControlCard
        icon={<Repeat2 className="h-5 w-5" />}
        title="Repeat"
        description="Set default repeat"
      >
        <select
          value={defaultRepeat}
          onChange={(event) => onRepeatChange(event.target.value)}
          className="h-10 w-full rounded-xl border border-violet-100 bg-white px-3 text-sm font-bold text-violet-700 outline-none dark:border-violet-500/25 dark:bg-black/30 dark:text-violet-100"
        >
          <option>No Repeat</option>
          <option>Daily</option>
          <option>Weekly Mon</option>
          <option>Weekly Mon, Wed, Fri</option>
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </ControlCard>

      <ControlCard
        icon={<Send className="h-5 w-5" />}
        title="Default Channels"
        description="How you want to be reminded"
      >
        <div className="flex flex-wrap gap-2">
          {channelOptions.map((channel) => (
            <button
              key={channel.value}
              type="button"
              onClick={() => onToggleChannel(channel.value)}
              className={cn(
                "flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-bold transition",
                defaultChannels.includes(channel.value)
                  ? "border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-300/50 dark:bg-violet-500/20 dark:text-violet-100"
                  : "border-violet-100 bg-white text-[#62639a] hover:bg-violet-50 dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-200/70 dark:hover:bg-white/15",
              )}
            >
              {channel.icon}
              {channel.label}
            </button>
          ))}
        </div>
      </ControlCard>
    </div>
  );
}
