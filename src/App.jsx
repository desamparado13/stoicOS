import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  CircleDot,
  Filter,
  Flame,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const goals = [
  {
    id: 1,
    title: "Migrate to Spain through Digital Nomad Visa",
    category: "Life",
    priority: "North Star",
    progress: 18,
    deadline: "Dec 2027",
    status: "Active",
    note: "Build 6-12 months of clean payout history and stable remote income.",
    milestones: ["EUR 4k monthly target", "3-5 funded accounts", "Emergency fund"],
  },
  {
    id: 2,
    title: "Reach EUR 4,000/month prop firm payout",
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
    note: "Start with goals, then connect notes, tasks, habits, and reviews.",
    milestones: ["Goals CRUD", "Supabase auth", "Vercel deploy"],
  },
];

const navItems = ["Goals", "Notes", "Tasks", "Habits", "Reviews"];
const stats = [
  ["Active Goals", "03", Target],
  ["Average Progress", "23%", Trophy],
  ["Completed", "00", CheckCircle2],
];

function ProgressRing({ value }) {
  const radius = 34;
  const stroke = 7;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative h-20 w-20 shrink-0">
      <svg height="80" width="80" className="-rotate-90" aria-hidden="true">
        <circle
          stroke="rgba(14, 165, 233, 0.14)"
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
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-slate-950">
        {value}%
      </div>
    </div>
  );
}

function GoalCard({ goal, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
    >
      <Card className="overflow-hidden transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white">
        <CardContent className="p-5 sm:p-6">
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
              <h2 className="text-lg font-semibold tracking-tight text-slate-950 sm:text-xl">
                {goal.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                {goal.note}
              </p>
            </div>
            <Button
              aria-label={`Open actions for ${goal.title}`}
              className="h-9 w-9 shrink-0 border border-transparent p-0 text-slate-400 hover:border-sky-100 hover:bg-sky-50 hover:text-sky-700"
            >
              <MoreHorizontal size={20} />
            </Button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-[auto_1fr_auto] md:items-center">
            <ProgressRing value={goal.progress} />
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400">
                <CircleDot size={13} /> Milestones
              </div>
              <div className="flex flex-wrap gap-2">
                {goal.milestones.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-sky-100 bg-sky-50/80 px-3 py-2 text-sm text-slate-600"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-sky-100 bg-white px-4 py-3 text-left shadow-sm md:text-right">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400 md:justify-end">
                <Calendar size={14} /> Due
              </div>
              <div className="mt-1 text-sm font-medium text-slate-900">
                {goal.deadline}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.article>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const filteredGoals = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return goals;
    }

    return goals.filter((goal) =>
      [goal.title, goal.category, goal.priority, goal.status]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query]);

  return (
    <div className="min-h-screen overflow-hidden bg-[#eef7fb] text-slate-950">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.82)_0%,rgba(238,247,251,0.7)_46%,rgba(224,242,254,0.6)_100%)]" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-px bg-sky-200" />

      <div className="relative mx-auto flex max-w-7xl gap-5 px-4 py-4 sm:px-6 lg:py-6">
        <aside className="hidden w-72 shrink-0 rounded-lg border border-white/80 bg-white/75 p-5 shadow-panel backdrop-blur-xl 2xl:block">
          <div className="mb-9 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-950 text-white shadow-lg shadow-sky-300/30">
              <Sparkles size={21} />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight text-slate-950">
                StoicOS
              </div>
              <div className="text-xs text-slate-400">Life operating system</div>
            </div>
          </div>

          <nav className="space-y-2" aria-label="Primary navigation">
            {navItems.map((item, index) => (
              <button
                key={item}
                className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm transition ${
                  index === 0
                    ? "bg-slate-950 text-white shadow-xl shadow-sky-300/20"
                    : "text-slate-500 hover:bg-sky-50 hover:text-slate-900"
                }`}
                type="button"
              >
                <span>{item}</span>
                {index === 0 && <ArrowUpRight size={16} />}
              </button>
            ))}
          </nav>

          <div className="mt-9 rounded-lg border border-sky-100 bg-sky-50/80 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-sky-700">
              <Flame size={16} /> Daily Principle
            </div>
            <p className="text-sm leading-6 text-slate-500">
              You have power over your mind, not outside events.
            </p>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="mb-5 rounded-lg border border-white/80 bg-white/75 p-5 shadow-panel backdrop-blur-xl sm:p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs text-sky-700">
                  <Target size={14} /> Goals Module MVP
                </div>
                <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl xl:text-5xl">
                  Command your direction.
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500">
                  Capture goals, define milestones, track progress, and keep
                  the highest priorities visible every day.
                </p>
              </div>
              <Button className="h-11 gap-2 bg-slate-950 px-5 text-white shadow-xl shadow-sky-300/25 hover:bg-slate-800">
                <Plus className="h-4 w-4" /> Add Goal
              </Button>
            </div>
          </header>

          <section className="mb-5 grid gap-4 md:grid-cols-3" aria-label="Goal statistics">
            {stats.map(([label, value, Icon]) => (
              <Card key={label}>
                <CardContent className="flex min-h-28 items-center justify-between p-5">
                  <div>
                    <div className="text-sm text-slate-400">{label}</div>
                    <div className="mt-1 text-3xl font-semibold text-slate-950">
                      {value}
                    </div>
                  </div>
                  <div className="rounded-lg bg-sky-50 p-3 text-sky-600">
                    <Icon size={22} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="mb-5 flex flex-col gap-3 rounded-lg border border-white/80 bg-white/75 p-3 shadow-panel backdrop-blur-xl md:flex-row">
            <label className="flex flex-1 items-center gap-3 rounded-lg border border-sky-100 bg-white px-4 py-3">
              <Search size={18} className="text-slate-400" />
              <span className="sr-only">Search goals</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search goals..."
                className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </label>
            <Button className="h-12 gap-2 border border-sky-100 bg-white px-4 text-slate-600 hover:bg-sky-50">
              <Filter size={17} /> Filter
            </Button>
          </section>

          <div className="space-y-4">
            {filteredGoals.map((goal, index) => (
              <GoalCard key={goal.id} goal={goal} index={index} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
