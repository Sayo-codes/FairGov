import { NextRequest, NextResponse } from "next/server";
import { castVote, hasVoted, getProposal } from "@/lib/proposals-store";
import { getWalletScore } from "@/lib/fairscale";
import { tierMeetsMinimum } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { wallet, proposalId, choice } = body;

    if (!wallet || !proposalId || !choice) {
      return NextResponse.json(
        { error: "wallet, proposalId, and choice are required" },
        { status: 400 },
      );
    }

    if (choice !== "for" && choice !== "against") {
      return NextResponse.json(
        { error: "choice must be 'for' or 'against'" },
        { status: 400 },
      );
    }

    const proposal = getProposal(proposalId);
    if (!proposal) {
      return NextResponse.json(
        { error: "Proposal not found" },
        { status: 404 },
      );
    }

    if (proposal.status !== "active") {
      return NextResponse.json(
        { error: "Proposal is no longer active" },
        { status: 400 },
      );
    }

    if (hasVoted(proposalId, wallet)) {
      return NextResponse.json(
        { error: "You have already voted on this proposal" },
        { status: 409 },
      );
    }

    let score;
    try {
      score = await getWalletScore(wallet);
    } catch {
      return NextResponse.json(
        { error: "Could not verify wallet reputation" },
        { status: 502 },
      );
    }

    if (!tierMeetsMinimum(score.tier, proposal.requiredTier)) {
      return NextResponse.json(
        {
          error: `This proposal requires ${proposal.requiredTier} tier or above to vote`,
          currentTier: score.tier,
          requiredTier: proposal.requiredTier,
        },
        { status: 403 },
      );
    }

    const vote = castVote(proposalId, wallet, choice, score.fairscore);
    if (!vote) {
      return NextResponse.json(
        { error: "Failed to cast vote" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ...vote,
      message: `Vote cast with weight ${score.fairscore.toFixed(1)} (${score.tier} tier)`,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }
}
