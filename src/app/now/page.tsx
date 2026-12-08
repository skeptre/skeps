import type { Metadata } from "next";
import Link from "next/link";

import BackLink from "@/components/ui/BackLink";
import { SITE } from "@/config/site";
import { NOW_UPDATED } from "@/data/now";
import { RELAY } from "@/data/relay";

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
    title: RELAY.title,
    body: "An open-source webhook relay. It accepts the event once, delivers it reliably, and shows exactly what happened.",
    link: {
      href: RELAY.github,
      label: "View on GitHub →",
      external: true,
      ariaLabel: RELAY.ariaLabel,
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
    title: "Vision transformers and nanoGPT",
    body: "Training small vision transformers and nanoGPT-style language models from scratch, to understand attention, training loops and evaluation. I started with no prior ML background in September 2026.",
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
