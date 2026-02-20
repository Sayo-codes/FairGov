"use client";

import { useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletScore } from "@/hooks/useWalletScore";
import { Proposal, Tier } from "@/lib/types";
import { tierMeetsMinimum } from "@/lib/utils";
import ProposalCard from "@/components/ProposalCard";
import TierBadge from "@/components/TierBadge";
import {
  Vote,
  Plus,
  Loader2,
  Filter,
  Shield,
  X,
} from "lucide-react";

export default function ProposalsPage() {
  const { publicKey } = useWallet();
  const wallet = publicKey?.toBase58() ?? null;
  const { score } = useWalletScore(wallet);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    fetch("/api/proposals")
      .then((r) => r.json())
      .then(setProposals)
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    filterStatus === "all"
      ? proposals
      : proposals.filter((p) => p.status === filterStatus);

  const canCreate = score && tierMeetsMinimum(score.tier, "gold");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            <Vote size={24} />
            Governance Proposals
          </h1>
          <p className="text-sm text-zinc-500">
            Vote on proposals weighted by your FairScore reputation
          </p>
        </div>
        <div className="flex items-center gap-3">
          {score && <TierBadge tier={score.tier} />}
          <button
            onClick={() => canCreate && setShowCreate(true)}
            disabled={!canCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            title={
              canCreate
                ? "Create new proposal"
                : "Requires Gold tier or above"
            }
          >
            <Plus size={16} />
            New Proposal
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex items-center gap-2">
        <Filter size={14} className="text-zinc-400" />
        {["all", "active", "passed", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
              filterStatus === status
                ? "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={24} className="animate-spin text-violet-600" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-200 py-20 text-center dark:border-zinc-800">
          <Vote size={32} className="mx-auto mb-3 text-zinc-300" />
          <p className="text-zinc-500">No proposals found</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((proposal) => (
            <ProposalCard key={proposal.id} proposal={proposal} />
          ))}
        </div>
      )}

      {/* Create Proposal Modal */}
      {showCreate && <CreateProposalModal onClose={() => setShowCreate(false)} wallet={wallet!} onCreated={(p) => { setProposals((prev) => [p, ...prev]); setShowCreate(false); }} />}
    </div>
  );
}

function CreateProposalModal({
  onClose,
  wallet,
  onCreated,
}: {
  onClose: () => void;
  wallet: string;
  onCreated: (p: Proposal) => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requiredTier, setRequiredTier] = useState<Tier>("bronze");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wallet,
          title,
          description,
          requiredTier,
          tags: [],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      onCreated(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create proposal");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-zinc-950">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            Create Proposal
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
              placeholder="Proposal title..."
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
              placeholder="Describe your proposal..."
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Minimum Tier to Vote
            </label>
            <div className="flex gap-2">
              {(["bronze", "silver", "gold", "platinum"] as Tier[]).map(
                (tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setRequiredTier(tier)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                      requiredTier === tier
                        ? "border-violet-500 bg-violet-50 text-violet-700"
                        : "border-zinc-200 text-zinc-500 hover:bg-zinc-50"
                    }`}
                  >
                    {tier}
                  </button>
                ),
              )}
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-zinc-200 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || !title || !description}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {submitting && <Loader2 size={14} className="animate-spin" />}
              Create Proposal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
