"use client";

import { Shield } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-600 text-white">
            <Shield size={12} />
          </div>
          <span>FairGov &mdash; Reputation-Gated Governance</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-zinc-500">
          <span>
            Powered by{" "}
            <a
              href="https://fairscale.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-violet-600 hover:underline"
            >
              FairScale
            </a>
          </span>
          <span>&middot;</span>
          <span>
            Built on{" "}
            <a
              href="https://solana.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-violet-600 hover:underline"
            >
              Solana
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
