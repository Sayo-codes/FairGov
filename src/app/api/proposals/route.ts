import { NextRequest, NextResponse } from "next/server";
import { getProposals, createProposal } from "@/lib/proposals-store";
import { getWalletScore } from "@/lib/fairscale";
import { tierMeetsMinimum } from "@/lib/utils";

export async function GET() {
  const proposals = getProposals();
  return NextResponse.json(proposals);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { wallet, title, description, requiredTier, endsAt, tags } = body;

    if (!wallet || !title || !description) {
      return NextResponse.json(
        { error: "wallet, title, and description are required" },
        { status: 400 },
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

    if (!tierMeetsMinimum(score.tier, "gold")) {
      return NextResponse.json(
        {
          error: "Only Gold tier and above can create proposals",
          currentTier: score.tier,
          requiredTier: "gold",
        },
        { status: 403 },
      );
    }

    const proposal = createProposal({
      title,
      description,
      author: wallet,
      authorTier: score.tier,
      authorScore: score.fairscore,
      endsAt: endsAt || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      requiredTier: requiredTier || "bronze",
      tags: tags || [],
    });

    return NextResponse.json(proposal, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }
}
