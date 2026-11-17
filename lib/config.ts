/**
 * Single source of truth for every fact, link and placeholder on the site.
 * Nothing here may be invented at render time. Anything unknown is written as
 * a visible square-bracket placeholder and listed in README "Before launch".
 */

export const SITE = {
  name: "Geona Labs",
  shortName: "Geona",
  tagline: "Applied AI research, proven on the ground.",
  description:
    "Geona Labs researches, fine-tunes and evaluates local AI for Australia's regulated industries, then ships it as products you can check.",
  location: "Melbourne, Australia",
  /** Set NEXT_PUBLIC_SITE_URL on Vercel. Falls back to localhost so no domain is invented. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "en_AU",
  founded: "[YEAR]",
} as const;

/** Swap the background film by changing this one constant. */
export const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260809_012548_ef22562c-c0ae-4816-ad9d-f8922af4e6a7.mp4";

export const NAV = [
  { href: "/research", label: "Research" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
] as const;

export type Stat = {
  glyph: string;
  value: number;
  suffix?: string;
  label: string;
};

export const STATS: Stat[] = [
  { glyph: "#", value: 6, label: "Research tracks" },
  { glyph: "*", value: 3, label: "Products" },
  { glyph: ">", value: 2, label: "Live today" },
  { glyph: "<", value: 7, suffix: "B", label: "Parameter model in training" },
];

export const PILL_ROW = {
  avatars: ["C", "B", "E"],
  avatarsLabel: "CareCert, Carbonly and Exilink",
  pill: "Research lab · Melbourne, Australia",
} as const;

/* ------------------------------------------------------------------ */
/* Research                                                            */
/* ------------------------------------------------------------------ */

export type TrackStatus = "In progress" | "Planned";

export type Track = {
  id: string;
  number: string;
  title: string;
  question: string;
  output: string;
  status: TrackStatus;
};

export const TRACKS: Track[] = [
  {
    id: "domain-fine-tuning",
    number: "01",
    title: "Domain fine-tuning",
    question:
      "Can a 7B model learn the vocabulary and the judgement of a regulated domain well enough to be useful to a practitioner?",
    output:
      "ISM Control Mapper — Qwen2.5-7B with QLoRA. Model card and evaluation on [DATE].",
    status: "In progress",
  },
  {
    id: "evaluation-and-verification",
    number: "02",
    title: "Evaluation and verification",
    question:
      "How do you show that a small local model is right often enough to rely on, and know exactly where it is wrong?",
    output:
      "An open evaluation harness and a per-task results table. Scores: [PENDING].",
    status: "In progress",
  },
  {
    id: "local-and-sovereign-inference",
    number: "03",
    title: "Local and sovereign inference",
    question:
      "What does a regulated workload cost to run end to end inside Australia, on hardware a mid-sized organisation already owns?",
    output:
      "A reference deployment note and a cost per 1,000 findings: [PENDING].",
    status: "Planned",
  },
  {
    id: "agentic-systems",
    number: "04",
    title: "Agentic systems",
    question:
      "Where does an agent stop being useful and start being a liability in a workflow that ends in a signature?",
    output:
      "A bounded agent pattern with human sign-off recorded at the control-mapping step. Write-up: [DATE].",
    status: "Planned",
  },
  {
    id: "retrieval-for-regulation",
    number: "05",
    title: "Retrieval for regulation",
    question:
      "Can retrieval over the ISM and its supporting guidance keep a 7B model grounded, or does it only make a wrong answer sound sourced?",
    output:
      "A grounded-in-source score for the ISM Control Mapper. Value: [PENDING].",
    status: "Planned",
  },
  {
    id: "ai-security",
    number: "06",
    title: "AI security",
    question:
      "What does an attacker actually do to a locally hosted model, and which of those attacks change a compliance decision?",
    output:
      "A threat model for on-premise inference, mapped to the ISM. Publication: [DATE].",
    status: "Planned",
  },
];

export const MODEL = {
  name: "ISM Control Mapper",
  headline: "The first model out of the lab.",
  summary:
    "A 7B model fine-tuned to map security findings to Australian ISM controls. Built to run on the kind of hardware an Australian organisation can actually hold, not a datacentre it has to trust someone else with.",
  facts: [
    { label: "Base model", value: "Qwen2.5-7B" },
    { label: "Method", value: "QLoRA" },
    { label: "Training hardware", value: "Kaggle 2× T4" },
    { label: "Licence", value: "[TO BE CONFIRMED]" },
  ],
  ticker: [
    "base     Qwen2.5-7B",
    "method   QLoRA",
    "status   training · eval [PENDING]",
  ],
  eval: {
    caption:
      "Every number below is unset. Nothing is published until the harness and the held-out set are frozen.",
    columns: [
      "Control-match accuracy",
      "Grounded in source",
      "Cost per 1,000 findings",
    ],
    rows: [
      { model: "ISM Control Mapper 7B, local", values: ["[PENDING]", "[PENDING]", "[PENDING]"] },
      { model: "Base Qwen2.5-7B, no fine-tune", values: ["[PENDING]", "[PENDING]", "[PENDING]"] },
      { model: "Frontier baseline", values: ["[PENDING]", "[PENDING]", "[PENDING]"] },
    ],
    footnote:
      "Eval set, scoring method and run date: [PENDING]. The frontier baseline is a hosted model used only as a reference point, not as a component of any product.",
  },
} as const;

export const PAPERS = [
  {
    id: "TR-01",
    title:
      "ISM Control Mapper: QLoRA fine-tuning of Qwen2.5-7B for Australian ISM control mapping",
    kind: "Technical report 01",
    date: "[DATE]",
    status: "In preparation",
  },
  {
    id: "EP-01",
    title:
      "Evaluation protocol v0.1: scoring control match, grounding and cost for small local models",
    kind: "Evaluation protocol",
    date: "[DATE]",
    status: "Drafting",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export type Product = {
  id: string;
  name: string;
  status: "Live" | "Research preview";
  flagship?: boolean;
  href?: string;
  summary: string;
  audience: string;
  researchHref?: string;
  researchLabel?: string;
  dataHandling?: string;
  pricing?: string;
  cta?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "carecert",
    name: "CareCert",
    status: "Live",
    flagship: true,
    href: "https://ndiscert.vercel.app/",
    summary:
      "The flagship. CareCert is the lab's compliance product for NDIS providers, and the first place the research meets a real workflow.",
    audience:
      "NDIS providers preparing for registration, audit and the evidence that sits between them.",
    researchHref: "/research#evaluation-and-verification",
    researchLabel: "Research behind CareCert: evaluation and verification",
    dataHandling: "Sydney region; no participant data by design.",
    pricing: "[YOUR PRICING MODEL]",
    cta: "Open CareCert",
  },
  {
    id: "carbonly",
    name: "Carbonly",
    status: "Live",
    href: "https://carbonly-five.vercel.app/",
    summary:
      "Carbon measurement and reporting, built on the same local-model approach the lab uses everywhere else.",
    audience:
      "Australian organisations that report emissions and would rather compute them here than offshore the question.",
  },
  {
    id: "exilink",
    name: "Exilink",
    status: "Research preview",
    summary:
      "A research preview, not something you can buy. It exists to test an idea in public and will change shape.",
    audience:
      "Researchers and design partners who want to break it early. Access: [PENDING].",
  },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const ENGAGEMENTS = [
  {
    id: "private-ai-pilot",
    title: "Private AI pilot",
    body: "One workflow, one model, run inside your environment. We scope it, build it and leave you with the evaluation.",
    lead: "4–6 weeks",
  },
  {
    id: "fine-tune-and-evaluate",
    title: "Fine-tune and evaluate",
    body: "A domain model on your data with a published evaluation that says where it fails, not just where it wins.",
    lead: "6–10 weeks",
  },
  {
    id: "ai-security-assessment",
    title: "AI security assessment",
    body: "Threat modelling and testing for a model you already run, mapped to the controls your auditors ask about.",
    lead: "2–4 weeks",
  },
] as const;

export const CONTACT = {
  email: "[YOUR EMAIL]",
  links: [
    { label: "LinkedIn", value: "[LINKEDIN URL]", href: null },
    { label: "GitHub", value: "[GITHUB URL]", href: null },
    { label: "Hugging Face", value: "[HUGGING FACE URL]", href: null },
  ],
  security: "[SECURITY EMAIL]",
  abn: "[ABN once registered]",
  responseTime: "[RESPONSE TIME]",
} as const;

export const FOOTER_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/responsible-ai", label: "Responsible AI" },
] as const;
