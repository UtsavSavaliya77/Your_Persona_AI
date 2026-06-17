import { CheckCircle2, Heart, ShieldCheck, Sparkles, Users } from "lucide-react";

import {
  HumanIllustration,
  PersonaLogo,
  SoftCard,
} from "@/components/layout/PersonaUI";

import type { Gender } from "@/types/user.types";
import { UserAvatar } from "@/components/layout/UserAvatar";

interface AuthIllustrationProps {
    mode: "login" | "signup";
    selectedGender?: Gender;
  }

export function AuthIllustration({ mode, selectedGender }: AuthIllustrationProps) {
  const isLogin = mode === "login";

  return (
    <section className="relative hidden min-h-screen overflow-hidden border-r border-violet-100 bg-gradient-to-br from-white via-violet-50/50 to-pink-50/60 p-8 lg:block xl:p-12">
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 right-0 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />

      <div className="relative z-10">
        <PersonaLogo />

        <div className="mt-16 max-w-xl">
          <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-[#11135a] xl:text-6xl">
            {isLogin ? (
              <>
                Welcome back,
                <br />
                Utsav ✨
              </>
            ) : (
              <>
                Let&apos;s personalize
                <br />
                Your Persona{" "}
                <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
                  for you.
                </span>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-md text-base leading-8 text-[#62639a] xl:text-lg">
            {isLogin
              ? "Continue your journey to a more mindful, organized, and balanced life."
              : "Create your account to get a personalized assistant that understands your routine, adapts to your life, and grows with you."}
          </p>
        </div>

        <div className="relative mt-10">
          {!isLogin ? (
            <div className="absolute left-0 top-6 z-20 space-y-4">
              {[
                {
                  icon: Sparkles,
                  title: "Personalized for you",
                  desc: "Tailored to your goals, habits, and preferences.",
                },
                {
                  icon: ShieldCheck,
                  title: "Private & secure",
                  desc: "Your data is protected and never shared.",
                },
                {
                  icon: Heart,
                  title: "Always learning",
                  desc: "Gets better over time to support you effortlessly.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <SoftCard key={item.title} className="w-64 p-4">
                    <div className="flex gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#11135a]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#62639a]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </SoftCard>
                );
              })}
            </div>
          ) : null}

<HumanIllustration
  gender={selectedGender}
  className="min-h-[430px]"
/>
        </div>

        <SoftCard className="mt-8 max-w-2xl p-5">
          <div className="flex items-center gap-4">
          <UserAvatar size="xl" />
            <div>
              <p className="font-serif text-lg font-semibold italic leading-7 text-[#11135a]">
                “Your Persona feels like having someone who truly knows me and
                gently keeps my life on track.”
              </p>
              <p className="mt-2 text-sm text-[#62639a]">
                — Utsav R., Product Manager{" "}
                <span className="ml-2 text-amber-400">★★★★★</span>
              </p>
            </div>
          </div>
        </SoftCard>

        {isLogin ? (
          <div className="mt-8 grid max-w-xl grid-cols-3 gap-4">
            {[
              {
                icon: CheckCircle2,
                label: "Daily plan",
              },
              {
                icon: Users,
                label: "Family care",
              },
              {
                icon: ShieldCheck,
                label: "Private",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-3xl border border-violet-100 bg-white/70 p-4 text-center shadow-sm"
                >
                  <Icon className="mx-auto h-6 w-6 text-violet-600" />
                  <p className="mt-2 text-sm font-semibold text-[#11135a]">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}