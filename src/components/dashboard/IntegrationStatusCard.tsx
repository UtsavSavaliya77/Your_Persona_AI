"use client";

import Link from "next/link";
import { ArrowRight, Bell, CalendarDays, Link2, MessageCircle, Mic } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MiniBadge, SoftCard } from "@/components/layout/PersonaUI";
import { mockIntegrations } from "@/data/mockIntegrations";

function getIcon(provider: string) {
  if (provider === "whatsapp") return MessageCircle;
  if (provider === "google-calendar") return CalendarDays;
  if (provider === "voice-provider") return Mic;
  if (provider === "push-notifications") return Bell;
  return Link2;
}

export function IntegrationStatusCard() {
  const visibleIntegrations = mockIntegrations.slice(0, 4);

  return (
    <SoftCard className="h-full">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">
            Integration Status
          </h2>
          <p className="mt-2 text-sm text-[#62639a]">
            Visual mock connection states only.
          </p>
        </div>

        <Button
          asChild
          variant="ghost"
          className="rounded-2xl text-violet-600"
        >
          <Link href="/integrations">
            Manage
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-5 flex gap-5 flex-wrap xl:flex-nowrap">
        {visibleIntegrations.map((integration) => {
          const Icon = getIcon(integration.provider);

          return (
            <div
              key={integration.id}
              className="flex items-center xl:w-[100%] w-[100%]  justify-between gap-4 rounded-[24px] border border-violet-100 bg-white/70 p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <p className="font-semibold text-[#11135a]">
                    {integration.name}
                  </p>
                  <p className="text-xs text-[#62639a]">
                    {integration.category}
                  </p>
                </div>
              </div>

              <MiniBadge tone={integration.enabled ? "green" : "orange"}>
                {integration.status}
              </MiniBadge>
            </div>
          );
        })}
      </div>

      <div className="mt-5 rounded-[24px] bg-violet-50 p-4">
        <p className="text-sm font-semibold text-[#11135a]">
          WhatsApp status: Mock Connected
        </p>
        <p className="mt-1 text-xs leading-5 text-[#62639a]">
          No WhatsApp Business API, Twilio, webhook, or real phone verification.
        </p>
      </div>
    </SoftCard>
  );
}