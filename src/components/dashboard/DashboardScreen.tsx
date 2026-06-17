"use client";

import { PageContainer } from "@/components/layout/PageContainer";
import { AssistantMessageCard } from "@/components/dashboard/AssistantMessageCard";
import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { IntegrationStatusCard } from "@/components/dashboard/IntegrationStatusCard";
import { MoodCheckCard } from "@/components/dashboard/MoodCheckCard";
import { PriorityTasks } from "@/components/dashboard/PriorityTasks";
import { QuickAddTask } from "@/components/dashboard/QuickAddTask";
import { TodayPlanCard } from "@/components/dashboard/TodayPlanCard";
import { UpcomingReminders } from "@/components/dashboard/UpcomingReminders";

export function DashboardScreen() {
  return (
    <PageContainer>
      <div className="space-y-5">
        <DashboardHero />
        <DashboardStats />

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
          <TodayPlanCard />

          <div className="space-y-5">
            <AssistantMessageCard />
            <QuickAddTask />
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-3">
          <UpcomingReminders />
          <PriorityTasks />
          <MoodCheckCard />
        </div>

        <div>
          <IntegrationStatusCard />
        </div>
      </div>
    </PageContainer>
  );
}

export default DashboardScreen;