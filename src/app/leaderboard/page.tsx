"use client";

import { useState } from "react";
import { truncateWallet } from "@/lib/utils";
import TierBadge from "@/components/TierBadge";
import { Trophy, Medal, Search } from "lucide-react";
import { Tier } from "@/lib/types";

interface LeaderboardEntry {
  rank: number;
  wallet: string;
  fairscore: number;
  tier: Tier;
  badges: number;
}

const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, wallet: "5xLMtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgBB", fairscore: 91.2, tier: "platinum", badges: 8 },
  { rank: 2, wallet: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU", fairscore: 87.4, tier: "platinum", badges: 7 },
  { rank: 3, wallet: "3bNqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 82.1, tier: "platinum", badges: 6 },
  { rank: 4, wallet: "9kMqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 71.0, tier: "gold", badges: 5 },
  { rank: 5, wallet: "2mPqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 67.8, tier: "gold", badges: 5 },
  { rank: 6, wallet: "8dLqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 65.3, tier: "gold", badges: 4 },
  { rank: 7, wallet: "4fNqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 58.9, tier: "gold", badges: 4 },
  { rank: 8, wallet: "6gOqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 52.4, tier: "gold", badges: 3 },
  { rank: 9, wallet: "1aPqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 44.2, tier: "silver", badges: 3 },
  { rank: 10, wallet: "7bQqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 41.8, tier: "silver", badges: 2 },
  { rank: 11, wallet: "5cRqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 38.1, tier: "silver", badges: 2 },
  { rank: 12, wallet: "3dSqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 35.6, tier: "silver", badges: 2 },
  { rank: 13, wallet: "9eTqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 28.3, tier: "silver", badges: 1 },
  { rank: 14, wallet: "2fUqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 22.7, tier: "bronze", badges: 1 },
  { rank: 15, wallet: "8gVqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg", fairscore: 18.4, tier: "bronze", badges: 0 },
];

const RANK_STYLES: Record<number, string> = {
  1: "text-yellow-500",
  2: "text-slate-400",
  3: "text-amber-600",
};

export default function LeaderboardPage() {
  const [search, setSearch] = useState("");

  const filtered = search
    ? MOCK_LEADERBOARD.filter((e) =>
        e.wallet.toLowerCase().includes(search.toLowerCase()),
      )
    : MOCK_LEADERBOARD;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            <Trophy size={24} className="text-yellow-500" />
            Reputation Leaderboard
          </h1>
          <p className="text-sm text-zinc-500">
            Top wallets ranked by FairScore — the most trusted contributors
          </p>
        </div>
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search wallet..."
            className="rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-4 text-sm text-zinc-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
          />
        </div>
      </div>

      {/* Top 3 Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {MOCK_LEADERBOARD.slice(0, 3).map((entry) => (
          <div
            key={entry.wallet}
            className={`relative overflow-hidden rounded-2xl border bg-white p-6 text-center dark:bg-zinc-950 ${
              entry.rank === 1
                ? "border-yellow-300 shadow-lg shadow-yellow-100"
                : entry.rank === 2
                  ? "border-slate-300"
                  : "border-amber-300"
            }`}
          >
            <div
              className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full text-2xl font-black ${RANK_STYLES[entry.rank]}`}
            >
              {entry.rank === 1 ? (
                <Trophy size={28} />
              ) : (
                <Medal size={28} />
              )}
            </div>
            <p className="mb-1 text-sm font-mono text-zinc-500">
              {truncateWallet(entry.wallet, 6)}
            </p>
            <p className="mb-2 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              {entry.fairscore.toFixed(1)}
            </p>
            <TierBadge tier={entry.tier} />
            <p className="mt-2 text-xs text-zinc-400">
              {entry.badges} badges earned
            </p>
          </div>
        ))}
      </div>

      {/* Full Table */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-100 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/50">
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Rank
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Wallet
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                FairScore
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Tier
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Badges
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry) => (
              <tr
                key={entry.wallet}
                className="border-b border-zinc-50 transition-colors hover:bg-zinc-50/80 last:border-0 dark:border-zinc-800/50 dark:hover:bg-zinc-900/50"
              >
                <td className="px-6 py-4">
                  <span
                    className={`text-sm font-bold ${RANK_STYLES[entry.rank] || "text-zinc-400"}`}
                  >
                    #{entry.rank}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono text-sm text-zinc-700 dark:text-zinc-300">
                  {truncateWallet(entry.wallet, 6)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-16 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-violet-500"
                        style={{ width: `${entry.fairscore}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {entry.fairscore.toFixed(1)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <TierBadge tier={entry.tier} size="sm" />
                </td>
                <td className="px-6 py-4 text-sm text-zinc-500">
                  {entry.badges}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
