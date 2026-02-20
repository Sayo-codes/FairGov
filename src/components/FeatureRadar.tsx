"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { FairScaleFeatures, Tier } from "@/lib/types";

const TIER_COLORS: Record<Tier, string> = {
  bronze: "#b45309",
  silver: "#64748b",
  gold: "#ca8a04",
  platinum: "#7c3aed",
};

const FEATURE_LABELS: Record<string, string> = {
  wallet_age_days: "Wallet Age",
  active_days: "Activity",
  tx_count: "Transactions",
  native_sol_percentile: "SOL Balance",
  major_percentile_score: "Major Tokens",
  lst_percentile_score: "LST Holdings",
  stable_percentile_score: "Stablecoins",
};

export default function FeatureRadar({
  features,
  tier,
}: {
  features: FairScaleFeatures;
  tier: Tier;
}) {
  const data = Object.entries(FEATURE_LABELS).map(([key, label]) => {
    let value = features[key] ?? 0;
    if (key === "wallet_age_days") value = Math.min(value / 365, 1);
    else if (key === "active_days") value = Math.min(value / 180, 1);
    else if (key === "tx_count") value = Math.min(value / 2000, 1);
    else value = Math.min(value, 1);

    return { feature: label, value: +(value * 100).toFixed(0) };
  });

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
        <PolarGrid stroke="#e4e4e7" />
        <PolarAngleAxis
          dataKey="feature"
          tick={{ fontSize: 11, fill: "#71717a" }}
        />
        <Tooltip
          contentStyle={{
            background: "#fff",
            border: "1px solid #e4e4e7",
            borderRadius: 8,
            fontSize: 12,
          }}
        />
        <Radar
          dataKey="value"
          stroke={TIER_COLORS[tier]}
          fill={TIER_COLORS[tier]}
          fillOpacity={0.15}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
