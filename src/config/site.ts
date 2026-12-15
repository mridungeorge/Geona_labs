import evalData from "@/data/eval-results.json";

/**
 * Single source of truth for every fact and link on the site.
 * Nothing here may be invented. Anything unknown is `null`, and the UI hides
 * the element that would show it. Values still to be supplied are listed in
 * README "Before launch".
 */

export const DEFAULT_SITE_URL = "https://reddara.vercel.app";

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

/** Built at the bottom of this file. */

export const PILL_ROW = {
  avatars: ["C", "T", "E"],
  avatarsLabel: "CareCert, trase and ExiLnk",
  pill: "Research lab · Melbourne, Australia",
} as const;

/* ------------------------------------------------------------------ */
/* Research                                                            */
/* ------------------------------------------------------------------ */

export type ExternalRef = { label: string; href: string };

export type TrackStatus = "In progress" | "Planned" | "Published";

export type Track = {
  id: string;
  number: string;
  title: string;
  question: string;
  output: string;
  status: TrackStatus;
  note?: string;
  /** Shown after the output text. */
  links?: ExternalRef[];
};

const HF = "https://huggingface.co";
const hfModel = (repo: string): ExternalRef => ({ label: repo, href: `${HF}/GeMri98/${repo}` });

export const HVAC = {
  name: "HVAC Digital Twin series",
  status: "Published",
  pipeline:
    "RC thermal digital twin + PPO agent + QLoRA LLM explainer → tool-use agent → GRPO setpoint controller → v16 fault diagnosis",
  hardware: "Colab T4 → Kaggle 2×T4",
  models: [
    "hvac-twin-explainer",
    "hvac-twin-explainer-v4",
    "hvac-twin-agent-v5",
    "hvac-twin-grpo-v8",
    "hvac-digital-twin-v16",
  ].map(hfModel),
  datasets: [
    { label: "hvac-fdd-bench", href: `${HF}/datasets/GeMri98/hvac-fdd-bench` },
  ] as ExternalRef[],
};

/** Every HVAC repo, datasets labelled, for lists that mix the two. */
export const HVAC_REPOS: ExternalRef[] = [
  ...HVAC.models,
  ...HVAC.datasets.map((d) => ({ ...d, label: `${d.label} (dataset)` })),
];

/** Supplied by the lab; not derived from HVAC.models, which lists a subset. */
const HF_MODEL_COUNT = 7;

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
    note:
      "A shared evaluation layer runs across CareCert and trase: output, latency and cost are logged and checked against hand-written known-correct sets.",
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
      "AgentGuard — Qwen2.5-3B with QLoRA. Checks a proposed agent tool call against the task, approved scope and recent history, and returns allow or block with a reason.",
    links: [hfModel("agentguard-qwen2.5-3b-lora")],
    note:
      "Research prototype on synthetic data, not a production security control. On converted InjecAgent action checks it blocked 78% of attacks (156/200) with no legitimate checks blocked. Next: a threat model for on-premise inference, mapped to the ISM.",
    status: "Published",
  },
  {
    id: "physical-systems",
    number: "07",
    title: "Physical systems",
    question: "Digital twins, RL and LLM explainers.",
    output: "",
    links: HVAC_REPOS,
    status: "Published",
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
  status: "Live" | "Research preview" | "Rebuilding";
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
    href: "https://carecert.reddara.dev",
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
    href: "https://trase.reddara.dev",
    tagline: "Verified records of trades work, and certificate estimates.",
    summary:
      "A verified record of trades work at an address, plus a free estimate of Victorian VEU and NSW ESS certificates. Estimates are illustrative, not a quote. Its AI features run on NVIDIA's hosted API.",
    audience: "Tradies and homeowners.",
  },
  {
    id: "exilnk",
    name: "ExiLnk",
    status: "Rebuilding",
    href: "https://exilnk.reddara.dev",
    tagline:
      "Work-defence verification — candidates defend decisions in their own submitted work.",
    summary:
      "Work-defence verification — candidates defend decisions in their own submitted work.",
    audience: "Early-career candidates and the Australian employers hiring them.",
  },
];

/** Not released: no external links, and deliberately outside PRODUCTS and COUNTS. */
export type DevProduct = {
  id: string;
  name: string;
  status: "Building" | "Design";
  audience: string;
  description: string;
  points: string[];
  research?: { href: string; label: string };
};

export const IN_DEVELOPMENT = {
  id: "in-development",
  heading: "In development",
  intro:
    "Products we're building now. Not yet released — no live link until they pass our own review.",
  products: [
    {
      id: "mep-copilot",
      name: "MEP Co-pilot",
      status: "Building",
      audience: "Australian mechanical building services (HVAC) engineers",
      description:
        "From drawing to verification for mechanical services. Generates HVAC layouts and diagrams from scratch or from architect drawings, checks them against Australian standards, and keeps a qualified engineer in control of every sign-off.",
      points: [
        "Australian standards layer on top of general drawing agents",
        "New drawings from scratch, or from architect sets",
        "Guided input for engineers who don't want to write prompts",
        "Engineer validates every output before it's used",
      ],
      research: {
        href: "/research#physical-systems",
        label: "Related research: HVAC digital twin track",
      },
    },
    {
      id: "cloud-forge",
      name: "Cloud Forge",
      status: "Building",
      audience: "Solution architects and cloud engineers",
      description:
        "An AI solution architect for AWS, Azure and GCP. A guided questionnaire turns your priorities into a cloud design you can edit, then generates the Terraform and Ansible to deploy it.",
      points: [
        "Choose what matters most: availability, backup or security",
        "Edit the design and see it per provider",
        "Cost estimate across all three clouds",
        "Test the design locally on Docker and Kubernetes before deploying",
      ],
    },
  ] as DevProduct[],
};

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
  founded: "Founded 2025 by George Mridun, research scientist and AI engineer.",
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
  tracksPlanned: TRACKS.filter((t) => t.status === "Planned").length,
  tracksPublished: TRACKS.filter((t) => t.status === "Published").length,
  live: PRODUCTS.filter((p) => p.status === "Live").length,
};

export const STATS: Stat[] = [
  { glyph: "#", value: HF_MODEL_COUNT, label: "Models on Hugging Face" },
  { glyph: "+", value: HVAC.datasets.length, label: "Open benchmark dataset" },
  { glyph: "*", value: COUNTS.products, label: "Products" },
  { glyph: ">", value: COUNTS.tracksInProgress, label: "Research tracks running" },
];
