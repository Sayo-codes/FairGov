import { NextRequest, NextResponse } from "next/server";
import { getWalletScore } from "@/lib/fairscale";

export async function GET(request: NextRequest) {
  const wallet = request.nextUrl.searchParams.get("wallet");

  if (!wallet) {
    return NextResponse.json(
      { error: "wallet parameter is required" },
      { status: 400 },
    );
  }

  try {
    const score = await getWalletScore(wallet);
    return NextResponse.json(score);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
