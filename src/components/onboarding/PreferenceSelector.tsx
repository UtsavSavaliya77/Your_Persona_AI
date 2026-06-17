"use client";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

interface PreferenceSelectorProps {
  options: readonly string[];
  value?: string | string[];
  type: "single-select" | "multi-select";
  onChange: (value: string | string[]) => void;
}

export function PreferenceSelector({
  options,
  value,
  type,
  onChange,
}: PreferenceSelectorProps) {
  function isSelected(option: string) {
    if (Array.isArray(value)) {
      return value.includes(option);
    }

    return value === option;
  }

  function handleSelect(option: string) {
    if (type === "single-select") {
      onChange(option);
      return;
    }

    const currentValue = Array.isArray(value) ? value : [];

    if (currentValue.includes(option)) {
      onChange(currentValue.filter((item) => item !== option));
      return;
    }

    onChange([...currentValue, option]);
  }

  return (
    <div className="flex flex-wrap gap-3">
      {options.map((option) => {
        const selected = isSelected(option);

        return (
          <button
            key={option}
            type="button"
            onClick={() => handleSelect(option)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-2xl border px-4 py-2 text-left text-sm font-semibold transition-all",
              selected
                ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-200"
                : "border-violet-100 bg-white text-[#4f5086] hover:border-violet-200 hover:bg-violet-50",
            )}
          >
            {selected ? <Check className="h-4 w-4" /> : null}
            {option}
          </button>
        );
      })}
    </div>
  );
}