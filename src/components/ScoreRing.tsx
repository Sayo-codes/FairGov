"use client";

import { Tier } from "@/lib/types";
import { TIER_CONFIG } from "@/lib/utils";

const TIER_STROKE_COLORS: Record<Tier, string> = {
  bronze: "#b45309",
  silver: "#64748b",
  gold: "#ca8a04",
  platinum: "#7c3aed",
};

export default function ScoreRing({
  score,
  tier,
  size = 180,
  strokeWidth = 10,
}: {
  score: number;
  tier: Tier;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(score / 100, 1);
  const offset = circumference * (1 - progress);
  const color = TIER_STROKE_COLORS[tier];
  const config = TIER_CONFIG[tier];

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-zinc-100 dark:text-zinc-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {score.toFixed(1)}
        </span>
        <span className={`text-sm font-semibold ${config.color}`}>
          {config.label}
        </span>
      </div>
    </div>
  );
}
