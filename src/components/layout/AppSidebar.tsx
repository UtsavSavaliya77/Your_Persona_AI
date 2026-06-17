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
    ChevronDown,
    MessageCircle,
    Mic,
    Settings,
    ShieldCheck,
} from "lucide-react";

import { PersonaLogo } from "./PersonaUI";
import { cn } from "@/lib/utils";
import { UserAvatar } from "@/components/layout/UserAvatar";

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

export function AppSidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[290px] max-w-[290px] overflow-hidden border-r border-violet-100 bg-white/90 shadow-[0_18px_60px_rgba(88,60,180,0.12)] backdrop-blur-xl transition-colors dark:border-violet-500/20 dark:bg-[#16172b]/90 dark:shadow-[0_18px_60px_rgba(0,0,0,0.28)] xl:block">
            <div className="flex h-full flex-col p-4">
                <Link href="/dashboard" className="mb-7 mt-2 block px-2">
                    <PersonaLogo />
                </Link>

                <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const active =
                            pathname === item.href || pathname.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all",
                                    active
                                        ? "bg-violet-100 text-violet-700 shadow-sm dark:bg-violet-500/20 dark:text-violet-100"
                                        : "text-[#54558d] hover:bg-violet-50 hover:text-violet-700 dark:text-violet-200/80 dark:hover:bg-white/10 dark:hover:text-white",
                                )}
                            >
                                <Icon className="h-5 w-5" />
                                {item.title}
                            </Link>
                        );
                    })}
                </nav>

                <div className="space-y-4 border-t border-violet-100 pt-4">
                    <div className="rounded-[24px] bg-gradient-to-br from-violet-50 to-pink-50 dark:from-violet-500/15 dark:to-fuchsia-500/10 p-4 text-center">
                        <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-[22px] bg-violet-100 text-4xl">
                            ☁️
                        </div>
                        <p className="font-semibold text-[#11135a] dark:text-violet-50">You&apos;re doing great!</p>
                        <p className="mt-1 text-xs text-[#696a9e] dark:text-violet-200/70">
                            Building your Persona one step at a time.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-violet-100 p-3 dark:border-violet-500/25">
                        <div className="flex items-center gap-3">
                        <UserAvatar size="lg" />
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-[#11135a] dark:text-violet-50">Utsav</p>
                                <p className="text-xs text-[#68699a] dark:text-violet-200/70">Premium Plan</p>
                            </div>
                            <ChevronDown className="h-4 w-4 text-violet-500" />
                        </div>
                    </div>

                </div>
            </div>
        </aside>
    );
}