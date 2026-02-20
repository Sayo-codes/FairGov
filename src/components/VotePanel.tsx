"use client";

import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletScore } from "@/hooks/useWalletScore";
import { Proposal } from "@/lib/types";
import { tierMeetsMinimum, cn, TIER_CONFIG } from "@/lib/utils";
import TierBadge from "./TierBadge";
import { ThumbsUp, ThumbsDown, Lock, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

export default function VotePanel({ proposal }: { proposal: Proposal }) {
  const { publicKey } = useWallet();
  const wallet = publicKey?.toBase58() ?? null;
  const { score, loading: scoreLoading } = useWalletScore(wallet);
  const [voting, setVoting] = useState(false);
  const [voted, setVoted] = useState<"for" | "against" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canVote =
    score && tierMeetsMinimum(score.tier, proposal.requiredTier) && proposal.status === "active";
  const total = proposal.votesFor + proposal.votesAgainst;
  const forPct = total > 0 ? (proposal.votesFor / total) * 100 : 50;

  async function handleVote(choice: "for" | "against") {
    if (!wallet || !canVote) return;
    setVoting(true);
    setError(null);

    try {
      const res = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wallet, proposalId: proposal.id, choice }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setVoted(choice);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to vote");
    } finally {
      setVoting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Cast Your Vote
      </h3>

      {!wallet && (
        <div className="flex items-center gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800 dark:bg-amber-950 dark:text-amber-200">
          <Lock size={18} />
          Connect your wallet to vote on this proposal.
        </div>
      )}

      {wallet && scoreLoading && (
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Loader2 size={16} className="animate-spin" />
          Verifying your reputation...
        </div>
      )}

      {wallet && score && !canVote && proposal.status === "active" && (
        <div className="space-y-3">
          <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-800 dark:bg-red-950 dark:text-red-200">
            <AlertCircle size={18} />
            <div>
              <p className="font-medium">Insufficient reputation</p>
              <p>
                This proposal requires{" "}
                <span className="font-semibold capitalize">{proposal.requiredTier}</span> tier.
                You are currently <TierBadge tier={score.tier} size="sm" />.
              </p>
            </div>
          </div>
        </div>
      )}

      {voted && (
        <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-800 dark:bg-green-950 dark:text-green-200">
          <CheckCircle2 size={18} />
          <div>
            <p className="font-medium">Vote recorded!</p>
            <p>
              You voted <span className="font-semibold">{voted}</span> with weight{" "}
              <span className="font-semibold">{score?.fairscore.toFixed(1)}</span>.
            </p>
          </div>
        </div>
      )}

      {wallet && canVote && !voted && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            Your vote weight: <span className="font-bold text-zinc-900 dark:text-zinc-50">{score.fairscore.toFixed(1)}</span>
            <TierBadge tier={score.tier} size="sm" />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => handleVote("for")}
              disabled={voting}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-50"
            >
              {voting ? <Loader2 size={18} className="animate-spin" /> : <ThumbsUp size={18} />}
              Vote For
            </button>
            <button
              onClick={() => handleVote("against")}
              disabled={voting}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
            >
              {voting ? <Loader2 size={18} className="animate-spin" /> : <ThumbsDown size={18} />}
              Vote Against
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      <div className="mt-6 space-y-2">
        <div className="flex justify-between text-sm font-medium">
          <span className="text-green-600">For: {proposal.votesFor.toFixed(1)}</span>
          <span className="text-red-600">Against: {proposal.votesAgainst.toFixed(1)}</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400 transition-all"
            style={{ width: `${forPct}%` }}
          />
        </div>
        <p className="text-center text-xs text-zinc-500">
          {proposal.voterCount} total voters &middot; {total.toFixed(1)} weighted votes
        </p>
      </div>
    </div>
  );
}
