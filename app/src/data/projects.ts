export type Project = {
  id: string;
  name: string;
  tag: string;
  year: string;
  role: string;
  featured?: boolean;
  hackathon?: number;
  client?: boolean;
  description: string;
  stack: string[];
  url?: string;
  repo?: string;
  image?: string;
  status: string;
  problem: string;
  solution: string;
};

// Gallery order follows this array. Projects can belong to several collections.
export const projects: Project[] = [
  {
    id: "caparra",
    name: "Caparra",
    tag: "Payments · Solana",
    year: "2026",
    role: "Design & full-stack development",
    featured: true,
    description: "Protect the naira price of a sale paid in crypto.",
    stack: ["TypeScript", "React", "Solana", "Anchor"],
    url: "https://caparra.vercel.app",
    repo: "caparra",
    image: "caparra",
    status: "Solana devnet",
    problem:
      "A Lagos shop can agree on a price in naira, take SOL, and lose part of the sale before cashing out.",
    solution:
      "I put the rate guarantee in the checkout. The receipt shows the quote, the protected minimum and any top-up from the pool. A seller can check all three for 72 hours.",
  },
  {
    id: "sentenza",
    name: "Sentenza",
    tag: "Prediction markets · Solana",
    year: "2026",
    role: "Design & full-stack development",
    featured: true,
    description: "Follow a disputed prediction from claim to ruling.",
    stack: ["JavaScript", "Solana", "pm-AMM"],
    url: "https://sentenza-gray.vercel.app",
    repo: "sentenza",
    image: "sentenza",
    status: "Solana devnet",
    problem:
      "If the person who creates a market can also decide who wins, traders have to take their word for it.",
    solution:
      "I used a court docket as the interface. Each case shows the original claim, the time left to dispute it and the price source behind the ruling.",
  },
  {
    id: "community-pulse",
    name: "Community Pulse",
    tag: "Community · Web3",
    year: "2025",
    role: "Design & full-stack development",
    featured: true,
    description: "Find the right person to contact for a collaboration.",
    stack: ["React", "TypeScript", "Supabase", "Cloudflare D1"],
    url: "https://joincommunitypulse.app/",
    repo: "community-pulse",
    image: "community-pulse",
    status: "Live product",
    problem:
      "I kept running into the same question in group chats. Who actually handles spots for this project?",
    solution:
      "I built a searchable directory that links managers to the projects they represent. Teams can verify a manager and handle requests for spots in one place.",
  },
  {
    id: "supplynaira",
    name: "SupplyNaira",
    tag: "Supplier payments · Celo",
    year: "2026",
    role: "Design & full-stack development",
    featured: true,
    description: "Check a dollar payment against a naira invoice.",
    stack: ["React", "TypeScript", "Celo", "cNGN"],
    url: "https://supplynaira.vercel.app",
    repo: "supplynaira",
    image: "supplynaira",
    status: "Live rate checker",
    problem:
      "An importer might only discover a bad exchange rate after sending money to a supplier.",
    solution:
      "I brought the rate check to the first screen. Enter the invoice and your minimum rate to see if the payment clears it, even before connecting a wallet.",
  },
  {
    id: "cuota",
    name: "Cuota",
    tag: "Group payments · Stellar",
    year: "2026",
    role: "Design & full-stack development",
    featured: true,
    hackathon: 4,
    description: "Split a bill without one person holding the money.",
    stack: ["React", "TypeScript", "Stellar", "Soroban"],
    url: "https://getcuota.vercel.app",
    repo: "cuota",
    image: "cuota",
    status: "Stellar testnet",
    problem:
      "When friends collect rent or school fees, one person usually has to chase payments and handle refunds.",
    solution:
      "I made the recipient visible before anyone contributes. A funded bill goes to that recipient. If the group misses its target, each share goes back to its sender.",
  },
  {
    id: "nandorrefund",
    name: "NANDorRefund",
    tag: "Freelance escrow · X Layer",
    year: "2026",
    role: "Design & full-stack development",
    featured: true,
    hackathon: 5,
    description: "See when a freelancer gets paid or a client gets a refund.",
    stack: ["JavaScript", "X Layer", "TapeOut"],
    url: "https://nandorrefund.vercel.app",
    repo: "nandorrefund",
    image: "nandorrefund",
    status: "Interactive demo",
    problem:
      "Two people can agree on a fee and still disagree on what counts as delivery.",
    solution:
      "I built a test bench where either party can change the delivery and acceptance evidence. They can see the release, split or refund before locking in the terms.",
  },
  {
    id: "payoutlatch",
    name: "PayoutLatch",
    tag: "Payouts · NEAR",
    year: "2026",
    role: "Smart Contract UX & Engineering",
    hackathon: 1,
    description: "Approve a contributor payment and prevent duplicate payouts.",
    stack: ["JavaScript", "Rust", "NEAR"],
    url: "https://payoutlatch-five.vercel.app",
    repo: "payoutlatch",
    image: "payoutlatch",
    status: "NEAR testnet",
    problem:
      "An automated retry could pay someone twice or use details the reviewer never saw.",
    solution:
      "I separated approval from execution. The reviewer signs off on a recipient and an amount. The executor can release that payout once.",
  },
  {
    id: "backnext",
    name: "BackNext",
    tag: "Creator tools",
    year: "2026",
    role: "Product Design & Build",
    hackathon: 2,
    description: "Let an audience pick what a creator makes next.",
    stack: ["JavaScript", "HTML", "CSS"],
    url: "https://backnext-chi.vercel.app",
    repo: "backnext",
    image: "backnext",
    status: "Browser demo",
    problem:
      "Requests disappear into replies and DMs. It’s hard to tell what people would actually support.",
    solution:
      "I built a request board where visitors can post an idea, simulate backing it and attach the finished work. The demo saves everything in the browser.",
  },
  {
    id: "downproof",
    name: "DownProof",
    tag: "Uptime monitoring",
    year: "2026",
    role: "Design & full-stack development",
    hackathon: 3,
    description: "Check whether a service outage qualifies for credit.",
    stack: ["React", "TypeScript", "Telegraph Protocol", "USDC"],
    url: "https://downproof.vercel.app",
    repo: "downproof",
    image: "downproof",
    status: "Live demo",
    problem:
      "A status page and a provider’s service agreement rarely tell customers in plain language what they can claim.",
    solution:
      "I paired an independent uptime check with the provider’s published terms. DownProof works out the credit and drafts a claim, or records why none is due.",
  },
  {
    id: "vontade",
    name: "Vontade",
    tag: "Food ordering · Telegram",
    year: "2026",
    role: "Design & full-stack development",
    description: "Pick a meal that fits your budget, delivery included.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    url: "https://getvontade.vercel.app",
    image: "vontade",
    status: "Web and Telegram",
    problem:
      "Choosing dinner gets harder when the delivery fee shows up at the last step.",
    solution:
      "I started with a meal wheel and a budget. Tap a dish to take it into Telegram, where you can check ingredients and delivery costs before ordering.",
  },
  {
    id: "canopy",
    name: "Canopy",
    tag: "Product design · Finance",
    year: "2026",
    role: "Design & frontend development",
    description: "Explore a portfolio and live markets as a guest.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Design Systems"],
    image: "canopy",
    status: "Design case study",
    problem:
      "People had to connect a wallet before they could tell whether the app was useful to them.",
    solution:
      "I designed a guest route and a consistent set of controls for checking holdings, browsing markets, swapping and staking.",
  },
  {
    id: "blackbell",
    name: "Blackbell Nigeria",
    tag: "Hospitality · Lagos",
    year: "2024",
    role: "Design & frontend development",
    client: true,
    description: "Explore the menu and book a table at Blackbell.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://jacksonx28.github.io/Blackbellngn/",
    image: "blackbell",
    status: "Restaurant demo",
    problem:
      "Diners wanted to get a feel for the restaurant while finding the menu and booking information quickly.",
    solution:
      "I paired full-width food photography with direct links to the menu and a table reservation flow.",
  },
  {
    id: "figure234",
    name: "Figure234",
    tag: "E-commerce",
    year: "2025",
    role: "Design & full-stack development",
    client: true,
    description: "Browse collectible figures and review an order.",
    stack: ["React", "TypeScript", "Vercel"],
    url: "https://figure234.vercel.app/",
    image: "figure234",
    status: "Storefront",
    problem:
      "Collectors need a close look at each piece before they decide to buy it.",
    solution:
      "I gave the photos room, kept filters close to the collection and carried product details through to the shopping bag.",
  },
  {
    id: "doodlemon",
    name: "Doodlemon Jigsaw",
    tag: "Interactive game",
    year: "2025",
    role: "Design & Game Engineering",
    client: true,
    description: "Solve a timed jigsaw in the browser.",
    stack: ["JavaScript", "HTML Canvas", "CSS", "Netlify"],
    url: "https://doodlemonjigsaw.netlify.app/",
    image: "doodlemon",
    status: "Browser game",
    problem:
      "The community wanted a way to play with its collection beyond scrolling through images.",
    solution:
      "I built three levels of timed puzzles with a shuffle control, hints and a board that responds to the screen size.",
  },
  {
    id: "degen-lifestyles",
    name: "Degen Lifestyles",
    tag: "Community · Web3",
    year: "2025",
    role: "Design & frontend development",
    client: true,
    description: "Explore the work of a creator collective.",
    stack: ["React", "TypeScript", "Web3"],
    status: "Archived site",
    problem:
      "Creators, traders and builders needed a public place to explain what they were doing together.",
    solution:
      "I organised the site around the people in the collective, their work and the routes for new members to get involved.",
  },
  {
    id: "vistacraft",
    name: "Vistacraft Homes",
    tag: "Property · Lagos",
    year: "2024",
    role: "Design & frontend development",
    client: true,
    description: "Tour homes in Lekki and enquire about a unit.",
    stack: ["React", "CSS", "EmailJS", "Cloudinary CDN"],
    url: "https://vistacraft-homes.vercel.app/",
    image: "vistacraft",
    status: "Property website",
    problem:
      "Prospective buyers needed to compare layouts and understand which buildings were still under construction.",
    solution:
      "I brought floor plans, specifications and progress photos together on the development page, with an enquiry form nearby.",
  },
  {
    id: "beatbond",
    name: "BeatBond",
    tag: "Service monitoring · Base",
    year: "2026",
    role: "Design & full-stack development",
    hackathon: 6,
    description: "Test what happens when a service goes offline.",
    stack: ["React", "TypeScript", "Base Sepolia", "Lasna Reactive"],
    url: "https://beatbond-live.vercel.app",
    image: "beatbond",
    status: "Base Sepolia",
    problem:
      "Service guarantees can leave a customer waiting for a provider to accept an outage report.",
    solution:
      "I showed the service heartbeat, the monitor and the bond together. When a signal expires, the demo shows how the customer gets paid.",
  },
];
export const featured = projects.filter((p) => p.featured);
export const hackathons = projects
  .filter((p) => p.hackathon)
  .sort((a, b) => (a.hackathon ?? 0) - (b.hackathon ?? 0));
export const clients = projects.filter((p) => p.client);

export const articles = [
  {
    title: "Citrea: Bringing ZK Rollups and Smart Contracts to Bitcoin",
    platform: "Medium",
    url: "https://medium.com/@Jacksonnn/citrea-bringing-zk-rollups-and-smart-contracts-to-bitcoin-54c1bc8833cb",
  },
  {
    title: "The Blockchain Thread You Need to Read",
    platform: "X Thread",
    url: "https://x.com/kingjackson_eth/status/1884619133150462299",
  },
  {
    title: "Brevis: The ZK Coprocessor Transforming Data-Driven Blockchain",
    platform: "Medium",
    url: "https://medium.com/@Jacksonnn/brevis-the-zk-coprocessor-transforming-data-driven-blockchain-cca587b9eef4",
  },
  {
    title: "Why ZK Proofs Are the Biggest Shift in Blockchain Since Ethereum",
    platform: "X Thread",
    url: "https://x.com/kingjackson_eth/status/2056751882916307359",
  },
  {
    title: "Introducing Mittaria Origin",
    platform: "Medium",
    url: "https://medium.com/@Jacksonnn/introducing-mittaria-origin-b721bad26d1e",
  },
  {
    title: "NFTs Are Not Dead — You’re Just Looking in the Wrong Place",
    platform: "X Thread",
    url: "https://x.com/kingjackson_eth/status/1885987423995195669",
  },
];
