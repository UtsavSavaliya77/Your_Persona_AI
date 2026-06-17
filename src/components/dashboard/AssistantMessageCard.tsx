"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AssistantBlob,
  HumanIllustration,
  MiniBadge,
  SoftCard,
} from "@/components/layout/PersonaUI";
import { useUserStore } from "@/store/useUserStore";

export function AssistantMessageCard() {
  const { user } = useUserStore();

  const name = user?.name || "Utsav";

  return (
    <SoftCard className="overflow-hidden bg-gradient-to-br from-violet-50 via-white to-pink-50">
      <div className="grid items-center gap-5 md:grid-cols-[1fr_220px]">
        <div>
          <div className="flex items-center gap-3">
            <AssistantBlob className="h-14 w-14 text-2xl" />
            <div>
              <MiniBadge>Assistant Message</MiniBadge>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#11135a]">
                You&apos;re doing great, {name} 💜
              </h2>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-[#62639a]">
            Aaj ka main focus simple rakho: 11 baje client meeting, lunch ke
            baad design focus block, aur evening me family task. Main yahan hoon
            to gently keep you on track.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="rounded-2xl bg-violet-600 hover:bg-violet-700"
            >
              <Link href="/chat">
                Open Chat
                <MessageCircle className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="rounded-2xl border-violet-200 bg-white"
            >
              <Link href="/voice-mode">
                Try Voice Mock
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative hidden md:block">
          <HumanIllustration className="min-h-[230px]" />
          <div className="absolute right-4 top-4 rounded-2xl bg-white/85 px-3 py-2 text-xs font-bold text-violet-600 shadow-sm">
            <Sparkles className="mr-1 inline h-3.5 w-3.5" />
            Active
          </div>
        </div>
      </div>
    </SoftCard>
  );
}