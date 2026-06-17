"use client";

import { MessageCircleQuestion } from "lucide-react";

import { PreferenceSelector } from "@/components/onboarding/PreferenceSelector";
import { SoftCard } from "@/components/layout/PersonaUI";

interface QuestionCardProps {
  index: number;
  question: {
    id: string;
    question: string;
    inputType: "single-select" | "multi-select";
    options: readonly string[];
  };
  value?: string | string[];
  onAnswer: (questionId: string, value: string | string[]) => void;
}

export function QuestionCard({
  index,
  question,
  value,
  onAnswer,
}: QuestionCardProps) {
  return (
    <SoftCard className="p-4 sm:p-5">
      <div className="flex gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
          <MessageCircleQuestion className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-violet-600">
            Question {index + 1}
          </p>

          <h3 className="mt-1 font-serif text-xl font-bold leading-7 text-[#11135a]">
            {question.question}
          </h3>

          <div className="mt-4">
            <PreferenceSelector
              options={question.options}
              value={value}
              type={question.inputType}
              onChange={(selectedValue) => onAnswer(question.id, selectedValue)}
            />
          </div>
        </div>
      </div>
    </SoftCard>
  );
}

export default QuestionCard;