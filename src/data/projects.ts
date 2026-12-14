import type { ProjectMediaItem } from "@/types/project-media";

export type Project = {
  slug: string;
  title: string;
  description: string;
  type: string;
  paragraphs: string[];
  bullets?: string[];
  stack: string[];
  github?: string;
  demo?: string;
  /** Button text for `demo`; defaults to "Live site →". */
  demoLabel?: string;
  media?: ProjectMediaItem[];
  evidenceTitle?: string;
  evidenceSubtitle?: string;
};

const RETAIL_OPS_MEDIA_BASE = "/projects/retail-ops-platform";

export const PROJECTS: Project[] = [
  {
    slug: "retail-operations-intelligence-platform",
    title: "Retail & Operations Intelligence Platform",
    description: "Python ELT pipeline for real retail data (UCI Online Retail II, about 1.07 million invoice lines) into PostgreSQL through bronze, silver and gold layers, with a rollback-on-failure quality gate and a FastAPI API.",
    type: "data engineering",
    paragraphs: [
      "An ELT pipeline for an online retailer, built on real data: the UCI Online Retail II dataset, about 1.07 million invoice lines from a UK gift-ware retailer between December 2009 and December 2011. It started on generated data for 10 stores. In December 2026 it moved to this real dataset, built with AI-assisted development (Claude Code) under my review, because real data is messier and teaches more.",
      "The pipeline downloads the workbook, stores the raw file and a Parquet copy by content hash, and bulk-loads every row into a bronze table as text with PostgreSQL COPY. SQL then builds the silver layer (typed order lines, markets and products) and the gold layer (daily sales by market and product returns).",
      "Not every odd row is an error. Cancellations, stock adjustments, postage lines and guest checkouts are kept and labelled, because dropping them would hide real business events. Rows that cannot be trusted, such as a missing invoice or a quantity that is not a number, are quarantined in bronze with a reason and never reach silver.",
      "Each run is one database transaction. If any error-level quality check fails (row counts, quarantine rate, positive sale quantities, no future dates, gold revenue matching silver), the whole load rolls back and the last good data stays in place. Prefect runs the stages, every run is recorded, and FastAPI serves sales, returns and run history.",
      "It has been tested end to end on a full-size sample file with the same shape as the real one, and the first run on the real file is next. It runs locally with Docker today. A weekly run in Azure (Blob Storage and Azure Database for PostgreSQL, scheduled by GitHub Actions with OIDC sign-in) is built and documented, but not switched on yet.",
    ],
    bullets: [
      "Built for a real dataset: about 1.07 million invoice lines (UCI Online Retail II, CC BY 4.0)",
      "Bronze, silver and gold layers in PostgreSQL, loaded with COPY",
      "Business events (cancellations, adjustments, guest checkouts) kept and labelled; bad rows quarantined with a reason",
      "One transaction per run: a failed quality gate rolls the whole load back",
      "Raw files stored by content hash, so an unchanged source is stored once",
      "6 FastAPI endpoints for sales, returns, health and pipeline runs",
      "50 pytest tests, 16 of them integration tests against a real PostgreSQL in CI",
      "Workflow orchestration with Prefect",
      "Azure infrastructure in Bicep, ready but not switched on yet",
    ],
    stack: [
      "Python",
      "PostgreSQL",
      "Prefect",
      "FastAPI",
      "pandas",
      "PyArrow",
      "Docker Compose",
      "GitHub Actions",
    ],
    github: "https://github.com/skeptre/retail-ops-platform",
    media: [
      {
        title: "End-to-End Medallion Pipeline Architecture",
        description:
          "Earlier version, on generated data. End-to-end Retail Ops platform architecture showing CSV ingestion, Prefect orchestration, Bronze/Silver/Gold transformations, validation and quarantine handling, analytics generation, and FastAPI serving endpoints.",
        image: `${RETAIL_OPS_MEDIA_BASE}/retail-ops-architecture.webp`,
        featured: true,
        category: "Architecture",
      },
      {
        title: "Successful Prefect-Orchestrated Pipeline Run",
        description:
          "Earlier version, on generated data. Successful Prefect-orchestrated pipeline execution generating 10 stores, 2,000 inventory rows, and 50,000 transactions before completing ingestion, transformation, gold analytics generation, and validation stages.",
        image: `${RETAIL_OPS_MEDIA_BASE}/prefect-pipeline-run.png`,
        primary: true,
        category: "Orchestration",
      },
      {
        title: "FastAPI Analytics Layer",
        description:
          "Earlier version, on generated data. FastAPI analytics layer exposing sales, inventory, health, and pipeline monitoring endpoints through OpenAPI/Swagger documentation.",
        image: `${RETAIL_OPS_MEDIA_BASE}/swagger-api-docs.png`,
        primary: true,
        category: "API Layer",
      },
      {
        title: "Bronze Table With Ingestion Metadata",
        description:
          "Earlier version, on generated data. Bronze-layer inventory table containing ingestion metadata, source lineage, quarantine tracking fields, and raw operational inventory records.",
        image: `${RETAIL_OPS_MEDIA_BASE}/bronze-inventory-table.png`,
        category: "Validation",
      },
      {
        title: "PostgreSQL Bronze/Silver/Gold Schemas",
        description:
          "Earlier version, on generated data. PostgreSQL database organized using Bronze, Silver, and Gold schemas to separate raw ingestion data, cleaned relational models, and analytics-ready datasets.",
        image: `${RETAIL_OPS_MEDIA_BASE}/postgres-medallion-schemas.png`,
        category: "Database",
      },
      {
        title: "Dockerized Local Infrastructure",
        description:
          "Earlier version, on generated data. Dockerized local infrastructure running PostgreSQL and pgAdmin services for pipeline execution, database management, and analytics development.",
        image: `${RETAIL_OPS_MEDIA_BASE}/docker-infrastructure.png`,
        category: "Infrastructure",
      },
    ],
  },
  {
    slug: "llm-benchmarking-framework-for-financial-sentiment-analysis",
    title: "LLM Benchmarking Framework for Financial Sentiment Analysis",
    description: "BSc final-year project benchmarking GPT-4o vs Gemini 2.5 Flash on financial sentiment datasets with F1, latency, hallucination analysis, and McNemar significance testing.",
    type: "machine learning / evaluation",
    paragraphs: [
      "Built a financial sentiment analysis benchmarking framework comparing OpenAI GPT-4o and Google Gemini 2.5 Flash on real-world finance datasets. The project automates dataset processing, prompt standardisation, prediction validation, evaluation metrics, and result visualisation to analyse how different LLMs perform on sentiment classification tasks.",
      "Implemented a full evaluation pipeline using Python and Jupyter across the Financial PhraseBank and FiQA datasets, covering standardised 3-class sentiment prediction (positive, negative, neutral), automated response validation, and label normalisation. Evaluation included accuracy, macro F1, per-class F1, latency, and hallucination analysis, with statistical significance testing via McNemar's Test and comparative confusion matrix visualisations.",
      "The project focused on reproducible benchmarking, clean evaluation methodology, and structured LLM comparison workflows rather than relying on anecdotal model outputs. I am re-running it with a larger, stratified dataset and stricter response parsing, and will publish the results once that is done.",
    ],
    bullets: [
      "Financial PhraseBank and FiQA dataset handling",
      "Standardised 3-class sentiment prediction across both models",
      "Accuracy, macro F1, per-class F1, latency, and hallucination analysis",
      "Automated response validation and label normalisation",
      "Statistical significance testing using McNemar's Test",
      "Confusion matrices and comparative visualisations",
      "Optimised API usage to reduce failed calls and improve cost efficiency",
    ],
    stack: [
      "Python",
      "OpenAI API",
      "Gemini API",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Jupyter Notebook",
    ],
  },
  {
    slug: "sana-wajid-photography",
    title: "Sana Wajid Photography",
    description: "Production photography portfolio for a Manchester-based wedding photographer, built with Next.js to match a Pixieset brand identity with improved responsiveness, SEO, and contact reliability.",
    type: "client work / frontend / production",
    paragraphs: [
      "Built a production-ready single-page photography portfolio website for Sana Wajid, a Manchester-based wedding and couple photographer. The site recreates the client's existing Pixieset visual identity using extracted design tokens, matched typography, warm editorial colours, cinematic image treatments, and responsive layouts.",
      "Implemented a polished frontend experience with a fullscreen hero, scroll-aware navigation, mobile overlay menu, pricing/package sections, animated FAQ accordion, and a validated contact form. Motion was added with Framer Motion while animation timing was tuned to avoid delaying key hero content and hurting Lighthouse performance.",
      "Integrated Resend for transactional email delivery from the contact form, including React Hook Form and Zod validation. Debugged and resolved production email delivery issues involving Resend workspace configuration, verified sending domain setup, and environment variable alignment.",
      "Added production SEO and deployment polish including OpenGraph image generation, metadata, location-focused copy for Manchester photography search visibility, JSON-LD LocalBusiness structured data, sitemap.xml, robots.txt, custom favicon, and deployment to Cloudflare Workers (OpenNext) with a custom domain.",
    ],
    bullets: [
      "Client-facing production website delivered for a real photography business",
      "Pixieset-inspired design system recreated from live-site design tokens",
      "Responsive single-page layout with cinematic image treatment and mobile-first readability",
      "Validated contact workflow using React Hook Form, Zod, and Resend",
      "Resolved real production email delivery issues across Resend, DNS/domain verification, and environment variables",
      "SEO implementation with metadata, OpenGraph image, sitemap, robots.txt, and LocalBusiness JSON-LD",
      "Performance tuning for animated hero content and image-heavy photography layout",
      "Deployed to Cloudflare Workers with a custom domain and verified sending domain",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Resend",
      "React Hook Form",
      "Zod",
      "Cloudflare Workers",
      "Sharp",
    ],
    demo: "https://sanawjd.com",
  },
  {
    slug: "bakery-online-ordering-shopify",
    title: "Bakery Online Ordering on Shopify",
    description: "Shopify store for an independent bakery: paid cake ordering instead of an email form, and a store the owner runs herself.",
    type: "client work / e-commerce / production",
    paragraphs: [
      "Built and customised a Shopify store for an independent bakery (client unnamed). Cake orders used to come in by email. Now customers choose a cake, pick a date and pay online, and each order reaches the bakery with every detail it needs.",
    ],
    bullets: [
      "One cake product with size and topper options; flavour, date and notes saved on each order",
      "Seven-day minimum notice built into the date picker, with clear error messages",
      "Order-first homepage: category filters, add to basket without leaving the page",
      "Owner changes flavours, prices and opening hours in the admin, no code needed",
      "Every change built on a draft copy of the theme and previewed before going live",
    ],
    stack: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "CSS",
      "Shopify metaobjects",
      "JSON templates",
    ],
  },
  {
    slug: "activity-tracker-mobile",
    title: "Activity Tracker — Mobile",
    description: "Cross-platform React Native fitness app with pedometer sensors, MobX state management and real-time step tracking, redesigned in 2026 with a browser demo.",
    type: "mobile / frontend",
    paragraphs: [
      "Built a cross-platform mobile fitness tracking application using React Native and Expo focused on step monitoring, activity management, and real-time fitness analytics. The application integrates device pedometer sensors to track daily steps, estimate calories burned, distance travelled, and activity duration, while persisting user data locally using AsyncStorage.",
      "Implemented authentication flows with login, registration, and session handling connected to a backend API. Designed a modular frontend architecture using feature-based structure, reusable form components, context providers, MobX state management, and service-layer abstractions for API communication and activity tracking.",
      "Developed real-time step tracking with background-aware lifecycle handling, weekly activity summaries, average step calculations, and historical progress visualisation. The project also includes activity CRUD functionality, responsive mobile navigation, form validation, and TypeScript-based type safety throughout the application.",
      "In 2026 I redesigned the frontend from scratch: a dark design system with its own tokens and UI kit, three animated SVG activity rings, a weekly goal chart, a live workout timer, a leaderboard podium and a floating tab bar. A one-tap demo account and a sensor check let the app run in any browser, deployed to Cloudflare Workers from its own branch.",
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "MobX",
      "React Navigation",
      "Axios",
      "AsyncStorage",
      "Expo Sensors",
      "React Hook Form",
    ],
    github: "https://github.com/skeptre/activity-tracker-frontend",
    demo: "https://activity-tracker.aliskepss.workers.dev",
    demoLabel: "Try the demo →",
    media: [
      {
        title: "2026 redesign",
        description:
          "Workouts with a live timer, the Today screen with three activity rings, and the leaderboard podium from the 2026 redesign.",
        image: "/projects/activity-tracker/cover.jpg",
        featured: true,
        category: "Interface",
      },
    ],
  },
  {
    slug: "activity-tracker-api",
    title: "Activity Tracker — API",
    description: "Node.js REST API for fitness and activity tracking with SQLite, Joi validation, Swagger UI documentation, and MVC-style architecture.",
    type: "backend / api",
    paragraphs: [
      "Built a RESTful fitness and activity tracking backend API using Express.js and SQLite, focused on managing workouts, weight tracking, daily goals, and user profile data.",
      "The project implements a structured backend architecture with separated routes, controllers, models, authentication middleware, and API documentation. Features include secure user authentication, workout and weight CRUD operations, daily goal and progress tracking, request validation using Joi, and interactive API documentation via Swagger UI.",
    ],
    bullets: [
      "Designed and implemented REST API endpoints for workouts, weight history, profiles, and user management",
      "Built server-side validation and error handling for incoming requests",
      "Integrated authentication middleware for protected routes and user-specific data access",
      "Structured the backend using MVC-style separation of concerns",
      "Implemented persistent data storage with SQLite",
      "Added API logging, CORS support, and JSON request handling",
      "Created interactive API documentation accessible through /docs",
      "Added database reset/wipe utilities and development tooling with Nodemon and Mocha",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "SQLite3",
      "Joi",
      "Swagger/OpenAPI",
      "Mocha",
      "Morgan",
      "CORS",
    ],
    github: "https://github.com/skeptre/activity-tracker-backend",
  },
];
