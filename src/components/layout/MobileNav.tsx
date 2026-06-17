"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarDays,
  CheckSquare,
  HeartPulse,
  Home,
  Layers3,
  Link2,
  MessageCircle,
  Mic,
  Settings,
  ShieldCheck,
} from "lucide-react";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import { PersonaLogo } from "./PersonaUI";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useUIStore } from "@/store/useUIStore";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Onboarding", href: "/onboarding", icon: Home },
  { title: "Dashboard", href: "/dashboard", icon: Home },
  { title: "Daily Plan", href: "/daily-plan", icon: CalendarDays },
  { title: "Tasks", href: "/tasks", icon: CheckSquare },
  { title: "Reminders", href: "/reminders", icon: Bell },
  { title: "Assistant", href: "/assistant", icon: MessageCircle },
  { title: "Voice Mode", href: "/voice-mode", icon: Mic },
  { title: "Mood Tracker", href: "/mood-tracker", icon: HeartPulse },
  { title: "Insights", href: "/insights", icon: Layers3 },
  { title: "Integrations", href: "/integrations", icon: Link2 },
  { title: "Privacy Center", href: "/privacy-center", icon: ShieldCheck },
  { title: "Settings", href: "/settings", icon: Settings },
];

export function MobileNav() {
  const pathname = usePathname();
  const { mobileNavOpen, closeMobileNav } = useUIStore();

  return (
    <Sheet open={mobileNavOpen} onOpenChange={closeMobileNav}>
      <SheetContent side="left" className="w-[min(310px,calc(100vw-1rem))] max-w-[calc(100vw-1rem)] border-violet-100 bg-white p-0 dark:border-violet-500/20 dark:bg-[#16172b]">
        <div className="flex items-center justify-between p-5">
          <PersonaLogo />
          {/* <ThemeToggle /> */}
        </div>

        <nav className="space-y-1 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileNav}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium",
                  active
                    ? "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-100"
                    : "text-[#54558d] hover:bg-violet-50 dark:text-violet-200/80 dark:hover:bg-white/10",
                )}
              >
                <Icon className="h-5 w-5" />
                {item.title}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}