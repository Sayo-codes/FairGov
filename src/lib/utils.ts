import { Tier } from "./types";

export const TIER_ORDER: Tier[] = ["bronze", "silver", "gold", "platinum"];

export const TIER_CONFIG: Record<
  Tier,
  { label: string; color: string; bg: string; border: string; min: number }
> = {
  bronze: {
    label: "Bronze",
    color: "text-amber-700",
    bg: "bg-amber-100",
    border: "border-amber-300",
    min: 0,
  },
  silver: {
    label: "Silver",
    color: "text-slate-500",
    bg: "bg-slate-100",
    border: "border-slate-300",
    min: 25,
  },
  gold: {
    label: "Gold",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "border-yellow-400",
    min: 50,
  },
  platinum: {
    label: "Platinum",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-400",
    min: 75,
  },
};

export function tierMeetsMinimum(
  userTier: Tier,
  requiredTier: Tier,
): boolean {
  return TIER_ORDER.indexOf(userTier) >= TIER_ORDER.indexOf(requiredTier);
}

export function truncateWallet(address: string, chars = 4): string {
  if (address.length <= chars * 2 + 3) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

export function formatScore(score: number): string {
  return score.toFixed(1);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function timeRemaining(endsAt: string): string {
  const diff = new Date(endsAt).getTime() - Date.now();
  if (diff <= 0) return "Ended";
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days > 0) return `${days}d ${hours}h remaining`;
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${mins}m remaining`;
}

export function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
