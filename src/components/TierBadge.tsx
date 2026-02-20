"use client";

import { Tier } from "@/lib/types";
import { TIER_CONFIG, cn } from "@/lib/utils";
import { Shield } from "lucide-react";

export default function TierBadge({
  tier,
  size = "md",
}: {
  tier: Tier;
  size?: "sm" | "md" | "lg";
}) {
  const config = TIER_CONFIG[tier];
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5 gap-1",
    md: "text-sm px-3 py-1 gap-1.5",
    lg: "text-base px-4 py-1.5 gap-2",
  };
  const iconSize = { sm: 12, md: 14, lg: 18 };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-semibold border",
        config.bg,
        config.color,
        config.border,
        sizeClasses[size],
      )}
    >
      <Shield size={iconSize[size]} />
      {config.label}
    </span>
  );
}
