"use client";

import { useState, useEffect, useCallback } from "react";
import { FairScaleScore } from "@/lib/types";

export function useWalletScore(wallet: string | null) {
  const [score, setScore] = useState<FairScaleScore | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchScore = useCallback(async () => {
    if (!wallet) {
      setScore(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/score?wallet=${wallet}`);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Failed to fetch score (${res.status})`);
      }
      const data = await res.json();
      setScore(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setScore(null);
    } finally {
      setLoading(false);
    }
  }, [wallet]);

  useEffect(() => {
    fetchScore();
  }, [fetchScore]);

  return { score, loading, error, refetch: fetchScore };
}
