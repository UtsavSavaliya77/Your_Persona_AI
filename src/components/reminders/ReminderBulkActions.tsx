import { Check, Clock3, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ReminderBulkActionsProps {
  selectedCount: number;
  onComplete: () => void;
  onSnooze: () => void;
  onDelete: () => void;
  onClear: () => void;
}

export function ReminderBulkActions({
  selectedCount,
  onComplete,
  onSnooze,
  onDelete,
  onClear,
}: ReminderBulkActionsProps) {
  if (!selectedCount) return null;

  return (
    <div className="flex flex-col gap-3 rounded-[22px] border border-violet-100 bg-white px-4 py-3 shadow-[0_14px_45px_rgba(88,60,180,0.08)] md:flex-row md:items-center md:justify-between dark:border-violet-500/20 dark:bg-white/10 dark:shadow-[0_14px_45px_rgba(0,0,0,0.24)]">
      <p className="text-sm font-bold text-[#11135a] dark:text-violet-50">
        {selectedCount} selected
      </p>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" onClick={onComplete} className="rounded-xl bg-emerald-500 text-white hover:bg-emerald-600">
          <Check className="mr-1 h-4 w-4" />
          Complete
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={onSnooze} className="rounded-xl border-violet-100 dark:border-violet-500/25 dark:bg-white/10">
          <Clock3 className="mr-1 h-4 w-4" />
          Snooze
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={onDelete} className="rounded-xl border-rose-100 text-rose-600 hover:bg-rose-50 dark:border-rose-400/30 dark:bg-white/10 dark:text-rose-300 dark:hover:bg-rose-500/10">
          <Trash2 className="mr-1 h-4 w-4" />
          Delete
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onClear} className="rounded-xl dark:text-violet-100">
          Clear
        </Button>
      </div>
    </div>
  );
}
