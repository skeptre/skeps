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
    description: "Python ELT platform with PostgreSQL, Prefect orchestration, medallion architecture, and a FastAPI analytics REST API. Containerised with Docker Compose.",
    type: "data engineering / backend",
    paragraphs: [
      "A Python-based ELT data engineering platform simulating a multi-location retail business pipeline. The project processes raw transactional, inventory, and store data through a full medallion-style architecture (Bronze, Silver, Gold) using PostgreSQL.",
      "Built ingestion pipelines to load raw CSV datasets into PostgreSQL, followed by in-database SQL transformations for cleaning, validation, deduplication, and aggregation. Implemented retry handling, quarantine logic for failed records, idempotent upserts, and pipeline run tracking to improve reliability and observability.",
      "Developed orchestration workflows using Prefect to automate ingestion, transformation, and validation stages. Created data quality checks to detect invalid or inconsistent records before promoting datasets through the pipeline.",
      "Exposed analytics through a FastAPI REST API with endpoints for daily sales metrics, inventory health alerts, and pipeline monitoring. Containerised the stack with Docker Compose, including PostgreSQL and pgAdmin for local development and testing.",
    ],
    bullets: [
      "End-to-end data engineering workflows",
      "ELT pipeline design",
      "Medallion architecture patterns (Bronze, Silver, Gold)",
      "SQL-based data transformation and deduplication",
      "Data quality validation and quarantine logic",
      "API-driven analytics serving",
      "Workflow orchestration with Prefect",
      "Docker-based infrastructure with Docker Compose",
      "Automated testing and CI-oriented development practices",
    ],
    stack: [
      "Python",
      "PostgreSQL",
      "Prefect",
      "FastAPI",
      "Docker",
      "Docker Compose",
    ],
    github: "https://github.com/skeptre/retail-ops-platform",
    media: [
      {
        title: "End-to-End Medallion Pipeline Architecture",
        description:
          "End-to-end Retail Ops platform architecture showing CSV ingestion, Prefect orchestration, Bronze/Silver/Gold transformations, validation and quarantine handling, analytics generation, and FastAPI serving endpoints.",
        image: `${RETAIL_OPS_MEDIA_BASE}/retail-ops-architecture.webp`,
        featured: true,
        category: "Architecture",
      },
      {
        title: "Successful Prefect-Orchestrated Pipeline Run",
        description:
          "Successful Prefect-orchestrated pipeline execution generating 10 stores, 2,000 inventory rows, and 50,000 transactions before completing ingestion, transformation, gold analytics generation, and validation stages.",
        image: `${RETAIL_OPS_MEDIA_BASE}/prefect-pipeline-run.png`,
        primary: true,
        category: "Orchestration",
      },
      {
        title: "FastAPI Analytics Layer",
        description:
          "FastAPI analytics layer exposing sales, inventory, health, and pipeline monitoring endpoints through OpenAPI/Swagger documentation.",
        image: `${RETAIL_OPS_MEDIA_BASE}/swagger-api-docs.png`,
        primary: true,
        category: "API Layer",
      },
      {
        title: "Bronze Table With Ingestion Metadata",
        description:
          "Bronze-layer inventory table containing ingestion metadata, source lineage, quarantine tracking fields, and raw operational inventory records.",
        image: `${RETAIL_OPS_MEDIA_BASE}/bronze-inventory-table.png`,
        category: "Validation",
      },
      {
        title: "PostgreSQL Bronze/Silver/Gold Schemas",
        description:
          "PostgreSQL database organized using Bronze, Silver, and Gold schemas to separate raw ingestion data, cleaned relational models, and analytics-ready datasets.",
        image: `${RETAIL_OPS_MEDIA_BASE}/postgres-medallion-schemas.png`,
        category: "Database",
      },
      {
        title: "Dockerized Local Infrastructure",
        description:
          "Dockerized local infrastructure running PostgreSQL and pgAdmin services for pipeline execution, database management, and analytics development.",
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
    slug: "support-ticket-management-api",
    title: "Support Ticket Management API",
    description: "FastAPI backend with JWT auth, SQLAlchemy ORM, Alembic migrations, Pydantic validation, pytest coverage, and Docker deployment.",
    type: "backend / api",
    paragraphs: [
      "Developed a backend support ticket management API using Python and FastAPI with JWT authentication, user registration/login flows, and per-user ticket CRUD operations. Implemented SQLAlchemy models, Alembic database migrations, Pydantic validation schemas, and protected API routes with ownership-based access control. Added Docker support, automated pytest test coverage, and environment-based configuration management for local development and deployment workflows.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Pydantic",
      "JWT",
      "pytest",
      "Docker",
    ],
    github: "https://github.com/skeptre/ticket-api",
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
    description: "Shopify store for an independent bakery: paid cake ordering with date rules and per-order details, an order-first homepage, and content the owner can edit without touching code.",
    type: "client work / e-commerce / production",
    paragraphs: [
      "Set up and customised the Shopify store for an independent high-street bakery, delivered through my agency. The client is not named here. The work covered the whole storefront: store setup, a theme built on Shopify's Horizon theme with bakery-specific sections written in Liquid, and the pages customers use to order for collection or local delivery.",
      "Turned celebration-cake orders from an email enquiry form into paid online ordering. The cake is modelled as one hidden product with four variants (size and optional topper). Everything else an order needs (flavour, collection date, topper wording, phone number, notes and acceptance of the terms) is captured as line-item properties, so each order arrives in the Shopify admin complete. The date picker enforces the bakery's seven-day minimum notice, customers can add more than one cake to the same order, and validation messages say exactly what to fix, with a phone fallback.",
      "Kept the store editable by a non-technical owner. Cake flavours live in a Shopify metaobject and prices are read from the product, so both are changed in the admin and the page updates without a code change. Opening hours on the contact page are rendered from the store's ordering-hours schedule, so they are not typed in two places.",
      "Rebuilt the homepage around ordering: category filter chips, add-to-basket without leaving the page, a sticky checkout bar, stock-aware product cards and a consistent 4:5 image frame. Replaced a broken third-party reviews app with a custom reviews section, added structured data for search, and made the delivery and collection wording identical on every page and at checkout.",
      "Every change was built on an unpublished duplicate of the live theme, checked in Shopify's theme preview on desktop and mobile, and published only after sign-off. Two bugs were traced to root cause on the way: a desktop footer cut off by page-wrapper CSS interacting with a fixed ordering-hours banner, and an order summary that went stale on browser back and forward, fixed by resyncing on the pageshow event.",
    ],
    bullets: [
      "Enquiry form replaced with paid online ordering for made-to-order cakes",
      "One product with size and topper variants; order details stored as line-item properties",
      "Minimum-notice rule enforced in the date picker, with clear validation and a phone fallback",
      "Flavours in a metaobject and prices read from the product, so the owner edits both in the admin",
      "Order-first homepage: category filters, in-page add-to-basket and a sticky checkout bar",
      "Custom reviews section in place of a broken app, plus structured data for search",
      "All changes made on duplicate draft themes and previewed before publishing",
      "Root-cause fixes for a layout bug and a back/forward state bug",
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
