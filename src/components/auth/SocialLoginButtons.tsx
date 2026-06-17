"use client";

import { useRouter } from "next/navigation";
import { Apple } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/useUserStore";

interface SocialLoginButtonsProps {
    mode: "login" | "signup";
}

export function SocialLoginButtons({ mode }: SocialLoginButtonsProps) {
    const router = useRouter();
    const { loginMock, signupMock } = useUserStore();

    function handleGoogleMock() {
        if (mode === "signup") {
            signupMock({
                name: "Utsav",
                email: "utsav@example.com",
                phone: "+91 99999 99999",
                gender: "male",
                preferredLanguage: "Hinglish",
                timezone: "Asia/Kolkata",
                workType: "Founder / Creator",
                assistantTone: "Friendly & Warm",
                voicePreference: "Calm Male Voice",
                notificationPreference: "Gentle reminders",
            });

            router.push("/onboarding");
            return;
        }

        loginMock("utsav@example.com");
        router.push("/dashboard");
    }

    function handleAppleMock() {
        if (mode === "signup") {
            signupMock({
                name: "Utsav",
                email: "utsav@example.com",
                phone: "+91 99999 99999",
                gender: "male",
                preferredLanguage: "Hinglish",
                timezone: "Asia/Kolkata",
                workType: "Founder / Creator",
                assistantTone: "Friendly & Warm",
                voicePreference: "Calm Male Voice",
                notificationPreference: "Gentle reminders",
            });

            router.push("/onboarding");
            return;
        }

        loginMock("utsav.apple@example.com");
        router.push("/dashboard");
    }

    return (
        <div className="space-y-3">
            <Button
                type="button"
                variant="outline"
                onClick={handleGoogleMock}
                className="h-12 w-full rounded-2xl border-violet-200 bg-white/80 text-[#11135a] hover:bg-violet-50"
            >
                <span className="mr-3 text-xl font-bold text-red-500">G</span>
                Continue with Google
            </Button>

            <Button
                type="button"
                variant="outline"
                onClick={handleAppleMock}
                className="h-12 w-full rounded-2xl border-violet-200 bg-white/80 text-[#11135a] hover:bg-violet-50"
            >
                <Apple className="mr-3 h-5 w-5" />
                Continue with Apple
            </Button>

            <p className="text-center text-xs leading-5 text-[#7778a8]">
                These are mock buttons. No OAuth provider is connected.
            </p>
        </div>
    );
}

export default SocialLoginButtons;