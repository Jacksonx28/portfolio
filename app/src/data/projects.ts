export type Project = {
  id: string;
  name: string;
  tag: string;
  description: string;
  stack: string[];
  url: string;
  repo: string;
  image?: string;
  status: string;
  problem: string;
  solution: string;
};
// Add a product here to include it in the explorer. The first six non-hackathon projects appear by default.
export const projects: Project[] = [
  {
    id: "caparra",
    name: "Caparra",
    tag: "Payments · Solana",
    description:
      "Naira-priced checkout with a rate guarantee pool. Built for merchants who need certainty after a crypto payment.",
    stack: ["TypeScript", "React", "Solana", "Anchor"],
    url: "https://caparra.vercel.app",
    repo: "caparra",
    image: "caparra",
    status: "Solana devnet",
    problem:
      "A sale priced in crypto can lose its naira value before the merchant uses the money.",
    solution:
      "Quote in naira, pay the merchant at checkout, and record the rate protection and any pool top-up on a public receipt.",
  },
  {
    id: "sentenza",
    name: "Sentenza",
    tag: "Prediction markets · Solana",
    description:
      "A referee layer for prediction markets. Bonded claims, public disputes, and a ruling you can inspect.",
    stack: ["JavaScript", "Solana", "pm-AMM"],
    url: "https://sentenza-gray.vercel.app",
    repo: "sentenza",
    image: "sentenza",
    status: "Solana devnet",
    problem:
      "A market creator should not get to quietly decide their own winning outcome.",
    solution:
      "Separate market creation from resolution, attach a bond to a claim, and give anyone a public window to dispute it.",
  },
  {
    id: "community-pulse",
    name: "Community Pulse",
    tag: "Community · Web3",
    description:
      "A better place for Web3 communities to find contacts, request collaborations, and discover opportunities.",
    stack: ["React", "TypeScript", "Supabase", "Cloudflare D1"],
    url: "https://joincommunitypulse.app",
    repo: "community-pulse",
    image: "community-pulse",
    status: "Live product",
    problem:
      "Community managers need a clearer way to find the right people and coordinate collaborations.",
    solution:
      "Bring project discovery, collaboration requests, allocation budgets and hiring into one searchable workspace.",
  },
  {
    id: "supplynaira",
    name: "SupplyNaira",
    tag: "Supplier payments · Celo",
    description:
      "An invoice, a minimum exchange rate, and a clear decision. Supplier payments with a public paper trail.",
    stack: ["React", "TypeScript", "Celo", "cNGN"],
    url: "https://supplynaira.vercel.app",
    repo: "supplynaira",
    image: "supplynaira",
    status: "Working prototype",
    problem:
      "Paying a naira invoice with dollars gets harder when the exchange rate moves against your plan.",
    solution:
      "Compare a quote with the supplier’s invoice and your minimum rate, then keep a readable record of the payment or refusal.",
  },
  {
    id: "cuota",
    name: "Cuota",
    tag: "Shared payments · Stellar",
    description:
      "Everyone pays their share. Nobody holds the money. One shared bill, one fixed beneficiary, every contribution visible.",
    stack: ["React", "TypeScript", "Stellar", "Soroban"],
    url: "https://getcuota.vercel.app",
    repo: "cuota",
    image: "cuota",
    status: "Stellar testnet",
    problem:
      "Group payments often depend on one person holding everyone else’s contributions.",
    solution:
      "Fix the beneficiary in a contract, pool contributions transparently, and return shares if the target is missed.",
  },
  {
    id: "nandorrefund",
    name: "NANDorRefund",
    tag: "Escrow · X Layer",
    description:
      "A fair finish for freelance work. Lock the terms, deliver the evidence, and let the circuit return a verdict.",
    stack: ["JavaScript", "X Layer", "TapeOut"],
    url: "https://nandorrefund.vercel.app",
    repo: "nandorrefund",
    image: "nandorrefund",
    status: "X Layer mainnet",
    problem:
      "Freelance payments need an agreed answer when delivery and acceptance do not line up.",
    solution:
      "Define settlement rules up front. A deterministic referee reads the evidence and returns release, split, or refund.",
  },
  {
    id: "payoutlatch",
    name: "PayoutLatch",
    tag: "Hackathon · NEAR",
    description:
      "Human-approved payouts with immutable terms and protection against duplicate execution.",
    stack: ["JavaScript", "Rust", "NEAR"],
    url: "https://payoutlatch-five.vercel.app",
    repo: "payoutlatch",
    image: "payoutlatch",
    status: "NEAR testnet",
    problem:
      "An agent retry should never change an approved payout or send it twice.",
    solution:
      "Lock recipient, amount and executor into an approval, then allow one successful release.",
  },
  {
    id: "backnext",
    name: "BackNext",
    tag: "Hackathon · Creator tools",
    description:
      "A creator request board for posting ideas, simulating backing, and sharing the finished work.",
    stack: ["JavaScript", "HTML", "CSS"],
    url: "https://backnext-chi.vercel.app",
    repo: "backnext",
    status: "Browser-local demo",
    problem:
      "Creators need a simple way to turn audience requests into visible work.",
    solution:
      "A request board with simulated backing and completed-work attachments. Demo state stays in the browser.",
  },
];
export const hackathons = projects.filter((project) =>
  project.tag.startsWith("Hackathon"),
);
export const products = projects.filter(
  (project) => !hackathons.includes(project),
);

export const articles = [
  {
    title: "Citrea: bringing ZK rollups and smart contracts to Bitcoin",
    tag: "Bitcoin · Research",
    url: "https://medium.com/@Jacksonnn/citrea-bringing-zk-rollups-and-smart-contracts-to-bitcoin-54c1bc8833cb",
  },
  {
    title: "Brevis: the ZK coprocessor transforming data-driven blockchain",
    tag: "Infrastructure · Explainer",
    url: "https://medium.com/@Jacksonnn/brevis-the-zk-coprocessor-transforming-data-driven-blockchain-cca587b9eef4",
  },
  {
    title: "Introducing Mittaria Origin",
    tag: "Web3 · Product story",
    url: "https://medium.com/@Jacksonnn/introducing-mittaria-origin-b721bad26d1e",
  },
];
