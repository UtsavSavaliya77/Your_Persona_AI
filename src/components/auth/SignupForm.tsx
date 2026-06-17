"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowRight,
    Bell,
    Briefcase,
    Globe2,
    Lock,
    Mail,
    Mic,
    Phone,
    ShieldCheck,
    Smile,
    User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { AuthIllustration } from "@/components/auth/AuthIllustration";
import { SocialLoginButtons } from "@/components/auth/SocialLoginButtons";
import { PersonaLogo, SoftCard } from "@/components/layout/PersonaUI";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useUserStore } from "@/store/useUserStore";
import type {
    AssistantTone,
    NotificationPreference,
    PreferredLanguage,
    VoicePreference,
    Gender,
    WorkType,
} from "@/types/user.types";

const languageOptions: PreferredLanguage[] = [
    "Hinglish",
    "English",
    "Hindi",
    "Marathi",
    "Gujarati",
];

const workTypeOptions: WorkType[] = [
    "Founder / Creator",
    "Developer",
    "Designer",
    "Student",
    "Manager",
    "Freelancer",
    "Other",
];

const assistantToneOptions: AssistantTone[] = [
    "Friendly & Warm",
    "Calm & Minimal",
    "Direct & Practical",
    "Motivational",
    "Elder Brother Style",
];

const voiceOptions: VoicePreference[] = [
    "Calm Male Voice",
    "Calm Female Voice",
    "Energetic Male Voice",
    "Energetic Female Voice",
    "No Voice",
];

const notificationOptions: NotificationPreference[] = [
    "Gentle reminders",
    "Balanced reminders",
    "Active reminders",
    "Only critical reminders",
];

const genderOptions: Gender[] = ["female", "male"];

export function SignupForm() {
    const router = useRouter();
    const { signupMock } = useUserStore();

    const [name, setName] = useState("Utsav");
    const [email, setEmail] = useState("uutsav@example.com");
    const [phone, setPhone] = useState("+91 99999 99999");
    const [password, setPassword] = useState("password123");
    const [gender, setGender] = useState<Gender>("male");

    const [preferredLanguage, setPreferredLanguage] =
        useState<PreferredLanguage>("Hinglish");
    const [timezone, setTimezone] = useState("Asia/Kolkata");
    const [workType, setWorkType] = useState<WorkType>("Founder / Creator");
    const [assistantTone, setAssistantTone] =
        useState<AssistantTone>("Friendly & Warm");
    const [voicePreference, setVoicePreference] =
        useState<VoicePreference>("Calm Female Voice");
    const [notificationPreference, setNotificationPreference] =
        useState<NotificationPreference>("Gentle reminders");

    const [error, setError] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!name.trim()) {
            setError("Please enter your full name.");
            return;
        }

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        if (password.trim().length < 8) {
            setError("Mock password should be at least 8 characters.");
            return;
        }

        setError("");

        signupMock({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            gender,
            preferredLanguage,
            timezone,
            workType,
            assistantTone,
            voicePreference,
            notificationPreference,
        });

        router.push("/onboarding");
    }

    return (
        <main className="grid min-h-screen bg-[#fbfaff] text-[#11135a] transition-colors dark:bg-background dark:text-foreground lg:grid-cols-2">
            <AuthIllustration mode="signup" selectedGender={gender} />

            <section className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
                <div className="w-full max-w-2xl">
                    <div className="mb-8 flex items-center justify-between gap-3 lg:justify-end">
                        <div className="lg:hidden">
                            <PersonaLogo />
                        </div>

                        <p className="text-sm font-medium text-[#62639a]">
                            Already have an account?{" "}
                            <Link href="/auth/login" className="font-semibold text-violet-600">
                                Log in
                            </Link>
                        </p>
                        <ThemeToggle />
                    </div>

                    <SoftCard className="p-6 sm:p-8">
                        <div className="mb-7">
                            <h1 className="font-serif text-4xl font-bold tracking-tight">
                                Create your account
                            </h1>
                            <p className="mt-2 text-[#62639a]">
                                Build a Persona that understands your routine and preferences.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        Full name
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" />
                                        <Input
                                            value={name}
                                            onChange={(event) => setName(event.target.value)}
                                            className="h-12 rounded-2xl border-violet-100 pl-12"
                                            placeholder="Enter your full name"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        Email address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" />
                                        <Input
                                            value={email}
                                            onChange={(event) => setEmail(event.target.value)}
                                            className="h-12 rounded-2xl border-violet-100 pl-12"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm font-semibold">
                                        Phone number
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" />
                                        <Input
                                            value={phone}
                                            onChange={(event) => setPhone(event.target.value)}
                                            className="h-12 rounded-2xl border-violet-100 pl-12"
                                            placeholder="+91 99999 99999"
                                        />
                                    </div>
                                </div>

                                <SelectField
                                    label="Gender"
                                    icon={<User className="h-5 w-5" />}
                                    value={gender}
                                    options={genderOptions}
                                    onValueChange={(value) => setGender(value as Gender)}
                                />

                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm font-semibold">
                                        Create password
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" />
                                        <Input
                                            value={password}
                                            onChange={(event) => setPassword(event.target.value)}
                                            type="password"
                                            className="h-12 rounded-2xl border-violet-100 pl-12"
                                            placeholder="At least 8 characters"
                                        />
                                    </div>
                                    <p className="mt-2 text-xs text-[#7778a8]">
                                        Password is only used for demo validation and is not stored.
                                    </p>
                                </div>

                                <SelectField
                                    label="Preferred language"
                                    icon={<Globe2 className="h-5 w-5" />}
                                    value={preferredLanguage}
                                    options={languageOptions}
                                    onValueChange={(value) =>
                                        setPreferredLanguage(value as PreferredLanguage)
                                    }
                                />

                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        Timezone
                                    </label>
                                    <div className="relative">
                                        <Globe2 className="absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-violet-500" />
                                        <Select value={timezone} onValueChange={setTimezone}>
                                            <SelectTrigger className="h-12 rounded-2xl border-violet-100 pl-12">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Asia/Kolkata">
                                                    Asia/Kolkata
                                                </SelectItem>
                                                <SelectItem value="America/New_York">
                                                    America/New_York
                                                </SelectItem>
                                                <SelectItem value="Europe/London">
                                                    Europe/London
                                                </SelectItem>
                                                <SelectItem value="Asia/Dubai">Asia/Dubai</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <SelectField
                                    label="Work type"
                                    icon={<Briefcase className="h-5 w-5" />}
                                    value={workType}
                                    options={workTypeOptions}
                                    onValueChange={(value) => setWorkType(value as WorkType)}
                                />

                                <SelectField
                                    label="Assistant tone"
                                    icon={<Smile className="h-5 w-5" />}
                                    value={assistantTone}
                                    options={assistantToneOptions}
                                    onValueChange={(value) =>
                                        setAssistantTone(value as AssistantTone)
                                    }
                                />

                                <SelectField
                                    label="Voice preference"
                                    icon={<Mic className="h-5 w-5" />}
                                    value={voicePreference}
                                    options={voiceOptions}
                                    onValueChange={(value) =>
                                        setVoicePreference(value as VoicePreference)
                                    }
                                />

                                <SelectField
                                    label="Notification preference"
                                    icon={<Bell className="h-5 w-5" />}
                                    value={notificationPreference}
                                    options={notificationOptions}
                                    onValueChange={(value) =>
                                        setNotificationPreference(value as NotificationPreference)
                                    }
                                />
                            </div>

                            {error ? (
                                <div className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                                    {error}
                                </div>
                            ) : null}

                            <Button
                                type="submit"
                                className="h-13 w-full rounded-2xl bg-violet-600 text-base shadow-lg shadow-violet-200 hover:bg-violet-700"
                            >
                                Create Account
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </form>

                        <p className="mt-4 text-center text-xs leading-5 text-[#7778a8]">
                            By creating an account, you agree to the mock Terms of Service and
                            Privacy Policy.
                        </p>

                        <div className="my-7 flex items-center gap-4">
                            <div className="h-px flex-1 bg-violet-100" />
                            <span className="text-xs font-medium text-[#7778a8]">
                                or continue with
                            </span>
                            <div className="h-px flex-1 bg-violet-100" />
                        </div>

                        <SocialLoginButtons mode="signup" />

                        <div className="mt-7 flex items-center gap-3 text-sm text-[#62639a]">
                            <ShieldCheck className="h-5 w-5 text-violet-600" />
                            Your data is private, local, and used for this prototype only.
                        </div>
                    </SoftCard>
                </div>
            </section>
        </main>
    );
}

interface SelectFieldProps<T extends string> {
    label: string;
    icon: React.ReactNode;
    value: T;
    options: readonly T[];
    onValueChange: (value: string) => void;
}

function SelectField<T extends string>({
    label,
    icon,
    value,
    options,
    onValueChange,
}: SelectFieldProps<T>) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold">{label}</label>
            <div className="relative">
                <span className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-violet-500">
                    {icon}
                </span>
                <Select value={value} onValueChange={onValueChange}>
                    <SelectTrigger className="h-12 rounded-2xl border-violet-100 pl-12">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {options.map((option) => (
                            <SelectItem key={option} value={option}>
                                {option}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}