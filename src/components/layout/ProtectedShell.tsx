"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { AppHeader } from "@/components/layout/AppHeader";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileNav } from "@/components/layout/MobileNav";
import { useUIStore } from "@/store/useUIStore";

interface ProtectedShellProps {
  children: ReactNode;
}

const shellRoutes = [
  "/onboarding",
  "/dashboard",
  "/daily-plan",
  "/tasks",
  "/reminders",
  "/assistant",
  "/chat",
  "/voice-mode",
  "/mood-tracker",
  "/insights",
  "/memory",
  "/integrations",
  "/privacy-center",
  "/settings",
];

export function ProtectedShell({ children }: ProtectedShellProps) {
  const pathname = usePathname();
  const theme = useUIStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const shouldUseDark = theme === "dark" || (theme === "system" && mediaQuery.matches);
      root.classList.toggle("dark", shouldUseDark);
      root.style.colorScheme = shouldUseDark ? "dark" : "light";
    };

    applyTheme();
    mediaQuery.addEventListener("change", applyTheme);

    return () => mediaQuery.removeEventListener("change", applyTheme);
  }, [theme]);

  const shouldUseShell = shellRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (!shouldUseShell) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#fbfaff] text-[#11135a] transition-colors dark:bg-background dark:text-foreground">
      <AppSidebar />
      <MobileNav />

      <div className="min-w-0 w-full max-w-full overflow-x-hidden xl:ml-[290px] xl:w-[calc(100%-290px)]">
        <AppHeader />
        {children}
      </div>
    </div>
  );
}
