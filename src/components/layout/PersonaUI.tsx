"use client";

import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useUserStore } from "@/store/useUserStore";
import type { Gender } from "@/types/user.types";

interface SoftCardProps {
  children: ReactNode;
  className?: string;
}

export function SoftCard({ children, className }: SoftCardProps) {
  return (
    <div
      className={cn(
        "min-w-0 max-w-full rounded-[28px] border border-violet-100/80 bg-white/85 p-5 shadow-[0_18px_50px_rgba(88,60,180,0.08)] backdrop-blur-xl transition-colors dark:border-violet-500/20 dark:bg-white/10 dark:shadow-[0_18px_50px_rgba(0,0,0,0.28)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PersonaLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-purple-500 to-fuchsia-400 text-white shadow-lg shadow-violet-200 dark:shadow-black/30">
        <Sparkles className="h-5 w-5" />
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-orange-200" />
      </div>
      <span className="font-serif text-xl font-bold text-[#11135a] dark:text-violet-50">
        Your Persona
      </span>
    </div>
  );
}

export function AssistantBlob({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-24 w-24 items-center justify-center rounded-[40%] bg-gradient-to-br from-violet-100 via-purple-100 to-pink-100 shadow-inner dark:from-violet-500/20 dark:via-purple-500/20 dark:to-pink-500/15",
        className,
      )}
    >
      <span className="text-5xl">☁️</span>
      <span className="absolute -right-2 top-2 text-lg">✨</span>
      <span className="absolute -left-2 bottom-4 text-sm">💜</span>
    </div>
  );
}

interface HumanIllustrationProps {
    className?: string;
    gender?: Gender;
    priority?: boolean;
  }
  
  export function HumanIllustration({
    className,
    gender,
    priority = false,
  }: HumanIllustrationProps) {
    const userGender = useUserStore((state) => state.user?.gender);
  
    const resolvedGender: Gender = gender ?? userGender ?? "female";
  
    const imageSrc =
      resolvedGender === "male"
        ? "/illustrations/male.png"
        : "/illustrations/persona-female.png";
  
    const imageAlt =
      resolvedGender === "male"
        ? "Male persona illustration"
        : "Female persona illustration";
  
    return (
      <div
        className={cn(
          "relative flex w-full items-end justify-center overflow-hidden rounded-[32px]",
          className,
        )}
      >
        <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.14),transparent_65%)]" />
  
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={900}
          height={900}
          priority={priority}
          className="relative h-auto w-full max-w-[440px] object-contain sm:max-w-[500px] lg:max-w-[540px]"
        />
      </div>
    );
  }

export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="min-w-0 max-w-full">
      {eyebrow ? (
        <p className="mb-2 text-sm font-medium text-violet-600 dark:text-violet-300">{eyebrow}</p>
      ) : null}
      <h1 className="font-serif text-3xl font-bold tracking-tight text-[#11135a] dark:text-violet-50 md:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#62639a] dark:text-violet-200/70 md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function StatCard({
  icon,
  value,
  label,
  hint,
}: {
  icon: ReactNode;
  value: string | number;
  label: string;
  hint?: string;
}) {
  return (
    <SoftCard className="flex min-w-0 items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-200">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-3xl font-bold text-[#11135a] dark:text-violet-50">{value}</p>
        <p className="text-sm font-medium text-[#3e3f7a] dark:text-violet-100">{label}</p>
        {hint ? <p className="text-xs text-[#7778a8] dark:text-violet-200/70">{hint}</p> : null}
      </div>
    </SoftCard>
  );
}

export function Pill({
  children,
  active,
  className,
}: {
  children: ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-medium",
        active
          ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-200 dark:border-violet-300 dark:bg-violet-500 dark:shadow-black/20 dark:shadow-black/30"
          : "border-violet-100 bg-white text-[#4f5086] dark:border-violet-500/25 dark:bg-white/10 dark:text-violet-100",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function MiniBadge({
  children,
  tone = "violet",
}: {
  children: ReactNode;
  tone?: "violet" | "green" | "red" | "orange" | "blue";
}) {
  const tones = {
    violet: "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-100",
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-100",
    red: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-100",
    orange: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-100",
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-100",
  };

  return (
    <span
      className={cn(
        "inline-flex rounded-xl px-3 py-1 text-xs font-semibold",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}