export interface FairScaleBadge {
  id: string;
  label: string;
  description: string;
  tier: "bronze" | "silver" | "gold" | "platinum";
}

export interface FairScaleFeatures {
  wallet_age_days: number;
  median_gap_hours: number;
  active_days: number;
  tx_count: number;
  stable_percentile_score: number;
  native_sol_percentile: number;
  major_percentile_score: number;
  lst_percentile_score: number;
  [key: string]: number;
}

export interface FairScaleScore {
  wallet: string;
  fairscore_base: number;
  social_score: number;
  fairscore: number;
  tier: "bronze" | "silver" | "gold" | "platinum";
  badges: FairScaleBadge[];
  actions: unknown[];
  timestamp: string;
  features: FairScaleFeatures;
}

export type Tier = "bronze" | "silver" | "gold" | "platinum";

export interface Proposal {
  id: string;
  title: string;
  description: string;
  author: string;
  authorTier: Tier;
  authorScore: number;
  createdAt: string;
  endsAt: string;
  status: "active" | "passed" | "rejected" | "closed";
  requiredTier: Tier;
  votesFor: number;
  votesAgainst: number;
  voterCount: number;
  tags: string[];
}

export interface Vote {
  wallet: string;
  proposalId: string;
  choice: "for" | "against";
  weight: number;
  timestamp: string;
}

export interface LeaderboardEntry {
  rank: number;
  wallet: string;
  fairscore: number;
  tier: Tier;
  badges: number;
  proposalCount: number;
  voteCount: number;
}
