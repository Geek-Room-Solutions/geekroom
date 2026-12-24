import { asset } from "@/lib/asset";
// Copy and figures for the Infer-a-thon case study.
// Sources, claim by claim, are in the author's research notes (not in this repo). Event facts come from the Luma page and
// geekroom.co.in/event/infer-a-thon; credits and the country count were supplied by the organisers; everything about the finalists and
// winners comes from the finalist sheet and each team's public repository.

export const EVENT = "Infer-a-thon";

/** The partner whose credits make up the $5,000 line. Supplied by the organisers; change it here if it is renamed. */
export const CREDIT_PARTNER = "Kiro";

export const meta = {
  breadcrumb: ["Case study", "Geek Room × Superlinked", "Dec 2026"],
  luma: "https://luma.com/f7ef30j2",
  event: "https://www.geekroom.co.in/event/infer-a-thon",
  partner: "https://superlinked.com",
  cookbook: "https://github.com/superlinked/cookbook",
};

// Pictures, each from a public source and credited on the page where it appears.
export const media = {
  poster: {
    src: asset("/images/case-studies/infer-a-thon-luma-poster.webp"),
    alt: "The Infer-a-thon poster: a global agentic AI hackathon by Geek Room with Superlinked, ₹1.5 lakh+ prize pool",
    credit: "Event poster · Luma",
    creditHref: "https://luma.com/f7ef30j2",
  },
  landmark: {
    src: asset("/images/case-studies/infer-a-thon-landmark.webp"),
    alt: "Landmark's fix-first list, ranking accessibility problems by the user journey they block, such as a nameless Pay button blocking checkout",
    credit: "Landmark screenshot · mihirphalke1/Infer-a-Thon (MIT)",
    creditHref: "https://github.com/mihirphalke1/Infer-a-Thon/tree/main/evaluation/evidence",
  },
};

export const hero = {
  lede:
    "In December we ran the Infer-a-thon with Superlinked, an online hackathon about AI agents that do real work. 1,262 people from 30+ countries registered. Teams had a week to build an agent on small open models served by Superlinked's Inference Engine (SIE), for an Indian business workflow or for engineering work. Below: the reach, what we gave builders, the twelve finalists and the two winning projects.",
  stats: [
    { value: 1262, prefix: "", suffix: "", label: "Registrations on Luma" },
    { value: 30, prefix: "", suffix: "+", label: "Countries taking part" },
    { value: 12000, prefix: "$", suffix: "", label: "In Kiro and SIE credits for participants and finalists" },
    { value: 1500, prefix: "$", suffix: "", label: "Cash prize pool (₹1.5 lakh+), one winner per track" },
  ],
};

// ---------------------------------------------------------------- 01 What two weeks produced
export const produced = [
  { value: 1262, suffix: "", label: "Registrations", note: "On Luma, open to anyone, anywhere" },
  { value: 30, suffix: "+", label: "Countries", note: "Where people registered from" },
  { value: 12, suffix: "", label: "Finalist teams", note: "From India, the USA and the Philippines, each scored out of 90" },
  { value: 2, suffix: "", label: "Tracks", note: "One winner each: Tailorcut in Track 1, Landmark in Track 2" },
  { value: 10, suffix: "/12", label: "Keep a person in charge", note: "Finalists whose agent waits for a human before it acts" },
  { value: 9, suffix: "/12", label: "Use one SIE reranker", note: "Finalists that ranked results with Qwen3-Reranker-0.6B" },
];

export const results = [
  "Molbhav closed 60 of 84 held-out deals, against 22 of 56 for a plain frontier-model agent",
  "Surya Desk read 238 of 238 document fields for about ₹0.42 of SIE compute per case",
  "SpecProxy cut agent waiting time from 45 s to 30 s over 20 live GitHub sessions",
  "LinkIQ answered 30 of 32 held-out questions with none wrong",
  "Tagada handled all 8 demo buyers, where a plain LLM wrapper got 5",
  "PII Guard scored F1 0.612 on 78 real leaks, where gitleaks' default rules scored 0",
  "Verdict Live made no false \u201cfixed\u201d claims, against 7% for the baseline",
  "LedgerFlow runs 190 backend tests offline against fake SIE clients",
  "Landmark reconnected 132 of 146 Bootstrap labels with none wrong",
  "Tailorcut cut one ranker from $597 to $25 per million calls",
];

// ---------------------------------------------------------------- 02 The brief
export const brief = {
  paragraphs: [
    "Superlinked builds SIE, an inference engine that serves small open models for the supporting jobs inside an AI application: embedding text and images, reranking, classifying, pulling out fields and generating short answers.",
    "The brief asked for an agent, not a wrapper around one big model. A frontier model could plan, while small specialist models on SIE did the supporting work. In the engineering track, every project had to use SIE for at least one of those jobs.",
  ],
  jobs: [
    { name: "Encode", call: "sie.encode", text: "Turns text and images into vectors for search and matching." },
    { name: "Score", call: "sie.score", text: "Reranks candidates so the best one comes first." },
    { name: "Extract", call: "sie.extract", text: "Classifies, finds entities and redacts personal data." },
    { name: "Generate", call: "sie.generate", text: "Small models for drafts, translation, speech and guard checks." },
  ],
  rules: ["7-day build", "100% online", "Teams of 1 to 4", "30+ countries", "Mock APIs allowed", "₹1.5 lakh+ prize pool"],
};

export const tracks = [
  {
    id: "business",
    name: "Agentic Businesses in India",
    short: "Track 1",
    text: "Agents for the way Indian businesses actually run: relationship-driven deals, credit terms, follow-ups on WhatsApp and the phone, and documents in several languages.",
  },
  {
    id: "engineering",
    name: "Agentic Engineering",
    short: "Track 2",
    text: "Agents that do real engineering work, such as coding, testing, SRE and migrations, with a frontier model planning and SIE doing retrieval, reranking, extraction and guardrails.",
  },
] as const;
export type TrackId = (typeof tracks)[number]["id"];

// ---------------------------------------------------------------- 03 What builders got
// Credit amounts were supplied by the organisers. The prize pool is from the Luma page.
export const support = [
  { value: 5000, label: `${CREDIT_PARTNER} credits`, who: "For participants", note: "Credits to build and run their projects during the week." },
  { value: 1000, label: "Superlinked SIE credits", who: "For every team", note: "$20 of SIE credits per team, to call SIE's models while building." },
  { value: 6000, label: "Finalist SIE credits", who: "For the 12 finalists", note: "$500 more per finalist team from Superlinked, for the final round." },
  { value: 1500, label: "Cash prizes", who: "For the winners", note: "₹1.5 lakh+, one winning team per track." },
];

// ---------------------------------------------------------------- 04 The two weeks
// The final round's recording is on Geek Room's YouTube channel.
export const timeline: { date: string; title: string; text: string; video?: string }[] = [
  { date: "30 Nov", title: "Event opens", text: "Builders register on Luma, alone or in teams of up to four." },
  { date: "5 Dec", title: "Problem statements", text: "Full briefs for both tracks go live, and the build starts." },
  { date: "5–11 Dec", title: "Seven days of building", text: "Online, with Superlinked's docs, cookbook and mentors." },
  { date: "12 Dec", title: "Mentoring and evaluation", text: "Submissions are reviewed and scored out of 90." },
  { date: "14–15 Dec", title: "Finalists announced", text: "Twelve teams move on to the final." },
  { date: "20 Dec", title: "Final and winners", text: "Finalists present live and the judges pick the winners.", video: "https://www.youtube.com/watch?v=vQK0RvhF8bE" },
];

export const funnel = [
  { value: "1,262", label: "Registered", note: "On Luma, from 30+ countries" },
  { value: "12", label: "Finalist teams", note: "Presented on 20 Dec" },
  { value: "2", label: "Winners", note: "Landmark and Tailorcut" },
];

export const conversions = [
  { ratio: "About 1 in 100", text: "people who registered reached the final" },
  { ratio: "16 days", text: "from the problem statements to the winners" },
  { ratio: "2 of 12", text: "finalists won" },
];

// ---------------------------------------------------------------- 05 Finalists
// From the finalist sheet: team, lead and project. Country from the lead's dialling code. Track from each README
// where it says so, otherwise from what the project does. One line each, from the README.
export type Finalist = { team: string; lead: string; name: string; country: string; track: TrackId; text: string; repo: string; winner?: boolean };
export const finalists: Finalist[] = [
  { team: "Sunshine", lead: "Mihir Phalke", name: "Landmark", country: "India", track: "engineering", winner: true, text: "Uses a website the way disabled people do before it goes live, ranks what to fix first and writes only fixes it can prove.", repo: "https://github.com/mihirphalke1/Infer-a-Thon" },
  { team: "ZeroDay", lead: "Himesh Jain", name: "Tailorcut", country: "India", track: "business", winner: true, text: "Finds code that pays a large model for simple jobs and moves each call to a small SIE model, with evidence.", repo: "https://github.com/himxsh/tailorcut" },
  { team: "solo", lead: "Afnaan Ayub", name: "SpecProxy", country: "India", track: "engineering", text: "Guesses a coding agent's next read-only request and runs it early, so the answer is ready when the agent asks.", repo: "https://github.com/TheTempest76/specproxy" },
  { team: "Null Pointer", lead: "Sara Vivekanand Gorule", name: "LedgerFlow", country: "India", track: "business", text: "A WhatsApp assistant for small shops that reads bills and payments, checks GST and drafts payment reminders.", repo: "https://github.com/Saragorule13/ledgerflow-ai" },
  { team: "Sandy", lead: "Sanidhya Vats", name: "LinkIQ", country: "India", track: "engineering", text: "Lets staff ask plain-English questions across company databases, files and APIs, and shows the query behind each answer.", repo: "https://github.com/Sanidhya14321/LinkIQ" },
  { team: "AARK", lead: "Aruksh Tiwari", name: "Eniloop", country: "India", track: "engineering", text: "Turns a GitHub issue into a code change, made by an agent in a sandbox, for a person to review.", repo: "https://github.com/kush34/Eniloop" },
  { team: "Kaarya", lead: "P S Raghotham Rao", name: "Tagada", country: "India", track: "business", text: "Chases unpaid invoices for small manufacturers with polite reminders in the buyer's language, approved by the owner.", repo: "https://github.com/psraghothamrao8/tagada" },
  { team: "Japan 2028", lead: "Anish Meruva", name: "Verdict Live", country: "USA", track: "engineering", text: "Handles Kubernetes alerts: small models fix known faults, hard cases go to a frontier model, and every fix is checked.", repo: "https://github.com/MarvinRidgeMT/verdict-live" },
  { team: "Salt & Pepper", lead: "Nihal Pandey", name: "Molbhav", country: "India", track: "business", text: "Reads supplier quotes from WhatsApp texts, voice notes and photos, compares delivered cost and bargains within the owner's limits.", repo: "https://github.com/Nihal-Pandey-2302/molbhav" },
  { team: "BilotaAI", lead: "Swarit Sharma", name: "Surya Desk", country: "India", track: "business", text: "Helps rooftop-solar installers design and quote systems and check subsidy paperwork the way the inspector will.", repo: "https://github.com/swaritbkp/Inferathon" },
  { team: "batgirl", lead: "Diosa Ella C. Oliver", name: "RASTREA", country: "Philippines", track: "engineering", text: "Checks that an app's screens, servers and database all enforce the same access rules, and proposes tested fixes.", repo: "https://github.com/dioxaaa/rastrea" },
  { team: "PII Guard", lead: "Sangeeta Sinha", name: "PII Guard", country: "USA", track: "engineering", text: "Finds leaked Aadhaar, PAN, UPI and phone numbers in code, tells real leaks from test data and fixes them on approval.", repo: "https://github.com/vigilai-stack/pii-guard" },
];

// ---------------------------------------------------------------- 06–08 Winners
export const landmark = {
  team: "Sunshine",
  builders: "Mihir Phalke and Aakanksha Singh",
  tagline: "An accessibility check that uses a page the way disabled people do, before it ships.",
  text: [
    "Landmark opens a website in a real browser and uses it the way disabled people do: keyboard only, through a screen reader, zoomed to 320 pixels wide and with motion turned off. It then ranks what to fix first by the task each problem blocks, such as paying or signing in.",
    "It writes only the fixes it can prove, from fixed rules rather than a model. A person approves the exact change, then a fresh browser checks it again and throws the change away if the check fails. Eight SIE models each make one decision, from checking that a picture matches its description to keeping prompt injections in page text away from the agent.",
  ],
  steps: [
    { name: "Use the page", text: "Tab through it, reflow it to 320 px, widen the text spacing, turn on reduced motion and send forms empty." },
    { name: "Check the pictures", text: "SigLIP on SIE checks that each picture matches what its description says." },
    { name: "Rank fix-first", text: "GLiClass sorts problems by the journey they block and groups the ones that share a cause." },
    { name: "Write the fix", text: "Fixes come from rules, not a model. Anything uncertain becomes a recommendation." },
    { name: "Approve and re-check", text: "A person approves the exact diff. A fresh browser and axe check it again." },
  ],
  stats: [
    { value: 132, suffix: "/146", label: "Bootstrap labels reconnected correctly, with none wrong and 14 left for a person" },
    { value: 331, suffix: "/353", label: "Problems flagged on 21 popular home pages that were real" },
    { value: 41, suffix: "/44", label: "W3C accessibility test cases passed, the same score as axe-core" },
    { value: 47.2, suffix: "", decimals: 1, label: "Pages checked a minute with four workers on one laptop" },
  ],
  compare: [
    { metric: "Right past fix found first, 67 Bootstrap issues", unit: "%", one: 70.1, many: 56.7, max: 100 },
    { metric: "Right repair picked, sanity check", unit: "of 8", one: 8, many: 6, max: 8 },
  ],
  repo: "https://github.com/mihirphalke1/Infer-a-Thon",
};

export const tailorcut = {
  team: "ZeroDay",
  builders: "Himesh Jain",
  tagline: "Finds code that pays a large model for simple jobs, and moves those calls to small models when the tests say it's safe.",
  text: [
    "Many apps send simple jobs to a large model: pick a category, answer yes or no, pull fields out of text, rank a list. Tailorcut reads a Python codebase, finds those calls and works out from the surrounding code what each reply is used for.",
    "For each call it builds samples with known answers, runs the original model and a small specialist on SIE side by side, and proposes a swap only when the small model agrees often enough on samples it has not seen. The swap arrives as a pull request with the evidence and a regression test. When the numbers fall short, it leaves the code alone and says why.",
  ],
  gates: [
    { kind: "Labels", bar: 95, text: "Agreement with the original model" },
    { kind: "Yes or no", bar: 95, text: "Agreement with the original model" },
    { kind: "Extracted fields", bar: 90, text: "Fields that match" },
    { kind: "Ranking", bar: 80, text: "Overlap in the top five" },
  ],
  stats: [
    { value: 96, suffix: "%", label: "Fewer credits per call for an FAQ ranker, with accuracy unchanged at 100%" },
    { value: 11, suffix: "/11", label: "Model calls found and classified correctly in the demo apps" },
    { value: 3, suffix: "%", label: "Wrong accepts after the stricter checks, down from 23.6%, over 200 random splits" },
    { value: 68, suffix: "", label: "Public repositories scanned. 6% of their model calls were simple enough to move" },
  ],
  compare: [
    { metric: "Credits per call, FAQ ranker", unit: "lower is cheaper", one: 2.5, many: 59.7, max: 59.7 },
    { metric: "Cost per million calls, in dollars", unit: "lower is cheaper", one: 25, many: 597, max: 597 },
    { metric: "Accuracy on known answers", unit: "%", one: 100, many: 100, max: 100 },
  ],
  repo: "https://github.com/himxsh/tailorcut",
  live: "https://tailorcut.23uec549.workers.dev",
};

// ---------------------------------------------------------------- 09 Across the finalists
export const lessons = [
  {
    title: "Small models did the routine work",
    text: "Every finalist ran its supporting jobs on small open models through SIE. Nine of the twelve reranked with the same 0.6-billion-parameter Qwen3 reranker. Surya Desk used fifteen SIE models for about ₹0.42 a case, and Tailorcut was built to move this kind of work off frontier models.",
  },
  {
    title: "A person still signs off",
    text: "Ten of twelve finalists stop and wait for a person before their agent changes anything: Tagada before a reminder goes out, PII Guard before it edits code, Landmark before it applies a diff. SpecProxy needs no approval because it only ever runs read-only calls early.",
  },
  {
    title: "Finalists measured against a baseline",
    text: "At least six finalists compared their agent with a simpler one and published the result. Molbhav closed 71% of deals against 39% for a plain frontier agent, and PII Guard scored 0.612 where gitleaks scored 0. Verdict Live also published the hypothesis it missed: it found the right cause 74% of the time, against the baseline's 97%.",
  },
  {
    title: "Track 1 was built for Indian business",
    text: "The business track asked for agents that understand how Indian firms work. The finalists read GST invoices and WhatsApp voice notes, wrote payment reminders in the buyer's language and checked solar subsidy paperwork before it reaches the inspector.",
  },
];

// The two winners, one per track, in the order the page tells their stories. Track per the organisers;
// Landmark's README also says Track 2.
export const podium = [
  { id: "landmark", name: "Landmark", team: "Team Sunshine", track: 2, trackName: "Agentic Engineering", country: "India" },
  { id: "tailorcut", name: "Tailorcut", team: "Team ZeroDay", track: 1, trackName: "Agentic Businesses in India", country: "India" },
];
