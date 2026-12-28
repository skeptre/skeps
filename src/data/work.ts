/**
 * Everything shown on /projects: case studies, client work, SkepsLabs
 * experiments and university projects. Case-study pages still come from
 * PROJECTS (src/data/projects.ts); entries here link to them by slug.
 */

export type WorkCategory = "ai-data" | "software" | "web-mobile" | "client" | "lab" | "university";

export const WORK_FILTERS: { id: "all" | WorkCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-data", label: "AI & Data" },
  { id: "software", label: "Software" },
  { id: "web-mobile", label: "Web & Mobile" },
  { id: "client", label: "Client work" },
  { id: "lab", label: "SkepsLabs" },
  { id: "university", label: "University" },
];

/** Cover art: a real image, or a drawn illustration that fits the project. */
export type WorkCover =
  | { kind: "image"; src: string; alt: string; position?: string }
  | { kind: "browser"; url: string; tone: "warm" | "stone" | "mono" }
  | { kind: "terminal"; lines: string[] }
  | { kind: "board" }
  | { kind: "lambda" }
  | { kind: "orbit"; glyph: string };

export type WorkLink = { label: "Case study" | "Live" | "Demo" | "Code"; href: string };

export type WorkItem = {
  id: string;
  title: string;
  blurb: string;
  categories: WorkCategory[];
  /** Short mono line on the card, e.g. "data engineering" or "live · client". */
  kicker: string;
  status?: "live" | "in progress" | "private";
  year: string;
  stack: string[];
  cover: WorkCover;
  /** Bento footprint on large screens. */
  size: "hero" | "wide" | "tall" | "normal";
  /** Accent colour for glow and kicker. */
  accent: string;
  /** Shown instead of links when there is nothing public to open. */
  note?: string;
  links: WorkLink[];
  /** A project that runs on its own: its row reads this status file (see LiveStatus). */
  live?: WorkLive;
};

/**
 * Where a running project publishes its status. The row says "In progress"
 * until statusUrl loads, so it can be set before the site is public.
 * The host must also be in connect-src in src/proxy.ts.
 */
export type WorkLive = {
  /** The JSON file the row reads. */
  statusUrl: string;
  /** Linked when all is well. */
  dashboardUrl: string;
  /** Linked when something is wrong: the page that says what. */
  statusPageUrl: string;
};

const CYAN = "#67e8f9";
const LIME = "#bef264";
const VIOLET = "#a78bfa";
const AMBER = "#fbbf24";
const ROSE = "#fb7185";

export const WORK: WorkItem[] = [
  {
    id: "gb-grid",
    title: "GB Grid Data Pipeline",
    blurb:
      "ELT pipeline that ingests Great Britain electricity data from the Elexon and NESO APIs into PostgreSQL on Azure, across bronze, silver and gold layers, with dbt and pytest tests, set up to run hourly in GitHub Actions.",
    categories: ["ai-data"],
    kicker: "data engineering",
    status: "in progress",
    year: "2026",
    stack: ["Python", "SQL", "PostgreSQL", "dbt", "Azure", "GitHub Actions"],
    cover: {
      kind: "terminal",
      lines: [
        "elexon + neso apis -> blob storage",
        "load  bronze -> silver -> gold",
        "dbt build   40 data tests",
        "pytest      536 tests",
      ],
    },
    size: "hero",
    accent: CYAN,
    links: [{ label: "Code", href: "https://github.com/skeptre/gb-grid-pipeline" }],
    live: {
      statusUrl: "https://grid.aliskeps.com/status.json",
      dashboardUrl: "https://grid.aliskeps.com/dashboard.html",
      statusPageUrl: "https://grid.aliskeps.com/",
    },
  },
  {
    id: "retail-ops",
    title: "Retail & Operations Intelligence Platform",
    blurb:
      "A batch ELT pipeline for real retail data (UCI Online Retail II, about 1.07 million invoice lines) through bronze, silver and gold PostgreSQL schemas, with a quarantine for bad rows and a quality gate that rolls back a bad load, served through FastAPI. Runs locally; a weekly Azure run is built but not switched on yet.",
    categories: ["ai-data", "software"],
    kicker: "data engineering",
    year: "2026",
    stack: ["Python", "PostgreSQL", "Prefect", "FastAPI", "Docker Compose"],
    cover: {
      kind: "image",
      src: "/projects/retail-ops-platform/retail-ops-architecture.webp",
      alt: "Architecture diagram of the Retail Ops medallion pipeline",
    },
    size: "wide",
    accent: CYAN,
    links: [
      { label: "Case study", href: "/projects/retail-operations-intelligence-platform" },
      { label: "Code", href: "https://github.com/skeptre/retail-ops-platform" },
    ],
  },
  {
    id: "agent-team",
    title: "Agent Team: AI agents that check each other",
    blurb:
      "A team of AI agents for Claude: a Lead and 19 specialists that plan, build, test, review and verify the work, and stop for my approval before anything is merged. Its first job, a go-live check of my grid pipeline, found six faults while every test was passing. The fixes are merged, and the tests went from 75 to 530. Anyone can install it as a Claude Code plugin.",
    categories: ["ai-data"],
    kicker: "ai agents",
    year: "2026",
    stack: ["Claude Code", "Claude Opus", "Claude Sonnet", "Claude Haiku"],
    cover: {
      kind: "terminal",
      lines: ["lead -> plan -> gate 1 (you approve)", "build -> test -> review -> verify", "critics never see the builder's notes", "gate 2: nothing merged without you"],
    },
    size: "normal",
    accent: VIOLET,
    links: [{ label: "Code", href: "https://github.com/skeptre/agent-team" }],
  },
  {
    id: "bug-squad",
    title: "Bug Squad: AI agents that fix bugs",
    blurb:
      "In progress. Writer, Tester and Reviewer agents fix bugs, and an eval harness plants 10 bugs in a toy library to score how many they really fix. Runs on the Claude API or a local model through Ollama.",
    categories: ["ai-data"],
    kicker: "ai agents",
    status: "in progress",
    year: "2026",
    stack: ["Python", "Claude API", "Ollama"],
    cover: {
      kind: "terminal",
      lines: ["writer -> tester -> reviewer", "eval: 10 planted bugs", "guardrails: read-only tests, sandboxed paths"],
    },
    size: "normal",
    accent: VIOLET,
    links: [{ label: "Code", href: "https://github.com/skeptre/bug-squad" }],
  },
  {
    id: "llm-benchmark",
    title: "LLM Benchmarking Framework for Financial Sentiment Analysis",
    blurb:
      "My final-year project: a harness comparing GPT-4o and Gemini 2.5 Flash on financial sentiment with standardised prompts, response validation and McNemar significance testing. Results are being re-run.",
    categories: ["ai-data", "university"],
    kicker: "ml evaluation",
    year: "2026",
    stack: ["Python", "OpenAI API", "Gemini API", "Pandas", "Scikit-learn"],
    cover: {
      kind: "terminal",
      lines: ["eval gpt-4o            ✓ done", "eval gemini-2.5-flash  ✓ done", "mcnemar  paired outcomes", "# re-running: larger dataset, stricter parsing"],
    },
    size: "tall",
    accent: VIOLET,
    links: [{ label: "Case study", href: "/projects/llm-benchmarking-framework-for-financial-sentiment-analysis" }],
  },
  {
    id: "activity-tracker",
    title: "Activity Tracker — Mobile",
    blurb:
      "Cross-platform step tracker redesigned in 2026: three animated activity rings, live workout timer, leaderboard podium and a one-tap demo that runs in the browser.",
    categories: ["web-mobile", "university"],
    kicker: "mobile · react native",
    status: "live",
    year: "2025 → 2026",
    stack: ["React Native", "Expo", "TypeScript", "MobX"],
    cover: {
      kind: "image",
      src: "/projects/activity-tracker/cover.jpg",
      alt: "Three screens of the Activity Tracker app: rings, workouts and leaderboard",
    },
    size: "wide",
    accent: LIME,
    links: [
      { label: "Demo", href: "https://activity-tracker.aliskepss.workers.dev" },
      { label: "Case study", href: "/projects/activity-tracker-mobile" },
      { label: "Code", href: "https://github.com/skeptre/activity-tracker-frontend" },
    ],
  },
  {
    id: "construction-site",
    title: "Construction firm website",
    blurb:
      "B2B site for a construction and interior-finishing firm (client unnamed), built around one goal: architects and contractors sending tender requests with their files.",
    categories: ["client", "web-mobile"],
    kicker: "client · construction",
    status: "live",
    year: "2026",
    stack: ["Astro", "TypeScript", "Cloudflare Workers"],
    cover: {
      kind: "terminal",
      lines: [
        "site: Astro on Cloudflare Workers",
        "audience: architects, contractors",
        "goal: tender request + files",
      ],
    },
    size: "normal",
    accent: AMBER,
    note: "Client site, not linked here",
    links: [],
  },
  {
    id: "sana",
    title: "Sana Wajid Photography",
    blurb:
      "Portfolio for a Manchester wedding photographer: cinematic layout, validated contact form with Resend, structured data and local SEO.",
    categories: ["client", "web-mobile"],
    kicker: "client · photography",
    status: "live",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
    cover: { kind: "browser", url: "sanawjd.com", tone: "warm" },
    size: "normal",
    accent: ROSE,
    links: [
      { label: "Live", href: "https://sanawjd.com" },
      { label: "Case study", href: "/projects/sana-wajid-photography" },
    ],
  },
  {
    id: "bakery-shop",
    title: "Bakery online ordering",
    blurb:
      "Shopify store for an independent bakery (client unnamed): paid cake ordering with date rules and per-order details, an order-first homepage, and content the owner edits herself.",
    categories: ["client", "web-mobile"],
    kicker: "client · e-commerce",
    status: "live",
    year: "2026",
    stack: ["Shopify", "Liquid", "JavaScript"],
    cover: {
      kind: "terminal",
      lines: [
        "product: cake  variants: size x topper",
        "line item: flavour, collection date, notes",
        "rule: collection date >= today + 7 days",
        "theme: draft copy -> preview -> publish",
      ],
    },
    size: "normal",
    accent: LIME,
    links: [{ label: "Case study", href: "/projects/bakery-online-ordering-shopify" }],
  },
  {
    id: "virezio",
    title: "Virezio",
    blurb:
      "The two-person agency I run: the agency site, free lead-capture tools (website check, invoice and quote generators) and an internal quote builder behind Cloudflare Access.",
    categories: ["client", "web-mobile"],
    kicker: "agency · since 2026",
    status: "live",
    year: "2026",
    stack: ["TypeScript", "Cloudflare Workers", "Cloudflare Access"],
    cover: { kind: "browser", url: "virezio.com", tone: "mono" },
    size: "wide",
    accent: "#e4e4e7",
    links: [{ label: "Live", href: "https://virezio.com" }],
  },
  {
    id: "log-triage",
    title: "Log Triage CLI",
    blurb:
      "A command-line tool that will group errors in Apache and Linux log files and draft a Markdown defect report. Done so far: the log parser, with pytest tests and CI. I'm writing this one myself, step by step.",
    categories: ["software"],
    kicker: "python · cli",
    status: "in progress",
    year: "2026",
    stack: ["Python", "pytest", "GitHub Actions"],
    cover: {
      kind: "terminal",
      lines: ["parse apache_2k.log   ok", "next: group errors", "next: defect report (markdown)"],
    },
    size: "normal",
    accent: LIME,
    note: "Code not public yet",
    links: [],
  },
  {
    id: "ticket-classifier",
    title: "LLM Support-Ticket Classifier",
    blurb:
      "Sends 50 made-up support tickets to an LLM with two prompts, then measures accuracy, a confusion matrix, time, tokens and cost. Draft built with AI-assisted development (Claude Code); I'm reviewing it now.",
    categories: ["ai-data"],
    kicker: "llm evaluation",
    status: "in progress",
    year: "2026",
    stack: ["Python", "Claude API", "OpenAI API", "pytest"],
    cover: {
      kind: "terminal",
      lines: ["tickets: 50   prompts: 2", "metrics: accuracy, confusion matrix", "cost: time, tokens, $"],
    },
    size: "normal",
    accent: AMBER,
    note: "Code not public yet",
    links: [],
  },
  {
    id: "char-gpt",
    title: "Character-Level GPT from Scratch",
    blurb:
      "A character-level GPT built in four stages on Tiny Shakespeare, following Andrej Karpathy's \"Let's build GPT\". Draft built with AI-assisted development (Claude Code); I'm working through each stage by hand.",
    categories: ["ai-data"],
    kicker: "learning ml",
    status: "in progress",
    year: "2026",
    stack: ["Python", "PyTorch"],
    cover: {
      kind: "terminal",
      lines: ["bigram -> attention head", "multi-head + feed-forward", "stacked blocks, residuals, layer norm"],
    },
    size: "normal",
    accent: VIOLET,
    note: "Code not public yet",
    links: [],
  },
  {
    id: "vit",
    title: "Vision Transformer on Small Data",
    blurb:
      "A vision transformer written from scratch and trained on MNIST subsets next to a small CNN, with the same data and settings. Draft built with AI-assisted development (Claude Code); I'm working through it by hand.",
    categories: ["ai-data"],
    kicker: "learning ml",
    status: "in progress",
    year: "2026",
    stack: ["Python", "PyTorch"],
    cover: { kind: "orbit", glyph: "▦" },
    size: "normal",
    accent: CYAN,
    note: "Code not public yet",
    links: [],
  },
  {
    id: "xai",
    title: "Learning Explainable AI (XAI)",
    blurb:
      "Learning explainable AI: how tools like SHAP show which features drive a model's predictions, starting with small scikit-learn models. Draft built with AI-assisted development (Claude Code); I'm working through it by hand.",
    categories: ["ai-data"],
    kicker: "learning ml",
    status: "in progress",
    year: "2026",
    stack: ["Python", "scikit-learn", "SHAP"],
    cover: { kind: "orbit", glyph: "◇" },
    size: "normal",
    accent: ROSE,
    note: "Code not public yet",
    links: [],
  },
  {
    id: "calisthenics",
    title: "Calisthenics Guide",
    blurb:
      "Installable beginner's guide with a rotatable 3D body, a full skill tree and onboarding that builds your path from the equipment you have.",
    categories: ["lab", "web-mobile"],
    kicker: "skepslabs · pwa",
    status: "live",
    year: "2026",
    stack: ["3D web", "PWA", "Cloudflare Workers"],
    cover: { kind: "orbit", glyph: "◎" },
    size: "tall",
    accent: LIME,
    links: [{ label: "Live", href: "https://skepslabs.com/calisthenics" }],
  },
  {
    id: "menagerie",
    title: "Menagerie",
    blurb: "A 3D animal museum you walk through in the browser: a playful experiment in real-time 3D on the web.",
    categories: ["lab"],
    kicker: "skepslabs · 3d",
    status: "live",
    year: "2026",
    stack: ["3D web", "Cloudflare Workers"],
    cover: { kind: "orbit", glyph: "✦" },
    size: "normal",
    accent: AMBER,
    links: [{ label: "Live", href: "https://skepslabs.com/menagerie" }],
  },
  {
    id: "connect4",
    title: "Connect 4 Plus",
    blurb:
      "One game, three paradigms: the same Connect 4 variant written in C++ (object-oriented), Haskell (functional) and Prolog (logic), comparing how each models the board and checks for a win.",
    categories: ["university"],
    kicker: "programming languages",
    year: "2026",
    stack: ["C++", "Haskell", "Prolog"],
    cover: { kind: "board" },
    size: "wide",
    accent: ROSE,
    links: [],
  },
  {
    id: "orders-api",
    title: "Orders API",
    blurb:
      "A web service for baskets, checkout and orders, with card-number checks at checkout, built with a ports-and-adapters layout and covered by 4 test classes.",
    categories: ["university", "software"],
    kicker: "university · java",
    year: "2026",
    stack: ["Java 21", "Spring Boot"],
    cover: {
      kind: "terminal",
      lines: ["POST /basket/items", "POST /checkout   card check", "GET  /orders"],
    },
    size: "normal",
    accent: AMBER,
    note: "University project, no public code",
    links: [],
  },
  {
    id: "simple-frustration",
    title: "SimpleFrustration",
    blurb: "A simulation of the board game Frustration, built to practise object-oriented design with five patterns: Strategy, Factory, Decorator, Observer and Command.",
    categories: ["university", "software"],
    kicker: "university · design patterns",
    year: "2025",
    stack: ["Java"],
    cover: { kind: "orbit", glyph: "⬡" },
    size: "normal",
    accent: LIME,
    note: "University project, no public code",
    links: [],
  },
  {
    id: "volcano",
    title: "VolcanoWebService",
    blurb: "A web service that answers queries about volcanoes and their eruptions from a supplied SQLite database.",
    categories: ["university", "software"],
    kicker: "university · web service",
    year: "2025",
    stack: ["Java", "SQLite"],
    cover: {
      kind: "terminal",
      lines: ["GET /volcanoes?country=Italy", "GET /eruptions?since=1900"],
    },
    size: "normal",
    accent: ROSE,
    note: "University project, no public code",
    links: [],
  },
  {
    id: "mybooks",
    title: "MyBooks",
    blurb: "Static web pages for a bookshop, built without a framework.",
    categories: ["university", "web-mobile"],
    kicker: "university · year 1",
    year: "2024",
    stack: ["HTML", "CSS", "JavaScript"],
    cover: { kind: "browser", url: "mybooks", tone: "stone" },
    size: "normal",
    accent: "#e4e4e7",
    note: "University project, no public code",
    links: [],
  },
  {
    id: "activity-api",
    title: "Activity Tracker — API",
    blurb: "The team's Express and SQLite backend for workouts, weight and goals, with Joi validation and Swagger docs.",
    categories: ["software", "university"],
    kicker: "team project · api",
    year: "2025",
    stack: ["Node.js", "Express.js", "SQLite3", "Swagger/OpenAPI"],
    cover: {
      kind: "terminal",
      lines: ["GET  /api/activity/workouts", "→ 200  [{ id: 4, type: 'run' }]", "GET  /docs  → Swagger UI"],
    },
    size: "normal",
    accent: LIME,
    links: [
      { label: "Case study", href: "/projects/activity-tracker-api" },
      { label: "Code", href: "https://github.com/skeptre/activity-tracker-backend" },
    ],
  },
  {
    id: "library",
    title: "Skeps Library",
    blurb: "A 3D shelf of the books, sources and notes behind my journey, browsed like a real library.",
    categories: ["lab"],
    kicker: "skepslabs · 3d",
    status: "private",
    year: "2026",
    stack: ["3D web"],
    cover: { kind: "orbit", glyph: "❦" },
    size: "wide",
    accent: VIOLET,
    links: [],
    note: "Password-protected for now",
  },
];
