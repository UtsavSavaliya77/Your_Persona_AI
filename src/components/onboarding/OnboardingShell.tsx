import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";

import { PageContainer } from "@/components/layout/PageContainer";
import {
  AssistantBlob,
  PageHeading,
  SoftCard,
} from "@/components/layout/PersonaUI";
import { OnboardingProgress } from "@/components/onboarding/OnboardingProgress";

interface OnboardingShellProps {
  currentDay: number;
  title: string;
  subtitle: string;
  description?: string;
  children: ReactNode;
  aside?: ReactNode;
}

export function OnboardingShell({
  currentDay,
  title,
  subtitle,
  description,
  children,
  aside,
}: OnboardingShellProps) {
  return (
    <PageContainer>
      <div className="space-y-5">
        <SoftCard className="relative overflow-hidden bg-gradient-to-br from-white via-violet-50 to-pink-50 p-5 sm:p-7">
          <div className="absolute -right-30 -top-30 h-52 w-52 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="absolute -bottom-30 -left-30 h-44 w-44 rounded-full bg-violet-200/40 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-2xl border border-violet-100 bg-white/80 px-4 py-2 text-sm font-semibold text-violet-600">
                <Sparkles className="h-4 w-4" />
                4-day Persona Training
              </div>

              <PageHeading
                eyebrow={`Day ${currentDay}`}
                title={title}
                description={description ?? subtitle}
              />
            </div>

            <div className="flex items-center gap-4 rounded-[28px] border border-violet-100 bg-white/80 p-4">
              <AssistantBlob className="h-16 w-16 text-3xl" />
              <div>
                <p className="font-serif text-xl font-bold text-[#11135a]">
                  I&apos;m learning gently
                </p>
                <p className="mt-1 max-w-xs text-sm leading-6 text-[#62639a]">
                  Your answers stay in local mock state for this prototype.
                </p>
              </div>
            </div>
          </div>
        </SoftCard>

        <OnboardingProgress currentDay={currentDay} />

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div>{children}</div>
          {aside ? <aside>{aside}</aside> : null}
        </div>
      </div>
    </PageContainer>
  );
}