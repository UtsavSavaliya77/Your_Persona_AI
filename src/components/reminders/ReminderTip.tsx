import { X } from "lucide-react";

interface ReminderTipProps {
  visible: boolean;
  onDismiss: () => void;
}

export function ReminderTip({ visible, onDismiss }: ReminderTipProps) {
  if (!visible) return null;

  return (
    <div className="flex flex-col gap-4 rounded-[22px] border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-purple-50 px-4 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-violet-500/20 dark:from-white/10 dark:via-white/[0.06] dark:to-violet-500/10">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-100 text-2xl dark:bg-violet-500/20">
          👻
        </div>
        <p className="text-sm font-bold leading-6 text-[#242060] dark:text-violet-50">
          Tip: Organize reminders by category and set smart repeats to stay consistent effortlessly.
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="self-end rounded-full p-2 text-violet-700 hover:bg-white sm:self-auto dark:text-violet-100 dark:hover:bg-white/10"
        aria-label="Dismiss tip"
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}
