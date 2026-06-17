"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { OnboardingShell } from "@/components/onboarding/OnboardingShell";
import { OnboardingSummary } from "@/components/onboarding/OnboardingSummary";
import { QuestionCard } from "@/components/onboarding/QuestionCard";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { onboardingQuestions } from "@/data/onboardingQuestions";
import { ROUTES } from "@/constants/routes";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { useUserStore } from "@/store/useUserStore";

interface OnboardingScreenProps {
  day: 1 | 2 | 3 | 4;
}

export function OnboardingScreen({ day }: OnboardingScreenProps) {
  const router = useRouter();

  const {
    answers,
    saveAnswer,
    completeDay,
    completeOnboarding,
    resetOnboarding,
  } = useOnboardingStore();

  const { completeOnboarding: completeUserOnboarding } = useUserStore();

  const dayData = onboardingQuestions.find((item) => item.day === day);

  const answeredCount = useMemo(() => {
    if (!dayData) return 0;

    return dayData.questions.filter((question) => {
      const answer = answers[question.id];

      if (Array.isArray(answer)) {
        return answer.length > 0;
      }

      return Boolean(answer);
    }).length;
  }, [answers, dayData]);

  if (!dayData) {
    return null;
  }

  const progressValue = Math.round(
    (answeredCount / dayData.questions.length) * 100,
  );

  const canContinue = answeredCount === dayData.questions.length;

  function handleContinue() {
    if (!canContinue) return;

    completeDay(day);

    if (day < 4) {
      router.push(`/onboarding/day-${day + 1}`);
      return;
    }

    completeOnboarding();
    completeUserOnboarding();
    router.push(ROUTES.APP.DASHBOARD);
  }

  return (
    <OnboardingShell
      currentDay={day}
      title={dayData.title}
      subtitle={dayData.subtitle}
      description="Answer a few quick questions so your Persona can understand your real life rhythm."
      aside={<OnboardingSummary currentDay={day} />}
    >
      <div className="space-y-5">
        <SoftCard>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <MiniBadge>Day {day}</MiniBadge>
                <MiniBadge tone={canContinue ? "green" : "orange"}>
                  {answeredCount}/{dayData.questions.length} answered
                </MiniBadge>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-bold text-[#11135a]">
                {dayData.subtitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#62639a]">
                Select the options that feel closest to your actual routine.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={resetOnboarding}
              className="rounded-2xl border-violet-200 bg-white"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#62639a]">
              <span>Progress</span>
              <span>{progressValue}%</span>
            </div>
            <Progress value={progressValue} className="h-3" />
          </div>
        </SoftCard>

        <div className="space-y-4">
          {dayData.questions.map((question, index) => (
            <QuestionCard
              key={question.id}
              index={index}
              question={question}
              value={answers[question.id]}
              onAnswer={saveAnswer}
            />
          ))}
        </div>

        <SoftCard>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              asChild
              variant="outline"
              className="rounded-2xl border-violet-200 bg-white"
            >
              <Link href={day === 1 ? "/onboarding" : `/onboarding/day-${day - 1}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                {day === 1 ? "Overview" : "Previous Day"}
              </Link>
            </Button>

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              {!canContinue ? (
                <p className="text-sm font-medium text-[#62639a]">
                  Answer all questions to continue.
                </p>
              ) : (
                <p className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" />
                  Ready to continue
                </p>
              )}

              <Button
                type="button"
                disabled={!canContinue}
                onClick={handleContinue}
                className="rounded-2xl bg-violet-600 px-6 shadow-lg shadow-violet-200 hover:bg-violet-700"
              >
                {day < 4 ? "Continue" : "Finish Training"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </SoftCard>
      </div>
    </OnboardingShell>
  );
}