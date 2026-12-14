import type { Metadata } from "next";
import Link from "next/link";

import BackLink from "@/components/ui/BackLink";
import { SITE } from "@/config/site";
import { NOW_UPDATED } from "@/data/now";

export const metadata: Metadata = {
  title: "Now",
  description: `What ${SITE.name} is working on and learning at the moment. Updated by hand.`,
  alternates: { canonical: `${SITE.url}/now` },
};


type Item = {
  eyebrow: string;
  title: string;
  body: string;
  link?: { href: string; label: string; external?: boolean; ariaLabel?: string };
};

const ITEMS: Item[] = [
  {
    eyebrow: "Looking for",
    title: "My first engineering role",
    body: "Junior software engineer, data, AI and application support roles, including graduate schemes, anywhere in the UK. I work best in a team, so that matters to me as much as the stack.",
    link: { href: "/contact", label: "Get in touch →" },
  },
  {
    eyebrow: "Building",
    title: "GB Grid Data Pipeline",
    body: "An ELT pipeline for Great Britain electricity data: Elexon and NESO APIs into PostgreSQL on Azure, with dbt tests, set up to run hourly in GitHub Actions.",
    link: {
      href: "https://github.com/skeptre/gb-grid-pipeline",
      label: "See the code →",
      external: true,
      ariaLabel: "See the GB Grid Data Pipeline code on GitHub in a new tab",
    },
  },
  {
    eyebrow: "Building",
    title: "Bug Squad: AI agents that fix bugs",
    body: "Writer, Tester and Reviewer agents fix bugs, and an eval harness plants 10 bugs in a toy library to score how many they really fix. I'm writing the agent loop and hand-offs myself.",
    link: {
      href: "https://github.com/skeptre/bug-squad",
      label: "See the code →",
      external: true,
      ariaLabel: "See the Bug Squad code on GitHub in a new tab",
    },
  },
  {
    eyebrow: "Just shipped",
    title: "Activity Tracker, redesigned",
    body: "Rebuilt the frontend of my team's React Native step tracker with a new design system, animated activity rings and a demo mode that runs in any browser.",
    link: {
      href: "https://activity-tracker.aliskepss.workers.dev",
      label: "Try the demo →",
      external: true,
      ariaLabel: "Try the Activity Tracker demo in a new tab",
    },
  },
  {
    eyebrow: "Re-running",
    title: "LLM sentiment benchmark",
    body: "Running my final-year GPT-4o vs Gemini 2.5 Flash benchmark again with a larger, stratified dataset and stricter response parsing before I publish figures.",
    link: { href: "/projects/llm-benchmarking-framework-for-financial-sentiment-analysis", label: "Read the case study →" },
  },
  {
    eyebrow: "Learning: transformers",
    title: "AI and ML, instead of a master's",
    body: "Working by hand through a character-level GPT and a vision transformer in PyTorch, and explainable AI with SHAP, to understand attention, training loops and evaluation. I started with no prior ML background in September 2026.",
  },
  {
    eyebrow: "Learning: data structures & algorithms",
    title: "DSA in Python, then in C",
    body: "Practising DSA problems in Python, then solving each one again in C to understand what happens under the hood: memory and pointers.",
  },
  {
    eyebrow: "Learning: cybersecurity",
    title: "Security fundamentals",
    body: "Studying security fundamentals and practising in a Kali Linux lab VM.",
  },
  {
    eyebrow: "Writing",
    title: "Engineering notes",
    body: "Writing engineering notes on this site.",
    link: { href: "/notes", label: "Read the notes →" },
  },
];

export default function NowPage() {
  return (
    <main id="main" className="wrap">
      <BackLink />

      <div className="page-head">
        <h1 className="h1">What I&apos;m working on and learning</h1>
        <p className="lede">
          Updated by hand.{" "}
          <time dateTime={NOW_UPDATED} className="whitespace-nowrap">{`Last updated ${NOW_UPDATED}`}</time>
        </p>
      </div>

      <ul className="items list" style={{ marginBottom: 72 }}>
        {ITEMS.map((item) => (
          <li key={item.eyebrow} className="entry">
            <p className="entry-k mono">{item.eyebrow}</p>
            <div>
              <h2 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", textTransform: "uppercase" }}>
                {item.title}
              </h2>
              <p>{item.body}</p>
              {item.link ? (
                <p>
                  {item.link.external ? (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.link.ariaLabel}
                      className="act"
                    >
                      {item.link.label}
                    </a>
                  ) : (
                    <Link href={item.link.href} className="act">
                      {item.link.label}
                    </Link>
                  )}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
