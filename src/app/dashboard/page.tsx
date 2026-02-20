"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useWalletScore } from "@/hooks/useWalletScore";
import ScoreRing from "@/components/ScoreRing";
import BadgeGrid from "@/components/BadgeGrid";
import FeatureRadar from "@/components/FeatureRadar";
import TierBadge from "@/components/TierBadge";
import { TIER_CONFIG, tierMeetsMinimum, formatDate, formatScore } from "@/lib/utils";
import {
  Loader2,
  AlertCircle,
  Shield,
  Vote,
  PenLine,
  Clock,
  Activity,
  Wallet,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { publicKey } = useWallet();
  const wallet = publicKey?.toBase58() ?? null;
  const { score, loading, error } = useWalletScore(wallet);

  if (!wallet) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-32 text-center">
        <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 dark:bg-violet-950">
          <Wallet size={40} />
        </div>
        <h1 className="mb-3 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Connect Your Wallet
        </h1>
        <p className="mb-8 max-w-md text-zinc-500">
          Connect your Solana wallet to view your FairScore, reputation tier, badges,
          and governance power.
        </p>
        <div className="[&_button]:!rounded-xl [&_button]:!bg-violet-600 [&_button]:!px-6 [&_button]:!py-3 [&_button]:!text-base [&_button]:!font-semibold [&_button]:!text-white hover:[&_button]:!bg-violet-700">
          <WalletMultiButton />
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={36} className="animate-spin text-violet-600" />
          <p className="text-sm text-zinc-500">Fetching your reputation score...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-32 text-center">
        <AlertCircle size={48} className="mb-4 text-red-500" />
        <h2 className="mb-2 text-xl font-bold text-zinc-900 dark:text-zinc-50">
          Error Loading Score
        </h2>
        <p className="mb-6 text-sm text-zinc-500">{error}</p>
        <p className="text-xs text-zinc-400">
          Make sure your FAIRSCALE_API_KEY environment variable is set.
        </p>
      </div>
    );
  }

  if (!score) return null;

  const canCreateProposal = tierMeetsMinimum(score.tier, "gold");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Reputation Dashboard
        </h1>
        <p className="text-sm text-zinc-500">
          Your governance identity powered by FairScale
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Score Card */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-950 lg:row-span-2">
          <ScoreRing score={score.fairscore} tier={score.tier} size={200} />
          <div className="mt-4 space-y-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-400">Combined FairScore</p>
              <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {formatScore(score.fairscore)}
              </p>
            </div>
            <div className="flex justify-center gap-3">
              <div className="rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-900">
                <p className="text-xs text-zinc-400">Base</p>
                <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                  {formatScore(score.fairscore_base)}
                </p>
              </div>
              <div className="rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-900">
                <p className="text-xs text-zinc-400">Social</p>
                <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                  {formatScore(score.social_score)}
                </p>
              </div>
            </div>
            <p className="text-xs text-zinc-400">
              Updated {formatDate(score.timestamp)}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center gap-2 text-zinc-400">
              <Shield size={16} />
              <span className="text-xs uppercase tracking-wider">Tier</span>
            </div>
            <TierBadge tier={score.tier} size="lg" />
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center gap-2 text-zinc-400">
              <Activity size={16} />
              <span className="text-xs uppercase tracking-wider">Transactions</span>
            </div>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {score.features.tx_count?.toLocaleString() ?? "—"}
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center gap-2 text-zinc-400">
              <Clock size={16} />
              <span className="text-xs uppercase tracking-wider">Wallet Age</span>
            </div>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {score.features.wallet_age_days ?? "—"}
              <span className="text-base font-normal text-zinc-400"> days</span>
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center gap-2 text-zinc-400">
              <Activity size={16} />
              <span className="text-xs uppercase tracking-wider">Active Days</span>
            </div>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {score.features.active_days ?? "—"}
            </p>
          </div>
        </div>

        {/* Governance Access */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            <Vote size={20} />
            Governance Access
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-green-50 p-4 dark:bg-green-950">
              <p className="mb-1 text-sm font-medium text-green-800 dark:text-green-200">
                Voting Power
              </p>
              <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                {formatScore(score.fairscore)}
              </p>
              <p className="mt-1 text-xs text-green-600 dark:text-green-400">
                Your vote weight on every proposal
              </p>
            </div>
            <div
              className={`rounded-xl p-4 ${
                canCreateProposal
                  ? "bg-violet-50 dark:bg-violet-950"
                  : "bg-zinc-50 dark:bg-zinc-900"
              }`}
            >
              <p
                className={`mb-1 text-sm font-medium ${
                  canCreateProposal
                    ? "text-violet-800 dark:text-violet-200"
                    : "text-zinc-500"
                }`}
              >
                Proposal Creation
              </p>
              {canCreateProposal ? (
                <>
                  <div className="flex items-center gap-2 text-violet-700 dark:text-violet-300">
                    <PenLine size={20} />
                    <span className="text-lg font-bold">Unlocked</span>
                  </div>
                  <Link
                    href="/proposals"
                    className="mt-2 inline-block text-xs font-medium text-violet-600 hover:underline"
                  >
                    Create a proposal →
                  </Link>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Shield size={20} />
                    <span className="text-lg font-bold">Locked</span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Requires Gold tier (FairScore 50+)
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Feature Radar */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Reputation Breakdown
          </h2>
          <FeatureRadar features={score.features} tier={score.tier} />
        </div>

        {/* Badges */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Badges ({score.badges.length})
          </h2>
          <BadgeGrid badges={score.badges} />
        </div>
      </div>
    </div>
  );
}
