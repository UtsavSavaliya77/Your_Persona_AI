"use client";

import Link from "next/link";
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  CheckSquare,
  Clock,
  Link2,
  Plus,
  Send,
  ShieldCheck,
  Target,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {PageContainer} from "@/components/layout/PageContainer";
import {
  AssistantBlob,
  HumanIllustration,
  MiniBadge,
  PageHeading,
  PersonaLogo,
  Pill,
  SoftCard,
  StatCard,
} from "@/components/layout/PersonaUI";
import { mockTasks } from "@/data/mockTasks";
import { mockReminders } from "@/data/mockReminders";
import { mockDailyPlan } from "@/data/mockDailyPlan";
import { mockIntegrations } from "@/data/mockIntegrations";
import { mockMemories } from "@/data/mockMemories";
import { moodOptions } from "@/data/mockMoodLogs";
import { onboardingQuestions } from "@/data/onboardingQuestions";

function mockAction(message: string) {
    if (typeof window !== "undefined") {
      window.alert(message);
    }
  }

export function LandingPageView() {
  return (
    <main className="min-h-screen bg-[#fbfaff] px-4 py-5 text-[#11135a]">
      <div className="mx-auto max-w-[1320px]">
        <header className="flex items-center justify-between py-2">
          <PersonaLogo />
          <nav className="hidden items-center gap-8 text-sm font-medium text-[#3f4078] md:flex">
            <a href="#features">Features</a>
            <a href="#training">How It Works</a>
            <a href="#privacy">Privacy</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="hidden text-sm font-medium md:block">
              Log in
            </Link>
            <Button asChild className="rounded-2xl bg-violet-600 hover:bg-violet-700">
              <Link href="/auth/signup">Get Started</Link>
            </Button>
          </div>
        </header>

        <section className="grid items-center gap-8 py-10 lg:grid-cols-2">
          <div>
            <Pill className="mb-5">💜 Your life, remembered gently.</Pill>
            <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              A humanized AI assistant{" "}
              <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
                for your everyday life.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#62639a]">
              Your Persona understands your routine, mood, and priorities — so it
              can gently remind, help you plan, and support what matters most to you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-2xl bg-violet-600 px-8 hover:bg-violet-700">
                <Link href="/auth/signup">Get Started — It&apos;s Free</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-2xl border-violet-200">
                Watch Demo
              </Button>
            </div>
          </div>

          <div className="relative">
            <HumanIllustration className="min-h-[420px]" />
            <SoftCard className="absolute left-2 top-12 hidden w-48 md:block">
              <p className="text-sm font-semibold">Team stand-up</p>
              <p className="text-xs text-[#62639a]">at 10:00 AM</p>
            </SoftCard>
            <SoftCard className="absolute right-4 top-20 hidden w-52 md:block">
              <p className="text-sm font-semibold">Mom&apos;s doctor appointment</p>
              <p className="text-xs text-[#62639a]">Tomorrow 11 AM</p>
            </SoftCard>
          </div>
        </section>

        <section id="features" className="grid gap-4 md:grid-cols-4">
          {[
            ["🧠", "Understands You Deeply", "Learns routines, mood, and preferences."],
            ["✅", "Remembers What Matters", "Smart reminders for tasks and moments."],
            ["👨‍👩‍👧", "Supports Your Family", "Helps manage family needs and appointments."],
            ["💬", "Communicates Like You", "Adapts to your tone and language."],
          ].map(([icon, title, desc]) => (
            <SoftCard key={title}>
              <div className="mb-4 text-4xl">{icon}</div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[#62639a]">{desc}</p>
            </SoftCard>
          ))}
        </section>

        <section id="training" className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <SoftCard>
            <h2 className="text-center font-serif text-2xl font-bold">
              How Persona Training Works (4 Days)
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-4">
              {["You + Your Basics", "Preferences", "Communication", "Refine"].map(
                (item, index) => (
                  <div key={item} className="text-center">
                    <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-3xl bg-violet-100 text-xl font-bold text-violet-700">
                      {index + 1}
                    </div>
                    <p className="font-semibold">Day {index + 1}</p>
                    <p className="mt-1 text-xs text-[#62639a]">{item}</p>
                  </div>
                ),
              )}
            </div>
          </SoftCard>

          <SoftCard>
            <p className="text-2xl">★★★★★</p>
            <blockquote className="mt-5 font-serif text-2xl font-semibold leading-9">
              “Your Persona feels like having someone who truly knows me and gently
              keeps my life on track.”
            </blockquote>
            <p className="mt-4 text-sm text-[#62639a]">— Utsav R., Product Manager</p>
          </SoftCard>
        </section>
      </div>
    </main>
  );
}

export function LoginPageView() {
  return (
    <main className="grid min-h-screen bg-[#fbfaff] text-[#11135a] lg:grid-cols-2">
      <div className="hidden border-r border-violet-100 p-10 lg:block">
        <PersonaLogo />
        <div className="mt-20">
          <h1 className="font-serif text-6xl font-bold leading-tight">
            Welcome back, Utsav ✨
          </h1>
          <p className="mt-5 max-w-md text-lg text-[#62639a]">
            Continue your journey to a more mindful, organized, and balanced life.
          </p>
        </div>
        <HumanIllustration className="mt-10 min-h-[420px]" />
      </div>

      <div className="flex items-center justify-center p-5">
        <SoftCard className="w-full max-w-xl p-8">
          <div className="mb-8 lg:hidden">
            <PersonaLogo />
          </div>
          <h2 className="font-serif text-4xl font-bold">Log in to Your Persona</h2>
          <p className="mt-2 text-[#62639a]">Pick up where you left off and stay on track.</p>

          <div className="mt-8 space-y-5">
            <Input className="h-12 rounded-2xl" placeholder="Enter your email or phone number" />
            <Input className="h-12 rounded-2xl" placeholder="Enter your password" type="password" />
            <Button asChild className="h-12 w-full rounded-2xl bg-violet-600 hover:bg-violet-700">
              <Link href="/dashboard">Log In</Link>
            </Button>
            <Button variant="outline" className="h-12 w-full rounded-2xl border-violet-200">
              Continue with Google
            </Button>
          </div>

          <p className="mt-8 text-center text-sm text-[#62639a]">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="font-semibold text-violet-600">
              Get Started
            </Link>
          </p>
        </SoftCard>
      </div>
    </main>
  );
}

export function SignupPageView() {
  return (
    <main className="grid min-h-screen bg-[#fbfaff] text-[#11135a] lg:grid-cols-2">
      <div className="hidden p-10 lg:block">
        <PersonaLogo />
        <h1 className="mt-20 font-serif text-6xl font-bold leading-tight">
          Let&apos;s personalize Your Persona{" "}
          <span className="text-pink-500">for you.</span>
        </h1>
        <p className="mt-5 max-w-md text-lg leading-8 text-[#62639a]">
          Create your account to get a personalized assistant that understands your
          routine, adapts to your life, and grows with you.
        </p>
        <HumanIllustration className="mt-8 min-h-[390px]" />
      </div>

      <div className="flex items-center justify-center p-5">
        <SoftCard className="w-full max-w-2xl p-8">
          <div className="mb-8 lg:hidden">
            <PersonaLogo />
          </div>
          <h2 className="font-serif text-4xl font-bold">Create your account</h2>
          <p className="mt-2 text-[#62639a]">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-semibold text-violet-600">
              Log in
            </Link>
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Input className="h-12 rounded-2xl" placeholder="Full name" />
            <Input className="h-12 rounded-2xl" placeholder="Email address" />
            <Input className="h-12 rounded-2xl sm:col-span-2" placeholder="Phone number" />
            <Input className="h-12 rounded-2xl" placeholder="Preferred language" />
            <Input className="h-12 rounded-2xl" placeholder="Timezone" />
            <Input className="h-12 rounded-2xl" placeholder="Work type" />
            <Input className="h-12 rounded-2xl" placeholder="Assistant tone" />
          </div>

          <Button asChild className="mt-6 h-12 w-full rounded-2xl bg-violet-600 hover:bg-violet-700">
            <Link href="/onboarding">Create Account</Link>
          </Button>
        </SoftCard>
      </div>
    </main>
  );
}

export function OnboardingPageView({ day = 1 }: { day?: number }) {
  const current = onboardingQuestions.find((item) => item.day === day) ?? onboardingQuestions[0];

  return (
    <PageContainer>
      <div className="grid gap-5 xl:grid-cols-[1fr_300px]">
        <div className="space-y-5">
          <PageHeading
            title={day === 1 ? "Persona Training Period" : `Training Day ${day}`}
            description="Help me understand you over the next 4 days."
          />

          <SoftCard>
            <div className="grid gap-4 sm:grid-cols-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="text-center">
                  <div
                    className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full font-bold ${
                      step <= day ? "bg-violet-600 text-white" : "bg-white border border-violet-100"
                    }`}
                  >
                    {step}
                  </div>
                  <p className="mt-2 font-semibold">Day {step}</p>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard className="min-h-[560px]">
            <div className="mb-6 flex items-center gap-3">
              <AssistantBlob className="h-12 w-12 text-xl" />
              <div>
                <h2 className="font-serif text-2xl font-bold">{current.title}</h2>
                <p className="text-sm text-[#62639a]">{current.subtitle}</p>
              </div>
            </div>

            <div className="space-y-6">
              {current.questions.map((question, index) => (
                <div key={question.id} className="space-y-3">
                  <div className="max-w-2xl rounded-3xl bg-violet-50 px-5 py-4 text-sm font-medium">
                    {index + 1}. {question.question}
                  </div>
                  <div className="flex flex-wrap gap-3 pl-4">
                    {question.options.map((option, optionIndex) => (
                      <Pill key={option} active={optionIndex === 0 && index < 2}>
                        {option}
                      </Pill>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <Button asChild className="rounded-2xl bg-violet-600 hover:bg-violet-700">
                <Link href={day < 4 ? `/onboarding/day-${day + 1}` : "/dashboard"}>
                  {day < 4 ? "Continue" : "Finish Training"}
                </Link>
              </Button>
            </div>
          </SoftCard>
        </div>

        <div className="space-y-5">
          <SoftCard>
            <h3 className="font-serif text-xl font-bold">Your Persona Insights</h3>
            {["Wake-up Time 6:30 AM", "Sleep Time 10:30 PM", "Work 9 AM - 6 PM", "Gentle Reminders"].map(
              (item) => (
                <div key={item} className="border-b border-violet-100 py-4 last:border-none">
                  <p className="font-semibold">{item}</p>
                </div>
              ),
            )}
          </SoftCard>
          <SoftCard className="bg-gradient-to-br from-orange-50 to-pink-50">
            <p className="text-2xl">💡</p>
            <p className="mt-2 font-semibold">Tip for today</p>
            <p className="mt-2 text-sm text-[#62639a]">
              You can update or refine any of these anytime.
            </p>
          </SoftCard>
        </div>
      </div>
    </PageContainer>
  );
}

export function DashboardPageView() {
  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading
          title="Good morning, Utsav ☀️"
          description="You've got a focused day ahead. Let's make it meaningful."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<CalendarDays />} value={4} label="Meetings" hint="Today" />
          <StatCard icon={<CheckSquare />} value={7} label="Tasks" hint="Today" />
          <StatCard icon={<Target />} value={2} label="Focus Blocks" hint="Today" />
          <StatCard icon={<Zap />} value="75%" label="Plan Progress" hint="On Track" />
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr_1fr]">
          <SoftCard className="xl:row-span-2">
            <h2 className="font-serif text-2xl font-bold">Today&apos;s Plan</h2>
            <div className="mt-5 space-y-4">
              {mockDailyPlan.timeline.slice(0, 7).map((item) => (
                <div key={item.id} className="grid grid-cols-[80px_1fr_auto] items-center gap-3">
                  <p className="text-sm font-semibold">{item.time}</p>
                  <div className="rounded-2xl border border-violet-100 bg-white px-4 py-3">
                    {item.title}
                  </div>
                  <MiniBadge tone={item.type === "personal" ? "violet" : "green"}>
                    {item.type}
                  </MiniBadge>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <h2 className="font-serif text-2xl font-bold">Upcoming Reminders</h2>
            <div className="mt-5 space-y-4">
              {mockReminders.slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100">
                    <Bell className="h-5 w-5 text-violet-600" />
                  </div>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-[#62639a]">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <h2 className="font-serif text-2xl font-bold">Priority Tasks</h2>
            <div className="mt-5 space-y-4">
              {mockTasks.slice(0, 4).map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-[#62639a]">{item.dueTime}</p>
                  </div>
                  <MiniBadge tone={item.priority === "critical" ? "red" : "orange"}>
                    {item.priority}
                  </MiniBadge>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <h2 className="font-serif text-2xl font-bold">Mood Check-in</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {moodOptions.map((mood) => (
                <div key={mood.value} className="rounded-2xl border border-violet-100 px-4 py-3 text-center">
                  <p className="text-2xl">{mood.emoji}</p>
                  <p className="text-xs font-semibold">{mood.label}</p>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard className="bg-gradient-to-br from-violet-50 to-pink-50">
            <h2 className="font-serif text-2xl font-bold">Assistant Message</h2>
            <div className="mt-4 flex items-center gap-4">
              <HumanIllustration className="h-36 min-h-0 w-36 shrink-0" />
              <p className="font-semibold">
                You&apos;re doing great, Utsav! 💜 Focus on one step at a time.
              </p>
            </div>
          </SoftCard>
        </div>
      </div>
    </PageContainer>
  );
}

export function DailyPlanPageView() {
  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading title="Good morning, Utsav ☀️" description="Let's plan your day with clarity and intention." />

        <SoftCard>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              className="h-14 rounded-2xl border-violet-100"
              defaultValue="Focus on project work, attend meetings, workout in the evening"
            />
           <Button
  type="button"
  onClick={() => mockAction("Mock daily plan generated locally. Full planner logic is in the Daily Plan step.")}
  className="h-14 rounded-2xl bg-violet-600 px-6 hover:bg-violet-700"
>
  <Send className="h-5 w-5" />
</Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {["Balanced Day", "Deep Work Day", "Meeting Heavy Day", "Creative Day", "Reset Day"].map(
              (item) => (
                <Pill key={item}>{item}</Pill>
              ),
            )}
          </div>
        </SoftCard>

        <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr_1fr]">
          <DashboardPageView />
        </div>
      </div>
    </PageContainer>
  );
}

export function TasksPageView() {
  return (
    <PageContainer>
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <PageHeading title="Tasks" description="Organize, prioritize, and complete tasks that move you forward." />

          <div className="flex flex-col gap-3 md:flex-row">
            <Input className="h-12 rounded-2xl border-violet-100" placeholder="Search tasks..." />
            <Button
  type="button"
  variant="outline"
  onClick={() => mockAction("Mock filter opened. Real filters will be added locally in the next step.")}
  className="rounded-2xl border-violet-200"
>
  Filter
</Button>

<Button
  type="button"
  variant="outline"
  onClick={() => mockAction("Tasks sorted locally in prototype mode.")}
  className="rounded-2xl border-violet-200"
>
  Sort
</Button>
          </div>

          <div className="flex flex-wrap gap-3">
            {["All", "Work", "Personal", "Health", "Family", "Learning"].map((item, index) => (
              <Pill key={item} active={index === 0}>{item}</Pill>
            ))}
          </div>

          {["Today", "Tomorrow", "This Week"].map((group) => (
            <SoftCard key={group}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold">{group}</h2>
                <Button
  type="button"
  variant="ghost"
  onClick={() => mockAction("Mock add task action. Use dashboard Quick Add for local Zustand task creation.")}
  className="text-violet-600"
>
  <Plus className="mr-2 h-4 w-4" />
  Add Task
</Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="text-[#62639a]">
                    <tr>
                      <th className="py-3">Task</th>
                      <th>Category</th>
                      <th>Priority</th>
                      <th>Due</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockTasks.slice(0, 4).map((task) => (
                      <tr key={`${group}-${task.id}`} className="border-t border-violet-100">
                        <td className="py-4 font-semibold">{task.title}</td>
                        <td><MiniBadge tone="green">{task.category}</MiniBadge></td>
                        <td><MiniBadge tone={task.priority === "critical" ? "red" : "orange"}>{task.priority}</MiniBadge></td>
                        <td>{task.dueTime}</td>
                        <td><MiniBadge tone="violet">{task.status}</MiniBadge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SoftCard>
          ))}
        </div>

        <SoftCard className="h-fit">
          <div className="flex items-center justify-between">
            <div className="h-6 w-6 rounded-md border border-violet-200" />
            <MiniBadge tone="red">High</MiniBadge>
          </div>
          <h2 className="mt-8 font-serif text-2xl font-bold">Review PRD for Phoenix ⭐</h2>
          <MiniBadge tone="green">Work</MiniBadge>
          <div className="mt-8 space-y-5 text-sm">
            <p><b>Due:</b> Today, 9:00 AM</p>
            <p><b>Status:</b> Pending</p>
            <p><b>Reminder:</b> 15 min before</p>
            <p className="leading-6 text-[#62639a]">
              Review the Product Requirements Document and provide feedback on scope,
              features, and timeline.
            </p>
          </div>
          <Button
  type="button"
  onClick={() => mockAction("Task marked complete in mock UI. Full local edit actions will be added in Tasks step.")}
  className="mt-6 w-full rounded-2xl bg-emerald-500 hover:bg-emerald-600"
>
  Complete Task
</Button>
        </SoftCard>
      </div>
    </PageContainer>
  );
}

export function RemindersPageView() {
  return (
    <PageContainer>
      <div className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <PageHeading title="Reminders" description="Never miss what matters. Stay on track with smart reminders." />
          <Button
  type="button"
  onClick={() => mockAction("Mock reminder action. Dashboard Quick Add already creates local reminders.")}
  className="rounded-2xl bg-violet-600 hover:bg-violet-700"
>
  <Plus className="mr-2 h-4 w-4" />
  New Reminder
</Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard icon={<Bell />} value={18} label="All Reminders" />
          <StatCard icon={<CheckCircle2 />} value={7} label="Completed" />
          <StatCard icon={<Clock />} value={5} label="Due Today" />
          <StatCard icon={<Zap />} value={3} label="Overdue" />
          <StatCard icon={<CalendarDays />} value={6} label="Upcoming" />
        </div>

        <div className="flex flex-wrap gap-3">
          {["All", "Today", "Upcoming", "Overdue", "Completed", "Personal", "Work", "Health", "Family"].map(
            (item, index) => (
              <Pill key={item} active={index === 0}>{item}</Pill>
            ),
          )}
        </div>

        <SoftCard>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="text-[#62639a]">
                <tr>
                  <th className="py-3">Reminder</th>
                  <th>Type</th>
                  <th>Priority</th>
                  <th>Time</th>
                  <th>Channel</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {mockReminders.map((reminder) => (
                  <tr key={reminder.id} className="border-t border-violet-100">
                    <td className="py-4">
                      <p className="font-semibold">{reminder.title}</p>
                      <p className="text-xs text-[#62639a]">{reminder.message}</p>
                    </td>
                    <td><MiniBadge>{reminder.type}</MiniBadge></td>
                    <td><MiniBadge tone={String(reminder.priority) === "critical" || String(reminder.priority) === "high" ? "red" : "orange"}>{reminder.priority}</MiniBadge></td>
                    <td>{reminder.time}</td>
                    <td>{reminder.channel}</td>
                    <td><MiniBadge tone="blue">{reminder.status}</MiniBadge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SoftCard>
      </div>
    </PageContainer>
  );
}

export function ChatPageView() {
  return (
    <PageContainer>
      <div className="grid gap-5 xl:grid-cols-[1fr_300px]">
        <div className="space-y-5">
          <PageHeading
            title="Hey Utsav! 👋"
            description="I'm here to listen, support, and help you plan a life that feels aligned and peaceful."
          />

          <SoftCard className="min-h-[620px]">
            <div className="space-y-5">
              {[
                ["assistant", "Hi Utsav! How are you doing today? 💜"],
                ["user", "Aaj thoda overwhelmed feel ho raha hai."],
                ["assistant", "It's okay to feel that way sometimes. Breathe. You're not alone."],
                ["user", "Kaafi kaam hai. Focus karna mushkil ho raha hai."],
                ["assistant", "Let's break it down together. One step at a time. ✨"],
              ].map(([role, text], index) => (
                <div key={index} className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-3xl px-5 py-4 text-sm leading-6 ${
                      role === "user"
                        ? "bg-violet-100 text-[#11135a]"
                        : "bg-gradient-to-br from-violet-50 to-pink-50"
                    }`}
                  >
                    {text}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {["Re-prioritize my tasks", "Help me create a plan", "Just listen"].map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>

            <div className="mt-6 flex gap-3 rounded-3xl border border-violet-100 bg-white p-3">
              <Input className="border-none shadow-none" placeholder="Type your message..." />
              <Button size="icon" className="rounded-full bg-violet-600">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </SoftCard>
        </div>

        <div className="space-y-5">
          <SoftCard>
            <h3 className="font-serif text-xl font-bold">Assistant Insights</h3>
            {["You've chatted 12 times", "Common topics: Focus, Stress", "Top mood: Overwhelmed"].map((item) => (
              <p key={item} className="border-b border-violet-100 py-4 text-sm last:border-none">
                {item}
              </p>
            ))}
          </SoftCard>
          <SoftCard className="bg-gradient-to-br from-orange-50 to-pink-50">
            <p className="font-serif text-xl font-bold">Tip for today 💡</p>
            <p className="mt-2 text-sm text-[#62639a]">
              You don&apos;t have to do it all. Just do what you can.
            </p>
          </SoftCard>
        </div>
      </div>
    </PageContainer>
  );
}

export function SimpleModulePageView({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading title={title} description={description} />

        <div className="grid gap-5 lg:grid-cols-3">
          <SoftCard className="lg:col-span-2">
            <HumanIllustration className="min-h-[320px]" />
          </SoftCard>

          <div className="space-y-5">
            <SoftCard>
              <AssistantBlob />
              <h2 className="mt-4 font-serif text-2xl font-bold">Personalized Experience</h2>
              <p className="mt-2 text-sm leading-6 text-[#62639a]">
                This screen follows the same soft visual language with mock-only
                interactions and responsive cards.
              </p>
            </SoftCard>

            <SoftCard>
              <h2 className="font-serif text-2xl font-bold">Mock Data Only</h2>
              <p className="mt-2 text-sm leading-6 text-[#62639a]">
                No backend, no APIs, no external provider integration.
              </p>
            </SoftCard>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

export function MemoryPageView() {
  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading title="Memory" description="View, edit, disable, and delete local mock memories." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {mockMemories.map((memory) => (
            <SoftCard key={memory.id}>
              <div className="flex items-start justify-between gap-3">
                <MiniBadge>{memory.type}</MiniBadge>
                <MiniBadge tone={memory.enabled ? "green" : "red"}>
                  {memory.enabled ? "Enabled" : "Disabled"}
                </MiniBadge>
              </div>
              <h3 className="mt-5 font-serif text-xl font-bold">{memory.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#62639a]">{memory.content}</p>
            </SoftCard>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}

export function IntegrationsPageView() {
  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading title="Integrations" description="Mock connect cards for WhatsApp, calendar, voice, and notifications." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {mockIntegrations.map((item) => (
            <SoftCard key={item.id}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-violet-100">
                  <Link2 className="h-6 w-6 text-violet-600" />
                </div>
                <MiniBadge tone={item.enabled ? "green" : "violet"}>{item.status}</MiniBadge>
              </div>
              <h3 className="mt-5 font-serif text-xl font-bold">{item.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#62639a]">{item.description}</p>
              <Button
  type="button"
  variant="outline"
  onClick={() =>
    mockAction(`${item.name} changed visual mock state only. No provider API connected.`)
  }
  className="mt-5 rounded-2xl border-violet-200"
>
  {item.actionLabel}
</Button>
            </SoftCard>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}

export function PrivacyCenterPageView() {
  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading title="Control & Trust" description="Manage your privacy, data, and security preferences." />

        <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr_1fr]">
          <SoftCard>
            <h2 className="font-serif text-2xl font-bold">Assistant Preferences</h2>
            {["Personalized Responses", "Memory", "Proactive Suggestions", "Voice Data Improvement", "Usage Analytics"].map(
              (item, index) => (
                <div key={item} className="flex items-center justify-between border-b border-violet-100 py-5 last:border-none">
                  <div>
                    <p className="font-semibold">{item}</p>
                    <p className="text-sm text-[#62639a]">Customize how Your Persona works with your data.</p>
                  </div>
                  <div className={`h-7 w-12 rounded-full ${index === 3 ? "bg-slate-200" : "bg-violet-600"}`} />
                </div>
              ),
            )}
          </SoftCard>

          <SoftCard>
            <h2 className="font-serif text-2xl font-bold">Privacy & Data Control</h2>
            <div className="mt-5 space-y-5">
            <Button
  type="button"
  variant="outline"
  onClick={() => mockAction("Mock data export prepared locally. No file or backend was created.")}
  className="rounded-2xl border-violet-200"
>
  Export Data
</Button>

<Button
  type="button"
  variant="outline"
  onClick={() => mockAction("Mock delete action triggered. No real data was deleted.")}
  className="rounded-2xl border-red-200 text-red-600"
>
  Delete Data
</Button>
              {["Personal Information", "Activity Data", "Health & Wellness", "Voice & Audio"].map((item) => (
                <div key={item} className="flex items-center justify-between border-t border-violet-100 pt-4">
                  <p className="font-semibold">{item}</p>
                  <span className="text-sm font-semibold text-violet-600">View</span>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <h2 className="font-serif text-2xl font-bold">Security & Trust</h2>
            {["End-to-End Encryption", "SOC 2 Type II", "GDPR Compliant", "Regular Backups", "Data Minimization"].map(
              (item) => (
                <div key={item} className="flex items-center gap-3 border-b border-violet-100 py-4 last:border-none">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                  <p className="font-semibold">{item}</p>
                </div>
              ),
            )}
          </SoftCard>
        </div>
      </div>
    </PageContainer>
  );
}
