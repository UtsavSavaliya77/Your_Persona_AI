interface ReminderNoticeProps {
  notice: string;
}

export function ReminderNotice({ notice }: ReminderNoticeProps) {
  if (!notice) return null;

  return (
    <div className="rounded-2xl border border-violet-100 bg-white px-4 py-3 text-sm font-bold text-violet-700 shadow-sm dark:border-violet-500/20 dark:bg-white/10 dark:text-violet-100">
      {notice}
    </div>
  );
}
