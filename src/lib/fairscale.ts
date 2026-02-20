import { FairScaleScore } from "./types";

const BASE_URL = "https://api.fairscale.xyz";

export async function getWalletScore(
  wallet: string,
): Promise<FairScaleScore> {
  const apiKey = process.env.FAIRSCALE_API_KEY;
  if (!apiKey) {
    throw new Error("FAIRSCALE_API_KEY is not configured");
  }

  const res = await fetch(`${BASE_URL}/score?wallet=${wallet}`, {
    headers: { fairkey: apiKey },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Unknown error");
    throw new Error(`FairScale API error (${res.status}): ${msg}`);
  }

  return res.json();
}

export async function getWalletFairScore(
  wallet: string,
): Promise<{ wallet: string; fairscore: number }> {
  const apiKey = process.env.FAIRSCALE_API_KEY;
  if (!apiKey) {
    throw new Error("FAIRSCALE_API_KEY is not configured");
  }

  const res = await fetch(`${BASE_URL}/fairScore?wallet=${wallet}`, {
    headers: { fairkey: apiKey },
  });

  if (!res.ok) {
    throw new Error(`FairScale API error (${res.status})`);
  }

  return res.json();
}
