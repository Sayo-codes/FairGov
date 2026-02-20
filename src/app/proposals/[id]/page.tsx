"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Proposal } from "@/lib/types";
import { truncateWallet, formatDate, timeRemaining } from "@/lib/utils";
import TierBadge from "@/components/TierBadge";
import VotePanel from "@/components/VotePanel";
import {
  ArrowLeft,
  Loader2,
  Clock,
  Users,
  User,
  AlertCircle,
} from "lucide-react";

export default function ProposalDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch("/api/proposals")
      .then((r) => r.json())
      .then((proposals: Proposal[]) => {
        const found = proposals.find((p) => p.id === id);
        setProposal(found ?? null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 size={24} className="animate-spin text-violet-600" />
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-32 text-center">
        <AlertCircle size={48} className="mb-4 text-zinc-300" />
        <h2 className="mb-2 text-xl font-bold text-zinc-900 dark:text-zinc-50">
          Proposal Not Found
        </h2>
        <Link href="/proposals" className="text-sm text-violet-600 hover:underline">
          ← Back to proposals
        </Link>
      </div>
    );
  }

  const total = proposal.votesFor + proposal.votesAgainst;
  const forPct = total > 0 ? (proposal.votesFor / total) * 100 : 50;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link
        href="/proposals"
        className="mb-6 inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50"
      >
        <ArrowLeft size={16} />
        Back to proposals
      </Link>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${
                  proposal.status === "active"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : proposal.status === "passed"
                      ? "border-blue-200 bg-blue-50 text-blue-700"
                      : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {proposal.status}
              </span>
              <TierBadge tier={proposal.requiredTier} size="sm" />
              {proposal.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {proposal.title}
            </h1>

            <p className="mb-8 whitespace-pre-wrap leading-relaxed text-zinc-600 dark:text-zinc-400">
              {proposal.description}
            </p>

            <div className="grid grid-cols-2 gap-4 border-t border-zinc-100 pt-6 dark:border-zinc-800 sm:grid-cols-4">
              <div>
                <p className="text-xs text-zinc-400">Author</p>
                <div className="mt-1 flex items-center gap-1">
                  <User size={14} className="text-zinc-400" />
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    {truncateWallet(proposal.author)}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Author Score</p>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  {proposal.authorScore.toFixed(1)}{" "}
                  <TierBadge tier={proposal.authorTier} size="sm" />
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Created</p>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  {formatDate(proposal.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Time Left</p>
                <div className="mt-1 flex items-center gap-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  <Clock size={14} className="text-zinc-400" />
                  {timeRemaining(proposal.endsAt)}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Current Results
            </h2>
            <div className="mb-4 space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-green-600">For</span>
                  <span className="text-zinc-500">
                    {proposal.votesFor.toFixed(1)} ({forPct.toFixed(1)}%)
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-green-500 transition-all"
                    style={{ width: `${forPct}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-red-600">Against</span>
                  <span className="text-zinc-500">
                    {proposal.votesAgainst.toFixed(1)} ({(100 - forPct).toFixed(1)}%)
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-red-500 transition-all"
                    style={{ width: `${100 - forPct}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 border-t border-zinc-100 pt-4 text-sm text-zinc-500 dark:border-zinc-800">
              <span className="flex items-center gap-1">
                <Users size={14} />
                {proposal.voterCount} voters
              </span>
              <span>{total.toFixed(1)} total weighted votes</span>
            </div>
          </div>
        </div>

        {/* Vote Panel */}
        <div className="lg:col-span-2">
          <VotePanel proposal={proposal} />

          <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              How Voting Works
            </h3>
            <ul className="space-y-2 text-xs text-zinc-500">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                Your vote is weighted by your FairScore — higher reputation = more influence.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                Minimum tier: <TierBadge tier={proposal.requiredTier} size="sm" />
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                One vote per wallet. Votes cannot be changed.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                Results determined by total weighted votes when the proposal ends.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
