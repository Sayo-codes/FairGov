import { Proposal, Vote, Tier } from "./types";

const MOCK_PROPOSALS: Proposal[] = [
  {
    id: "prop-1",
    title: "Establish Community Treasury Multi-Sig",
    description:
      "Proposal to create a 3-of-5 multi-sig wallet controlled by Platinum-tier members for managing community funds. This ensures transparent fund management with high-reputation signers, reducing the risk of malicious transactions.",
    author: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    authorTier: "platinum",
    authorScore: 82.5,
    createdAt: "2026-02-15T10:00:00Z",
    endsAt: "2026-03-01T10:00:00Z",
    status: "active",
    requiredTier: "silver",
    votesFor: 1842.3,
    votesAgainst: 412.7,
    voterCount: 48,
    tags: ["treasury", "governance"],
  },
  {
    id: "prop-2",
    title: "Launch Reputation-Gated Airdrop Program",
    description:
      "Distribute token rewards proportional to FairScore. Only wallets with Gold tier or above are eligible. This combats sybil farming by ensuring airdrops reach genuine, active participants — not bots or one-time users.",
    author: "9kMqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg",
    authorTier: "gold",
    authorScore: 65.3,
    createdAt: "2026-02-18T14:30:00Z",
    endsAt: "2026-03-05T14:30:00Z",
    status: "active",
    requiredTier: "bronze",
    votesFor: 3210.8,
    votesAgainst: 890.2,
    voterCount: 112,
    tags: ["airdrop", "rewards"],
  },
  {
    id: "prop-3",
    title: "Implement Tiered API Rate Limits",
    description:
      "Adjust platform API rate limits based on user reputation tier. Platinum users get 10x the default rate, Gold gets 5x, Silver gets 2x. This rewards long-term contributors with better access while protecting the system from abuse.",
    author: "3bNqR5tg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg",
    authorTier: "gold",
    authorScore: 71.0,
    createdAt: "2026-02-10T09:00:00Z",
    endsAt: "2026-02-24T09:00:00Z",
    status: "active",
    requiredTier: "silver",
    votesFor: 542.1,
    votesAgainst: 1280.4,
    voterCount: 35,
    tags: ["infrastructure", "access"],
  },
  {
    id: "prop-4",
    title: "Partner with DeFi Protocol for Reputation Lending",
    description:
      "Establish a partnership where FairScore is used as collateral reputation for under-collateralized loans. Higher reputation = lower collateral requirements. This creates real financial utility for good onchain behavior.",
    author: "5xLMtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgBB",
    authorTier: "platinum",
    authorScore: 91.2,
    createdAt: "2026-02-19T16:00:00Z",
    endsAt: "2026-03-10T16:00:00Z",
    status: "active",
    requiredTier: "gold",
    votesFor: 4520.0,
    votesAgainst: 310.5,
    voterCount: 89,
    tags: ["defi", "partnership"],
  },
];

const MOCK_VOTES: Vote[] = [];

let proposals = [...MOCK_PROPOSALS];
let votes = [...MOCK_VOTES];

export function getProposals(): Proposal[] {
  return proposals.map((p) => {
    if (new Date(p.endsAt) < new Date() && p.status === "active") {
      return {
        ...p,
        status: p.votesFor > p.votesAgainst ? "passed" : "rejected",
      };
    }
    return p;
  }) as Proposal[];
}

export function getProposal(id: string): Proposal | undefined {
  return getProposals().find((p) => p.id === id);
}

export function createProposal(
  data: Omit<Proposal, "id" | "createdAt" | "status" | "votesFor" | "votesAgainst" | "voterCount">,
): Proposal {
  const proposal: Proposal = {
    ...data,
    id: `prop-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "active",
    votesFor: 0,
    votesAgainst: 0,
    voterCount: 0,
  };
  proposals = [proposal, ...proposals];
  return proposal;
}

export function castVote(
  proposalId: string,
  wallet: string,
  choice: "for" | "against",
  weight: number,
): Vote | null {
  const existing = votes.find(
    (v) => v.proposalId === proposalId && v.wallet === wallet,
  );
  if (existing) return null;

  const proposal = proposals.find((p) => p.id === proposalId);
  if (!proposal || proposal.status !== "active") return null;

  const vote: Vote = {
    wallet,
    proposalId,
    choice,
    weight,
    timestamp: new Date().toISOString(),
  };

  votes = [...votes, vote];

  proposals = proposals.map((p) => {
    if (p.id === proposalId) {
      return {
        ...p,
        votesFor: choice === "for" ? p.votesFor + weight : p.votesFor,
        votesAgainst:
          choice === "against" ? p.votesAgainst + weight : p.votesAgainst,
        voterCount: p.voterCount + 1,
      };
    }
    return p;
  });

  return vote;
}

export function getVotesForProposal(proposalId: string): Vote[] {
  return votes.filter((v) => v.proposalId === proposalId);
}

export function hasVoted(proposalId: string, wallet: string): boolean {
  return votes.some(
    (v) => v.proposalId === proposalId && v.wallet === wallet,
  );
}
