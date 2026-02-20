"use client";

import Link from "next/link";
import { Proposal } from "@/lib/types";
import { truncateWallet, timeRemaining, cn } from "@/lib/utils";
import TierBadge from "./TierBadge";
import { Clock, Users, ArrowRight } from "lucide-react";

const STATUS_STYLES = {
  active: "bg-green-50 text-green-700 border-green-200",
  passed: "bg-blue-50 text-blue-700 border-blue-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
  closed: "bg-zinc-100 text-zinc-500 border-zinc-200",
};

export default function ProposalCard({ proposal }: { proposal: Proposal }) {
  const total = proposal.votesFor + proposal.votesAgainst;
  const forPct = total > 0 ? (proposal.votesFor / total) * 100 : 50;

  return (
    <Link
      href={`/proposals/${proposal.id}`}
      className="group block rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:border-violet-300 hover:shadow-lg hover:shadow-violet-100/50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-violet-800"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
              STATUS_STYLES[proposal.status],
            )}
          >
            {proposal.status}
          </span>
          <TierBadge tier={proposal.requiredTier} size="sm" />
          {proposal.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
        <ArrowRight
          size={16}
          className="mt-1 shrink-0 text-zinc-300 transition-transform group-hover:translate-x-1 group-hover:text-violet-500"
        />
      </div>

      <h3 className="mb-2 text-lg font-semibold text-zinc-900 group-hover:text-violet-700 dark:text-zinc-50 dark:group-hover:text-violet-300">
        {proposal.title}
      </h3>

      <p className="mb-4 line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400">
        {proposal.description}
      </p>

      <div className="mb-3 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-violet-600 transition-all"
          style={{ width: `${forPct}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Users size={13} />
            {proposal.voterCount} voters
          </span>
          <span>
            {proposal.votesFor.toFixed(1)} for / {proposal.votesAgainst.toFixed(1)} against
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span>{truncateWallet(proposal.author)}</span>
          <span className="flex items-center gap-1">
            <Clock size={13} />
            {timeRemaining(proposal.endsAt)}
          </span>
        </div>
      </div>
    </Link>
  );
}
