"use client";

import Link from "next/link";
import { Bell, Menu, Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/store/useUIStore";
import { UserAvatar } from "@/components/layout/UserAvatar";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useRouter } from "next/navigation";

export function AppHeader() {
  const { openMobileNav } = useUIStore();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const toggleDropdown = () => {
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const router = useRouter();

  const handleProfile = () => {
    router.push("/settings");
    toggleDropdown();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.push("/");
  };

  return (
    <header className="sticky top-0 z-30 w-full max-w-full border-b border-violet-100/70 bg-white/75 backdrop-blur-xl transition-colors dark:border-violet-500/20 dark:bg-[#16172b]/80">
      <div className="flex h-16 min-w-0 items-center justify-between px-4 sm:px-6 xl:px-8">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="xl:hidden"
          onClick={openMobileNav}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="ml-auto flex items-center gap-3">
          <ThemeToggle />
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <Link href="/assistant" aria-label="Search or ask assistant">
              <Search className="h-5 w-5 text-[#11135a] dark:text-violet-50" />
            </Link>
          </Button>

          <Button
            asChild
            variant="ghost"
            size="icon"
            className="relative rounded-full"
          >
            <Link href="/reminders" aria-label="Open reminders">
              <Bell className="h-5 w-5 text-[#11135a] dark:text-violet-50" />
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500" />
            </Link>
          </Button>

          {/* <Link href="/" aria-label="Open settings">
            
          </Link> */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className="flex items-center justify-center w-9 h-9"
            >
              <UserAvatar size="md" />
            </button>
            {/* Dropdown */}
            <div
              className={`absolute right-0 top-full mt-2 w-44 bg-white border rounded-lg shadow-lg z-[9999] transition-all duration-200 ${open ? "opacity-100 visible" : "opacity-0 invisible"
                }`}
            >
              {/* Profile Option */}
              {/* Profile Option */}
              <button
                onClick={handleProfile}
                className="w-full text-left px-4 py-2 hover:bg-gray-100/10 rounded-t-lg"
              >
                Profile
              </button>

              <div className="h-px bg-gray-200" />

              {/* Logout Option */}
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100/10 rounded-b-lg"
              >
                Logout
              </button>

            </div>
          </div>
        </div>
      </div>
    </header>
  );
}