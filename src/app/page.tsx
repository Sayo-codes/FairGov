"use client";

import Link from "next/link";
import {
  Shield,
  Vote,
  BarChart3,
  Lock,
  Zap,
  Users,
  ArrowRight,
  Scale,
  Trophy,
  Eye,
} from "lucide-react";

const FEATURES = [
  {
    icon: Shield,
    title: "Reputation-Weighted Voting",
    description:
      "Your FairScore IS your voting power. No token purchases needed — just genuine onchain activity. Higher reputation means greater influence.",
  },
  {
    icon: Lock,
    title: "Tier-Gated Access",
    description:
      "Only Gold+ wallets can create proposals. Voting eligibility is set per-proposal. Sybils and bots are automatically filtered out.",
  },
  {
    icon: Scale,
    title: "Anti-Sybil Governance",
    description:
      "FairScale's neural network scores 13M+ transactions to surface real humans. No more whale dominance or bot manipulation.",
  },
  {
    icon: Zap,
    title: "Real-Time Scoring",
    description:
      "Scores update every 24 hours. Your governance power reflects your latest onchain behavior, not a static snapshot.",
  },
  {
    icon: Trophy,
    title: "Badge Recognition",
    description:
      "Earn badges like Diamond Hands, DeFi Native, and Early Adopter. Visible across your governance profile for social proof.",
  },
  {
    icon: Eye,
    title: "Full Transparency",
    description:
      "Every vote is weighted publicly. See exactly how reputation influenced each outcome. No hidden mechanics.",
  },
];

const TIERS = [
  {
    name: "Bronze",
    range: "0–24",
    color: "from-amber-600 to-amber-700",
    border: "border-amber-300",
    perks: ["View proposals", "Follow discussions"],
  },
  {
    name: "Silver",
    range: "25–49",
    color: "from-slate-400 to-slate-500",
    border: "border-slate-300",
    perks: ["Vote on open proposals", "Earn participation badges"],
  },
  {
    name: "Gold",
    range: "50–74",
    color: "from-yellow-500 to-yellow-600",
    border: "border-yellow-400",
    perks: ["Create proposals", "Set vote requirements", "Full governance access"],
  },
  {
    name: "Platinum",
    range: "75–100",
    color: "from-violet-500 to-violet-600",
    border: "border-violet-400",
    perks: ["Maximum vote weight", "Proposal sponsorship", "Community leadership"],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-indigo-50 dark:from-zinc-950 dark:via-zinc-950 dark:to-violet-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-200/30 via-transparent to-transparent dark:from-violet-900/20" />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 sm:pt-32">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-700 dark:border-violet-800 dark:bg-violet-950 dark:text-violet-300">
              <Shield size={14} />
              Powered by FairScale Reputation Infrastructure
            </div>

            <h1 className="mb-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl dark:text-zinc-50">
              Governance by{" "}
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Reputation
              </span>
              , Not Wealth
            </h1>

            <p className="mb-10 max-w-2xl text-lg text-zinc-600 sm:text-xl dark:text-zinc-400">
              FairGov replaces token-weighted voting with reputation-weighted governance.
              Your onchain history is your credential. Real contributors get real influence.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition-all hover:bg-violet-700 hover:shadow-violet-300 dark:shadow-none"
              >
                Check Your Score
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/proposals"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3.5 font-semibold text-zinc-900 transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
              >
                <Vote size={18} />
                Browse Proposals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-zinc-100 bg-zinc-50/50 py-20 dark:border-zinc-900 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              How It Works
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400">
              Three steps to fair, reputation-driven governance
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Connect Wallet",
                desc: "Link your Solana wallet. Your FairScore is fetched instantly from FairScale's API.",
              },
              {
                step: "02",
                title: "Get Scored",
                desc: "13M+ transactions analyzed by a neural network. Your tier (Bronze → Platinum) determines access.",
              },
              {
                step: "03",
                title: "Govern",
                desc: "Vote on proposals weighted by your reputation. Create proposals if you're Gold+. Shape the community.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950">
                <span className="mb-4 block text-4xl font-black text-violet-200 dark:text-violet-900">
                  {step}
                </span>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {title}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              FairScore at the Core
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400">
              Not a badge on a page — it&apos;s the engine of every decision
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:border-violet-300 hover:shadow-lg hover:shadow-violet-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-violet-800"
              >
                <div className="mb-4 inline-flex rounded-xl bg-violet-50 p-3 text-violet-600 dark:bg-violet-950 dark:text-violet-400">
                  <Icon size={24} />
                </div>
                <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tier System */}
      <section className="border-t border-zinc-100 bg-zinc-50/50 py-20 dark:border-zinc-900 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              Reputation Tier System
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400">
              Your FairScore unlocks governance capabilities
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TIERS.map(({ name, range, color, border, perks }) => (
              <div
                key={name}
                className={`rounded-2xl border bg-white p-6 dark:bg-zinc-950 ${border}`}
              >
                <div
                  className={`mb-4 inline-block rounded-lg bg-gradient-to-r ${color} px-3 py-1 text-sm font-bold text-white`}
                >
                  {name}
                </div>
                <p className="mb-3 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                  {range}
                </p>
                <ul className="space-y-1.5">
                  {perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            Ready to Govern with Reputation?
          </h2>
          <p className="mb-8 text-zinc-500 dark:text-zinc-400">
            Connect your Solana wallet and see your governance power in real time.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-violet-200 transition-all hover:bg-violet-700 dark:shadow-none"
          >
            Launch Dashboard
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
