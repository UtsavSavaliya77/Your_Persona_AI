import Link from "next/link";
import {
    ArrowRight,
    Bell,
    Brain,
    CalendarCheck,
    CheckCircle2,
    Heart,
    Languages,
    Lock,
    MessageCircle,
    Mic,
    Play,
    ShieldCheck,
    Sparkles,
    Users,
    Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    AssistantBlob,
    HumanIllustration,
    PersonaLogo,
    Pill,
    SoftCard,
} from "../layout/PersonaUI";

import { UserAvatar } from "@/components/layout/UserAvatar";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const features = [
    {
        icon: Brain,
        title: "Understands You Deeply",
        description:
            "Learns your routines, mood, preferences, and communication style over time.",
    },
    {
        icon: CheckCircle2,
        title: "Remembers What Matters",
        description:
            "Smart reminders for tasks, meetings, medicines, routines, and important moments.",
    },
    {
        icon: Users,
        title: "Supports Your Family",
        description:
            "Helps manage family needs, appointments, school schedules, and shared tasks.",
    },
    {
        icon: MessageCircle,
        title: "Communicates Like You",
        description:
            "Adapts to your tone, language, and preferred communication style.",
    },
];

const trainingSteps = [
    {
        day: "Day 1",
        title: "You + Your Basics",
        description: "We understand your routines, schedule, and life essentials.",
        icon: CalendarCheck,
    },
    {
        day: "Day 2",
        title: "Preferences & Priorities",
        description: "We learn what matters most to you and your family.",
        icon: Zap,
    },
    {
        day: "Day 3",
        title: "Communication Style",
        description: "We adapt to your tone, language, habits, and preferences.",
        icon: MessageCircle,
    },
    {
        day: "Day 4",
        title: "Refine & Personalize",
        description: "We fine-tune your Persona based on your feedback.",
        icon: Sparkles,
    },
];

const supportItems = [
    {
        icon: Languages,
        title: "Multilingual Support",
        description: "Communicates in the language you’re most comfortable with.",
        note: "12+ languages",
    },
    {
        icon: MessageCircle,
        title: "WhatsApp Support",
        description: "Chat with Your Persona where you’re most active.",
        note: "Instant & secure",
    },
    {
        icon: Mic,
        title: "Voice Interaction",
        description: "Talk naturally. Get things done effortlessly.",
        note: "Hands-free help",
    },
];

export function LandingPage() {
    return (
        <main className="min-h-screen overflow-hidden bg-[#fbfaff] text-[#11135a] transition-colors dark:bg-background dark:text-foreground">
            <div className="pointer-events-none fixed inset-0 -z-10">
                <div className="absolute left-[-10%] top-[-10%] h-[360px] w-[360px] rounded-full bg-violet-200/30 blur-3xl" />
                <div className="absolute right-[-8%] top-[10%] h-[420px] w-[420px] rounded-full bg-pink-200/30 blur-3xl" />
                <div className="absolute bottom-[-12%] left-[30%] h-[360px] w-[360px] rounded-full bg-purple-200/20 blur-3xl" />
            </div>

            <div className="mx-auto w-full max-w-[1380px] px-4 py-5 sm:px-6 lg:px-8">
                <header className="flex items-center justify-between gap-4 rounded-[28px] border border-violet-100/70 bg-white/70 dark:border-violet-500/20 dark:bg-white/10 px-4 py-3 shadow-[0_18px_60px_rgba(88,60,180,0.08)] backdrop-blur-xl sm:px-6">
                    <Link href="/">
                        <PersonaLogo />
                    </Link>

                    <nav className="hidden items-center gap-8 text-sm font-semibold text-[#4e4f87] lg:flex">
                        <a href="#features" className="transition hover:text-violet-600">
                            Features
                        </a>
                        <a href="#how-it-works" className="transition hover:text-violet-600">
                            How It Works
                        </a>
                        <a href="#privacy" className="transition hover:text-violet-600">
                            Privacy
                        </a>
                        <a href="#resources" className="transition hover:text-violet-600">
                            Resources
                        </a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <div  className="hidden md:block">
                        <ThemeToggle/>
                        </div>
                        <Button
                            asChild
                            variant="ghost"
                            className="hidden rounded-2xl text-[#4e4f87] sm:inline-flex"
                        >
                            <Link href="/auth/login">Log in</Link>
                        </Button>

                        <Button
                            asChild
                            className="rounded-2xl bg-violet-600 px-3 shadow-lg shadow-violet-200 hover:bg-violet-700"
                        >
                            <Link href="/auth/signup">Get Started</Link>
                        </Button>
                    </div>
                </header>

                <section className="grid items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
                    <div className="relative">
                        <Pill className="mb-6 border-violet-200 bg-white/80">
                            💜 Your life, remembered gently.
                        </Pill>

                        <h1 className="max-w-4xl font-serif text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                            A humanized AI assistant{" "}
                            <span className="bg-gradient-to-r from-violet-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                                for your everyday life.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-[#62639a] sm:text-lg">
                            Your Persona understands your routine, mood, and priorities — so it
                            can gently remind, help you plan, and support what matters most to
                            you.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Button
                                asChild
                                size="lg"
                                className="h-13 rounded-2xl bg-violet-600 px-7 text-base shadow-xl shadow-violet-200 hover:bg-violet-700"
                            >
                                <Link href="/auth/signup">
                                    Get Started — It&apos;s Free
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>

                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="h-13 rounded-2xl border-violet-200 bg-white/70 px-7 text-base"
                            >
                                <Link href="/dashboard">
                                    <Play className="mr-2 h-5 w-5" />
                                    Watch Demo
                                </Link>
                            </Button>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-4">
                            <div className="flex -space-x-3">
                                {["👩", "👨", "🧑", "👩‍💻"].map((item, index) => (
                                    <div
                                        key={`${item}-${index}`}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white dark:border-violet-500/20 bg-gradient-to-br from-violet-100 to-pink-100 text-lg shadow-sm"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>

                            <div>
                                <p className="text-lg text-amber-400">★★★★★</p>
                                <p className="text-sm font-medium text-[#4e4f87]">
                                    4.9/5 from 1,200+ users
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <HumanIllustration className="min-h-[360px] sm:min-h-[460px] z-10" />

                        <SoftCard className="absolute left-0 top-10 hidden w-52 p-4 md:block">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                                    <Users className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-semibold">Team stand-up</p>
                                    <p className="text-xs text-[#62639a]">at 10:00 AM</p>
                                </div>
                            </div>
                        </SoftCard>

                        <SoftCard className="absolute right-0 top-16 hidden w-56 p-4 md:block">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
                                    <Bell className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-semibold">Take Lunch</p>
                                    <p className="text-xs text-[#62639a]">at 1:00 PM</p>
                                </div>
                            </div>
                        </SoftCard>

                        <SoftCard className="absolute bottom-8 right-4 hidden w-68 p-4 md:block z-20">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-100 text-pink-500">
                                    <Heart className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-semibold">Mom&apos;s doctor appointment</p>
                                    <p className="text-xs text-[#62639a]">Tomorrow 11 AM</p>
                                </div>
                            </div>
                        </SoftCard>
                    </div>
                </section>

                <section
                    id="features"
                    className="grid gap-4 rounded-[32px] border border-violet-100 bg-white/70 p-4 shadow-[0_18px_60px_rgba(88,60,180,0.08)] backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4"
                >
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="rounded-[26px] p-4 transition hover:bg-violet-50/70 sm:p-6"
                            >
                                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-[24px] bg-violet-100 text-violet-600">
                                    <Icon className="h-8 w-8" />
                                </div>
                                <h3 className="font-serif text-xl font-bold">
                                    {feature.title}
                                </h3>
                                <p className="mt-3 text-sm leading-6 text-[#62639a]">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </section>

                <section
                    id="how-it-works"
                    className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]"
                >
                    <SoftCard className="p-5 sm:p-8">
                        <div className="text-center">
                            <h2 className="font-serif text-3xl font-bold">
                                How Persona Training Works (4 Days)
                            </h2>
                            <p className="mt-2 text-sm text-[#62639a]">
                                A short start for a lifetime of personalization.
                            </p>
                        </div>

                        <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                            {trainingSteps.map((step) => {
                                const Icon = step.icon;

                                return (
                                    <div key={step.day} className="relative text-center">
                                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[24px] bg-gradient-to-br from-violet-100 to-pink-100 text-violet-600">
                                            <Icon className="h-8 w-8" />
                                        </div>
                                        <p className="mt-4 text-sm font-bold text-violet-600">
                                            {step.day}
                                        </p>
                                        <h3 className="mt-1 font-serif text-lg font-bold">
                                            {step.title}
                                        </h3>
                                        <p className="mt-2 text-xs leading-5 text-[#62639a]">
                                            {step.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[24px] bg-violet-50 px-5 py-4 text-center sm:flex-row sm:text-left">
                            <div className="flex items-center gap-3">
                                <AssistantBlob className="h-14 w-14 text-2xl" />
                                <p className="text-sm font-medium text-[#4e4f87]">
                                    You&apos;re in control. Review, refine, and personalize anytime.
                                </p>
                            </div>
                            <Button
                                asChild
                                variant="ghost"
                                className="rounded-2xl text-violet-600"
                            >
                                <a href="#features">
                                    Learn more
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </a>
                            </Button>
                        </div>
                    </SoftCard>

                    <div className="grid gap-5">
                        <SoftCard className="p-0">
                            {supportItems.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className={`flex gap-4 p-5 ${index !== supportItems.length - 1
                                            ? "border-b border-violet-100"
                                            : ""
                                            }`}
                                    >
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-serif text-lg font-bold">
                                                {item.title}
                                            </h3>
                                            <p className="mt-1 text-sm leading-6 text-[#62639a]">
                                                {item.description}
                                            </p>
                                            <p className="mt-1 text-xs font-semibold text-violet-600">
                                                {item.note}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </SoftCard>
                    </div>
                </section>

                <section className="mt-5 grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
                    <SoftCard key="privacy" className="p-6">
                        <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-violet-100 text-violet-600">
                            <ShieldCheck className="h-8 w-8" />
                        </div>
                        <h2 className="mt-5 font-serif text-3xl font-bold">
                            Privacy you can trust. Data you control.
                        </h2>
                        <p className="mt-4 leading-7 text-[#62639a]">
                            Your data is private, secure, and never shared. This frontend
                            prototype uses local mock data only.
                        </p>

                        <div className="mt-6 space-y-3">
                            {[
                                "Memory controls",
                                "Sensitive data consent",
                                "Mock export and delete controls",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                    <span className="text-sm font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </SoftCard>

                    <SoftCard className="relative overflow-hidden p-6 sm:p-8">
                        <div className="relative z-10 max-w-2xl">
                            <p className="text-2xl text-amber-400">★★★★★</p>
                            <blockquote className="mt-5 font-serif text-2xl font-bold leading-9 sm:text-3xl">
                                “Your Persona feels like having someone who truly knows me and
                                gently keeps my life on track.”
                            </blockquote>
                            <div className="mt-6 flex items-center gap-3">
                            <UserAvatar size="lg" />
                                <div>
                                    <p className="font-semibold">Utsav S.</p>
                                    <p className="text-sm text-[#62639a]">Product Manager</p>
                                </div>
                            </div>
                        </div>

                        <AssistantBlob className="absolute bottom-5 right-5 hidden sm:flex" />
                    </SoftCard>
                </section>

                <section className="mt-5 rounded-[32px] border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-pink-50 p-5 shadow-[0_18px_60px_rgba(88,60,180,0.08)] sm:p-8">
                    <div className="flex flex-col items-center justify-between gap-5 text-center lg:flex-row lg:text-left">
                        <div className="flex items-center gap-4">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[24px] bg-white text-violet-600 shadow-sm">
                                <Lock className="h-8 w-8" />
                            </div>
                            <div>
                                <h2 className="font-serif text-2xl font-bold">
                                    Ready to experience a life, remembered gently?
                                </h2>
                                <p className="mt-2 text-sm text-[#62639a]">
                                    Start with a frontend-only demo flow. No credit card required.
                                </p>
                            </div>
                        </div>

                        <Button
                            asChild
                            size="lg"
                            className="rounded-2xl bg-violet-600 px-8 shadow-lg shadow-violet-200 hover:bg-violet-700"
                        >
                            <Link href="/auth/signup">
                                Get Started — It&apos;s Free
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </section>

                <footer
                    id="resources"
                    className="mt-5 rounded-t-[32px] border border-violet-100 bg-white/75 p-6 shadow-[0_18px_60px_rgba(88,60,180,0.08)] sm:p-8"
                >
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
                        <div className="lg:col-span-2">
                            <PersonaLogo />
                            <p className="mt-4 max-w-sm text-sm leading-6 text-[#62639a]">
                                A calm, humanized, frontend-only prototype for a personal
                                assistant experience.
                            </p>
                            <p className="mt-6 text-xs text-[#7b7cad]">
                                © 2026 Your Persona. All rights reserved.
                            </p>
                        </div>

                        {[
                            ["Product", "Features", "How It Works", "Updates"],
                            ["Resources", "Help Center", "Guides", "Community"],
                            ["Legal", "Privacy Policy", "Terms of Service", "Security"],
                        ].map(([title, ...items]) => (
                            <div key={title}>
                                <h3 className="font-serif text-lg font-bold">{title}</h3>
                                <div className="mt-4 space-y-3">
                                    {items.map((item) => (
                                        <p key={item} className="text-sm text-[#62639a]">
                                            {item}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </footer>
            </div>
        </main>
    );
}