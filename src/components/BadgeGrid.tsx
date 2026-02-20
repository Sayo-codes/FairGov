"use client";

import { FairScaleBadge } from "@/lib/types";
import { TIER_CONFIG, cn } from "@/lib/utils";
import { Award } from "lucide-react";

export default function BadgeGrid({ badges }: { badges: FairScaleBadge[] }) {
  if (!badges.length) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-200 p-8 text-center dark:border-zinc-800">
        <Award className="mx-auto mb-2 text-zinc-300 dark:text-zinc-700" size={32} />
        <p className="text-sm text-zinc-500">No badges earned yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {badges.map((badge) => {
        const config = TIER_CONFIG[badge.tier];
        return (
          <div
            key={badge.id}
            className={cn(
              "group relative rounded-xl border p-4 transition-all hover:shadow-md",
              config.border,
              config.bg,
            )}
          >
            <div className="mb-2 flex items-center gap-2">
              <Award size={18} className={config.color} />
              <span className={cn("text-sm font-semibold", config.color)}>
                {badge.label}
              </span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {badge.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
