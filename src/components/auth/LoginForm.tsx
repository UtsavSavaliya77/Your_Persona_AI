"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowRight,
    Eye,
    Lock,
    Mail,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthIllustration } from "@/components/auth/AuthIllustration";
import { SocialLoginButtons } from "@/components/auth/SocialLoginButtons";
import { PersonaLogo, SoftCard } from "@/components/layout/PersonaUI";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useUserStore } from "@/store/useUserStore";

export function LoginForm() {
    const router = useRouter();
    const { loginMock } = useUserStore();

    const [emailOrPhone, setEmailOrPhone] = useState("utsav@example.com");
    const [password, setPassword] = useState("password123");
    const [rememberMe, setRememberMe] = useState(true);
    const [error, setError] = useState("");
    const [mockNotice, setMockNotice] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const cleanEmailOrPhone = emailOrPhone.trim();

        if (!cleanEmailOrPhone) {
            setError("Please enter your email or phone number.");
            return;
        }

        if (!password.trim()) {
            setError("Please enter a mock password.");
            return;
        }

        setError("");
        loginMock(cleanEmailOrPhone);
        router.push("/dashboard");
    }

    return (
        <main className="grid min-h-screen bg-[#fbfaff] text-[#11135a] transition-colors dark:bg-background dark:text-foreground lg:grid-cols-2">
            <AuthIllustration mode="login" />

            <section className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
                <div className="w-full max-w-xl">
                    <div className="mb-8 flex items-center justify-between gap-3 lg:justify-end">
                        <div className="lg:hidden">
                            <PersonaLogo />
                        </div>

                        <p className="text-sm font-medium text-[#62639a]">
                            Don&apos;t have an account?{" "}
                            <Link href="/auth/signup" className="font-semibold text-violet-600">
                                Get Started
                            </Link>
                        </p>
                        <ThemeToggle />
                    </div>

                    <SoftCard className="p-6 sm:p-8">
                        <div className="mb-7">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-violet-100 text-violet-600">
                                <Sparkles className="h-7 w-7" />
                            </div>

                            <h1 className="font-serif text-4xl font-bold tracking-tight">
                                Log in to Your Persona
                            </h1>
                            <p className="mt-2 text-[#62639a]">
                                Pick up where you left off and stay on track.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold">
                                    Email or Phone
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" />
                                    <Input
                                        value={emailOrPhone}
                                        onChange={(event) => setEmailOrPhone(event.target.value)}
                                        className="h-13 rounded-2xl border-violet-100 bg-white pl-12"
                                        placeholder="Enter your email or phone number"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" />
                                    <Input
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        type="password"
                                        className="h-13 rounded-2xl border-violet-100 bg-white px-12"
                                        placeholder="Enter your password"
                                    />
                                    <Eye className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7778a8]" />
                                </div>
                                <p className="mt-2 text-xs text-[#7778a8]">
                                    Password is only checked locally for demo UI. It is not saved.
                                </p>
                            </div>

                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-[#62639a]">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(event) => setRememberMe(event.target.checked)}
                                        className="h-4 w-4 accent-violet-600"
                                    />
                                    Remember me
                                </label>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setMockNotice(
                                            "Mock reset link generated locally. No email or backend request was sent.",
                                        )
                                    }
                                    className="text-left text-sm font-semibold text-violet-600 sm:text-right"
                                >
                                    Forgot password?
                                </button>
                            </div>

                            {error ? (
                                <div className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                                    {error}
                                </div>
                            ) : null}

                            {mockNotice ? (
                                <div className="rounded-2xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm font-medium text-violet-700">
                                    {mockNotice}
                                </div>
                            ) : null}

                            <Button
                                type="submit"
                                className="h-13 w-full rounded-2xl bg-violet-600 text-base shadow-lg shadow-violet-200 hover:bg-violet-700"
                            >
                                Log In
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </form>

                        <div className="my-7 flex items-center gap-4">
                            <div className="h-px flex-1 bg-violet-100" />
                            <span className="text-xs font-medium text-[#7778a8]">
                                or continue with
                            </span>
                            <div className="h-px flex-1 bg-violet-100" />
                        </div>

                        <SocialLoginButtons mode="login" />

                        <div className="mt-7 rounded-3xl bg-gradient-to-r from-violet-50 to-pink-50 p-4">
                            <div className="flex gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-violet-600">
                                    <ShieldCheck className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-semibold">Your privacy & data are protected.</p>
                                    <p className="mt-1 text-sm leading-6 text-[#62639a]">
                                        This mock flow uses Zustand/localStorage only. No server
                                        session or token is created.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </SoftCard>
                </div>
            </section>
        </main>
    );
}