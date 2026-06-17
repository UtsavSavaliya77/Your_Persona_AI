import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SoftPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[24px] border border-violet-100 bg-white/90 shadow-[0_18px_50px_rgba(88,60,180,0.06)] backdrop-blur-xl", className)}>
      {children}
    </div>
  );
}

export function AssistantMascot({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 via-fuchsia-50 to-pink-100 shadow-sm", className)}>
      <span aria-hidden>☁️</span>
    </div>
  );
}

export function WaveBars() {
  return (
    <div className="flex h-10 items-center gap-1">
      {[12, 20, 30, 38, 24, 16, 28].map((height, index) => (
        <span key={`${height}-${index}`} className="w-1 rounded-full bg-violet-300" style={{ height }} />
      ))}
    </div>
  );
}
