import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  Calendar,
  Target,
  Flame,
  CheckCircle2,
  MoreHorizontal,
  Sparkles,
  CircleDot,
  ArrowUpRight,
  Filter,
  Trophy,
  Gem,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// StoicOS Goals Module Mockup
// Premium sky-blue theme for a first MVP module: Goals only.
// Recommended stack: Next.js + Tailwind + shadcn/ui + Supabase + Vercel.

const goals = [
  {
    id: 1,
    title: "Migrate to Spain through Digital Nomad Visa",
    category: "Life",
    priority: "North Star",
    progress: 18,
    deadline: "Dec 2027",
    status: "Active",
    note: "Build 6–12 months of clean payout history and stable remote income.",
    milestones: ["€4k monthly target", "3–5 funded accounts", "Emergency fund"],
  },
  {
    id: 2,
    title: "Reach €4,000/month prop firm payout",
    category: "Trading",
    priority: "High",
    progress: 42,
    deadline: "Q4 2026",
    status: "Active",
    note: "Scale safely with 0.5% risk and low drawdown execution.",
    milestones: ["Pass 100k", "Add second 100k", "Track monthly average"],
  },
  {
    id: 3,
    title: "Build StoicOS MVP",
    category: "Product",
    priority: "High",
    progress: 9,
    deadline: "30 days",
    status: "Planning",
    note: "Start with Goals only. Add notes, tasks, habits, and reviews later.",
    milestones: ["Goals CRUD", "Supabase auth", "Vercel deploy"],
  },
];

function ProgressRing({ value }) {
  const radius = 34;
  const stroke = 7;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative h-20 w-20">
      <svg height="80" width="80" className="-rotate-90">
        <circle
          stroke="rgba(14, 165, 233, 0.12)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx="40"
          cy="40"
        />
        <circle
          stroke="url(#skyGoalGradient)"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset }}
          r={normalizedRadius}
          cx="40"
          cy="40"
        />
        <defs>
          <linearGradient id="skyGoalGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-slate-900">
        {value}%
      </div>
    </div>
  );
}

function GoalCard({ goal, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.45 }}
    >
      <Card className="group overflow-hidden rounded-[2rem] border border-sky-100/80 bg-white/75 shadow-[0_24px_80px_rgba(14,165,233,0.14)] backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white/90">
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-5">
            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
                  {goal.category}
                </span>
                <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                  {goal.priority}
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-500">
                  {goal.status}
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                {goal.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                {goal.note}
              </p>
            </div>
            <button className="rounded-full p-2 text-slate-400 transition hover:bg-sky-50 hover:text-sky-700">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-[auto_1fr_auto] md:items-center">
            <ProgressRing value={goal.progress} />
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                <CircleDot size={13} /> Milestones
              </div>
              <div className="flex flex-wrap gap-2">
                {goal.milestones.map((item) => (
                  <span
                    key={item}
                    className="rounded-2xl border border-sky-100 bg-sky-50/70 px-3 py-2 text-sm text-slate-600"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-sky-100 bg-white/80 px-4 py-3 text-right shadow-sm">
              <div className="flex items-center justify-end gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                <Calendar size={14} /> Due
              </div>
              <div className="mt-1 text-sm font-medium text-slate-900">
                {goal.deadline}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function StoicOSGoalsMockupSkyBlue() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => goals.filter((g) => g.title.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <div className="min-h-screen overflow-hidden bg-[#eef9ff] text-slate-950">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-8%] top-[-18%] h-[620px] w-[620px] rounded-full bg-sky-300/35 blur-3xl" />
        <div className="absolute bottom-[-15%] right-[-10%] h-[620px] w-[620px] rounded-full bg-cyan-200/50 blur-3xl" />
        <div className="absolute left-[38%] top-[12%] h-[420px] w-[420px] rounded-full bg-violet-200/30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.9),transparent_42%)]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl gap-6 px-6 py-6">
        <aside className="hidden w-72 shrink-0 rounded-[2rem] border border-white/80 bg-white/65 p-5 shadow-[0_24px_80px_rgba(14,165,233,0.12)] backdrop-blur-2xl lg:block">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-cyan-300 to-violet-300 text-white shadow-lg shadow-sky-300/40">
              <Sparkles size={21} />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight text-slate-950">
                StoicOS
              </div>
              <div className="text-xs text-slate-400">Life operating system</div>
            </div>
          </div>

          <nav className="space-y-2">
            {["Goals", "Notes", "Tasks", "Habits", "Reviews"].map((item, i) => (
              <div
                key={item}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition ${
                  i === 0
                    ? "bg-slate-950 text-white shadow-xl shadow-sky-300/20"
                    : "text-slate-500 hover:bg-sky-50 hover:text-slate-900"
                }`}
              >
                <span>{item}</span>
                {i === 0 && <ArrowUpRight size={16} />}
              </div>
            ))}
          </nav>

          <div className="mt-10 rounded-3xl border border-sky-100 bg-sky-50/80 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-sky-700">
              <Flame size={16} /> Daily Principle
            </div>
            <p className="text-sm leading-6 text-slate-500">
              “You have power over your mind — not outside events.”
            </p>
          </div>
        </aside>

        <main className="flex-1">
          <header className="mb-7 overflow-hidden rounded-[2rem] border border-white/80 bg-white/65 p-6 shadow-[0_24px_80px_rgba(14,165,233,0.12)] backdrop-blur-2xl">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs text-sky-700">
                  <Target size={14} /> Goals Module MVP
                </div>
                <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-slate-950 md:text-6xl">
                  Command your direction.
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500">
                  Capture your goals, define milestones, track progress, and keep your highest priorities visible every day.
                </p>
              </div>
              <Button className="h-12 rounded-2xl bg-slate-950 px-5 text-white shadow-xl shadow-sky-300/25 hover:bg-slate-800">
                <Plus className="mr-2 h-4 w-4" /> Add Goal
              </Button>
            </div>
          </header>

          <section className="mb-6 grid gap-4 md:grid-cols-3">
            {[
              ["Active Goals", "03", Target],
              ["Average Progress", "23%", Trophy],
              ["Completed", "00", CheckCircle2],
            ].map(([label, value, Icon]) => (
              <Card
                key={label}
                className="rounded-3xl border border-white/80 bg-white/65 shadow-[0_18px_60px_rgba(14,165,233,0.10)] backdrop-blur-2xl"
              >
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <div className="text-sm text-slate-400">{label}</div>
                    <div className="mt-1 text-3xl font-semibold text-slate-950">
                      {value}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-sky-50 p-3 text-sky-600">
                    <Icon size={22} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="mb-6 flex flex-col gap-3 rounded-3xl border border-white/80 bg-white/65 p-3 shadow-[0_18px_60px_rgba(14,165,233,0.10)] backdrop-blur-2xl md:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-sky-100 bg-white/80 px-4 py-3">
              <Search size={18} className="text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search goals..."
                className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>
            <button className="flex items-center justify-center gap-2 rounded-2xl border border-sky-100 bg-white/70 px-4 py-3 text-sm text-slate-600 hover:bg-sky-50">
              <Filter size={17} /> Filter
            </button>
          </section>

          <div className="space-y-4">
            {filtered.map((goal, index) => (
              <GoalCard key={goal.id} goal={goal} index={index} />
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-sky-100 bg-white/55 p-5 text-sm text-slate-500 backdrop-blur-2xl">
            <div className="mb-2 flex items-center gap-2 font-medium text-slate-800">
              <Gem size={16} className="text-sky-600" /> Mockup Notes for Codex
            </div>
            <p>
              Build this first as the Goals module only. Use Supabase table fields like title, note, category, priority, status, progress, deadline, and milestones. Later modules can reuse the same sidebar shell.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
