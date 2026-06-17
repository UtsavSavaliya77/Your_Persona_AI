"use client";

import { useEffect, useState } from "react";
import { Bell, CalendarDays, Link2, MessageCircle, Mic, PlugZap, RefreshCw, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PageContainer } from "@/components/layout/PageContainer";
import { MiniBadge, PageHeading, SoftCard, StatCard } from "@/components/layout/PersonaUI";
import { mockIntegrations } from "@/data/mockIntegrations";
import type { Integration, IntegrationCategory } from "@/types/integration.types";

const INTEGRATIONS_STORAGE_KEY = "your-persona-integrations";

const categoryIcon: Record<IntegrationCategory, typeof MessageCircle> = {
  messaging: MessageCircle,
  calendar: CalendarDays,
  voice: Mic,
  notifications: Bell,
};

function getTone(status: Integration["status"]) {
  if (status === "mock-connected") return "green" as const;
  if (status === "coming-soon") return "orange" as const;
  if (status === "disabled") return "red" as const;
  return "violet" as const;
}

function getInitialIntegrations(): Integration[] {
  return mockIntegrations.map((item) => ({ ...item })) as Integration[];
}

function safelyReadIntegrations(): Integration[] {
  if (typeof window === "undefined") return getInitialIntegrations();

  try {
    const saved = window.localStorage.getItem(INTEGRATIONS_STORAGE_KEY);
    if (!saved) return getInitialIntegrations();

    const parsed = JSON.parse(saved) as Integration[];
    const savedById = new Map(parsed.map((item) => [item.id, item]));

    return getInitialIntegrations().map((item) => ({
      ...item,
      ...savedById.get(item.id),
    }));
  } catch {
    return getInitialIntegrations();
  }
}

export function IntegrationsScreen() {
  const [items, setItems] = useState<Integration[]>(() => safelyReadIntegrations());
  const [lastAction, setLastAction] = useState("Integration states are saved locally in this browser.");

  useEffect(() => {
    window.localStorage.setItem(INTEGRATIONS_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const connectedCount = items.filter((item) => item.enabled).length;
  const calendarCount = items.filter((item) => item.category === "calendar").length;

  function toggleIntegration(id: string) {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id || item.status === "disabled") return item;
        const enabled = !item.enabled;
        const updatedItem: Integration = {
          ...item,
          enabled,
          status: enabled ? "mock-connected" : "not-connected",
          lastSyncedAt: enabled ? new Date().toISOString() : item.lastSyncedAt,
        };
        setLastAction(`${updatedItem.name} ${enabled ? "connected" : "disconnected"} locally.`);
        return updatedItem;
      }),
    );
  }

  function runProviderAction(item: Integration) {
    if (item.status === "disabled") return;

    if (!item.enabled) {
      toggleIntegration(item.id);
      return;
    }

    setItems((current) =>
      current.map((integration) =>
        integration.id === item.id
          ? {
              ...integration,
              lastSyncedAt: new Date().toISOString(),
            }
          : integration,
      ),
    );
    setLastAction(`${item.name} synced locally at ${new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}.`);
  }

  function resetIntegrations() {
    const resetItems = getInitialIntegrations();
    setItems(resetItems);
    window.localStorage.setItem(INTEGRATIONS_STORAGE_KEY, JSON.stringify(resetItems));
    setLastAction("All integration states were reset locally.");
  }

  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading
          eyebrow="Integrations"
          title="Connect the services Persona can use"
          description="Working local connection cards for WhatsApp, calendars, voice, notifications, and future provider integrations. No OAuth, webhook, or third-party API is connected yet."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<PlugZap />} value={connectedCount} label="Mock connected" hint="Saved locally" />
          <StatCard icon={<CalendarDays />} value={calendarCount} label="Calendar providers" hint="Future OAuth" />
          <StatCard icon={<ShieldCheck />} value="0" label="Real permissions" hint="No API access" />
          <StatCard icon={<RefreshCw />} value="Local" label="Sync mode" hint="Browser storage" />
        </div>

        <SoftCard className="flex flex-col gap-3 bg-gradient-to-r from-violet-50 via-white to-pink-50 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <MiniBadge tone="green">Working frontend state</MiniBadge>
            <p className="mt-2 text-sm font-semibold text-[#11135a]">{lastAction}</p>
          </div>
          <Button type="button" variant="outline" onClick={resetIntegrations} className="rounded-2xl border-violet-200 bg-white">
            <RefreshCw className="mr-2 h-4 w-4" />
            Reset integrations
          </Button>
        </SoftCard>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const Icon = categoryIcon[item.category];
            const disabled = item.status === "disabled";

            return (
              <SoftCard key={item.id} className="flex min-h-[320px] flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-violet-100 text-violet-600">
                    <Icon className="h-7 w-7" />
                  </div>
                  <MiniBadge tone={getTone(item.status)}>{item.status}</MiniBadge>
                </div>

                <h2 className="mt-5 font-serif text-2xl font-bold">{item.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#62639a]">{item.description}</p>

                <div className="mt-5 rounded-3xl border border-violet-100 bg-violet-50/10 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">Implementation note</p>
                  <p className="mt-2 text-sm leading-6 text-[#62639a]">{item.helperText}</p>
                  {item.lastSyncedAt ? (
                    <p className="mt-2 text-xs font-semibold text-violet-700">
                      Last local sync: {new Date(item.lastSyncedAt).toLocaleString("en-IN")}
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">Enable local state</p>
                    <p className="text-xs text-[#62639a]">{item.enabled ? "Saved as connected" : "Saved as disconnected"}</p>
                  </div>
                  <Switch checked={item.enabled} disabled={disabled} onCheckedChange={() => toggleIntegration(item.id)} />
                </div>

                <Button
                  type="button"
                  variant="outline"
                  disabled={disabled}
                  onClick={() => runProviderAction(item)}
                  className="mt-5 rounded-2xl border-violet-200"
                >
                  <Link2 className="mr-2 h-4 w-4" />
                  {item.enabled ? "Sync locally" : item.actionLabel}
                </Button>
              </SoftCard>
            );
          })}
        </div>
      </div>
    </PageContainer>
  );
}

export default IntegrationsScreen;
