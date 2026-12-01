import evalData from "@/data/eval-results.json";

/**
 * Single source of truth for every fact and link on the site.
 * Nothing here may be invented. Anything unknown is `null`, and the UI hides
 * the element that would show it. Values still to be supplied are listed in
 * README "Before launch".
 */

export const DEFAULT_SITE_URL = "https://geona-beta.vercel.app";

export const SITE = {
  name: "Reddara Labs",
  shortName: "Reddara",
  tagline: "Applied AI research, proven on the ground.",
  description:
    "Reddara Labs researches, fine-tunes and evaluates local AI for Australia's regulated industries, and ships products you can check.",
  location: "Melbourne, Australia",
  /** Set NEXT_PUBLIC_SITE_URL on Vercel; trailing slash stripped. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ""),
  locale: "en_AU",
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

/** Derived at the bottom of this file from TRACKS, PRODUCTS and MODEL. */

export const PILL_ROW = {
  avatars: ["C", "T", "E"],
  avatarsLabel: "CareCert, trase and ExiLnk",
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
      "ISM Control Mapper — Qwen2.5-7B with QLoRA. Model card and evaluation to follow.",
    status: "In progress",
  },
  {
    id: "evaluation-and-verification",
    number: "02",
    title: "Evaluation and verification",
    question:
      "How do you show that a small local model is right often enough to rely on, and know exactly where it is wrong?",
    output:
      "An open evaluation harness and a per-task results table.",
    status: "In progress",
  },
  {
    id: "local-and-sovereign-inference",
    number: "03",
    title: "Local and sovereign inference",
    question:
      "What does a regulated workload cost to run end to end inside Australia, on hardware a mid-sized organisation already owns?",
    output:
      "A reference deployment note and a cost per 1,000 findings.",
    status: "Planned",
  },
  {
    id: "agentic-systems",
    number: "04",
    title: "Agentic systems",
    question:
      "Where does an agent stop being useful and start being a liability in a workflow that ends in a signature?",
    output:
      "A bounded agent pattern with human sign-off recorded at the control-mapping step.",
    status: "Planned",
  },
  {
    id: "retrieval-for-regulation",
    number: "05",
    title: "Retrieval for regulation",
    question:
      "Can retrieval over the ISM and its supporting guidance keep a 7B model grounded, or does it only make a wrong answer sound sourced?",
    output:
      "A grounded-in-source score for the ISM Control Mapper.",
    status: "Planned",
  },
  {
    id: "ai-security",
    number: "06",
    title: "AI security",
    question:
      "What does an attacker actually do to a locally hosted model, and which of those attacks change a compliance decision?",
    output:
      "A threat model for on-premise inference, mapped to the ISM.",
    status: "Planned",
  },
];

export type EvalValue = string | number | null;
export type EvalResults = {
  caption: string;
  columns: string[];
  rows: { model: string; values: EvalValue[] }[];
  /** Optional run details; each is hidden while null. */
  evalSet: string | null;
  method: string | null;
  runDate: string | null;
  footnote: string;
};

export const MODEL = {
  name: "ISM Control Mapper",
  /** Parameter count in billions; feeds the home-page stat. */
  paramsB: 7,
  headline: "The lab's first model.",
  /** Short line for the home hero. */
  blurb: "In training to map security findings to Australian ISM controls.",
  summary:
    "A 7B model being fine-tuned to map security findings to Australian ISM controls. Designed to run on the kind of hardware an Australian organisation can actually hold, not a datacentre it has to trust someone else with.",
  facts: [
    { label: "Base model", value: "Qwen2.5-7B" },
    { label: "Method", value: "QLoRA" },
    { label: "Training hardware", value: "Kaggle 2× T4" },
    /** Set when the licence is confirmed; the row is hidden while null. */
    { label: "Licence", value: null as string | null },
  ],
  ticker: [
    "base     Qwen2.5-7B",
    "method   QLoRA",
    "status   training · eval pending",
  ],
  /** Numbers live in data/eval-results.json. */
  eval: evalData as EvalResults,
} as const;

export const PAPERS = [
  {
    id: "TR-01",
    title:
      "ISM Control Mapper: QLoRA fine-tuning of Qwen2.5-7B for Australian ISM control mapping",
    kind: "Technical report 01",
    date: null as string | null,
    status: "In preparation",
  },
  {
    id: "EP-01",
    title:
      "Evaluation protocol v0.1: scoring control match, grounding and cost for small local models",
    kind: "Evaluation protocol",
    date: null as string | null,
    status: "Drafting",
  },
];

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
  /** One line for cards on the home page. */
  tagline: string;
  pricing?: string | null;
  cta?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "carecert",
    name: "CareCert",
    status: "Live",
    flagship: true,
    href: "https://ndiscert.vercel.app/",
    tagline: "Compliance evidence for NDIS providers.",
    summary:
      "The flagship. CareCert is the lab's compliance product for NDIS providers, and the first place the research meets a real workflow.",
    audience:
      "NDIS providers preparing for registration, audit and the evidence that sits between them.",
    researchHref: "/research#evaluation-and-verification",
    researchLabel: "The research behind CareCert",
    dataHandling:
      "Database, sign-in and files are stored in Sydney. Some processing happens outside Australia. Built not to store participant data.",
    pricing: null,
    cta: "Open CareCert",
  },
  {
    id: "trase",
    name: "trase",
    status: "Live",
    href: "https://carbonly-five.vercel.app/",
    tagline: "Verified records of trades work, and certificate estimates.",
    summary:
      "A verified record of trades work at an address, plus a free estimate of Victorian VEU and NSW ESS certificates. Estimates are illustrative, not a quote. Its AI features run on NVIDIA's hosted API.",
    audience: "Tradies and homeowners.",
  },
  {
    id: "exilink",
    name: "ExiLnk",
    status: "Live",
    href: "https://exilnk.vercel.app/",
    tagline: "Skills passports and evidence-based hiring.",
    summary:
      "Build a free skills passport, or compare consented applicants for an Australian role on the work evidence they provide.",
    audience: "Early-career candidates and the Australian employers hiring them.",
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
  /** Public inbox. null hides it. The form delivers to CONTACT_TO_EMAIL (env). */
  email: null as string | null,
  /** Only entries with an href are rendered. */
  links: [
    { label: "LinkedIn", href: null as string | null },
    { label: "GitHub", href: "https://github.com/mridungeorge" },
    { label: "Hugging Face", href: "https://huggingface.co/GeMri98" },
  ],
  security: null as string | null,
  abn: null as string | null,
  responseTime: null as string | null,
};

export const ABOUT = {
  heading: "About the lab",
  name: "George Mridun",
  body: "Reddara Labs is an applied AI research lab in Melbourne. It studies whether small, local models can do regulated work, publishes how they are evaluated, and ships products you can open and check.",
  study:
    "Also studying part-time for a Master of Research Studies at Torrens University Australia (in progress), on how to trust AI-based vulnerability scanning in DevSecOps pipelines in Australian healthcare IT. It is separate from the lab's work.",
  portfolio: { label: "georgemridun.dev", href: "https://georgemridun.dev" },
} as const;

export const FOOTER_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/responsible-ai", label: "Responsible AI" },
] as const;

/* ------------------------------------------------------------------ */
/* Derived facts: counts come from the data above, so they cannot drift */
/* ------------------------------------------------------------------ */

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export const numberWord = (n: number) => NUMBER_WORDS[n] ?? String(n);

export const COUNTS = {
  tracks: TRACKS.length,
  tracksInProgress: TRACKS.filter((t) => t.status === "In progress").length,
  products: PRODUCTS.length,
  live: PRODUCTS.filter((p) => p.status === "Live").length,
};

export const STATS: Stat[] = [
  { glyph: "#", value: COUNTS.tracks, label: "Research tracks" },
  { glyph: "*", value: COUNTS.products, label: "Products" },
  { glyph: ">", value: COUNTS.live, label: "Live today" },
  { glyph: "<", value: MODEL.paramsB, suffix: "B", label: "Parameter model in training" },
];
