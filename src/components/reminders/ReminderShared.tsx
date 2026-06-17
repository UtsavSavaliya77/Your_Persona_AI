import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function BadgePill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-lg px-3 text-xs font-bold dark:ring-1 dark:ring-white/10",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ActionButton({
  icon,
  label,
  onClick,
  danger,
}: {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold transition hover:bg-violet-50 dark:hover:bg-white/10",
        danger ? "text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/10" : "text-[#3f4078] dark:text-violet-100",
      )}
    >
      {icon}
      {label}
    </button>
  );
}

export function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
}) {
  return (
    <label className="space-y-2 text-xs font-black uppercase tracking-wide text-[#62639a] dark:text-violet-200/70">
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-2xl border border-violet-100 bg-white px-3 text-sm font-bold normal-case tracking-normal text-[#11135a] outline-none transition focus:border-violet-400 dark:border-violet-500/25 dark:bg-black/30 dark:text-violet-50"
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ControlCard({
  icon,
  title,
  description,
  children,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-violet-100/70 bg-white p-4 dark:border-violet-500/20 dark:bg-black/20">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/20 dark:text-violet-100">
          {icon}
        </div>
        <div>
          <h3 className="font-black text-[#11135a] dark:text-violet-50">{title}</h3>
          <p className="mt-1 text-xs font-medium text-[#62639a] dark:text-violet-200/70">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export function MiniButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-9 rounded-xl border border-violet-100 bg-white px-4 text-xs font-bold text-violet-700 transition hover:bg-violet-50 dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100 dark:hover:bg-white/15"
    >
      {children}
    </button>
  );
}

export function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="space-y-2 text-sm font-black text-[#11135a] dark:text-violet-50">
      <span>{label}</span>
      {children}
    </label>
  );
}
