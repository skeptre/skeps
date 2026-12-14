import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import BackLink from "@/components/ui/BackLink";
import { SITE } from "@/config/site";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.name} is a junior software engineer in Manchester who builds data pipelines in Python and SQL and is teaching himself AI and machine learning.`,
  alternates: { canonical: `${SITE.url}/about` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  url: `${SITE.url}/about`,
  sameAs: [SITE.github, SITE.linkedin, SITE.leetcode],
  alumniOf: "Manchester Metropolitan University",
  knowsLanguage: ["English", "Italian", "Urdu", "Punjabi"],
  knowsAbout: [
    "Software engineering",
    "Python",
    "PostgreSQL",
    "Data engineering",
    "Machine learning",
    "Large language model evaluation",
  ],
};

const BENCHMARK_SLUG = "llm-benchmarking-framework-for-financial-sentiment-analysis";
const BENCHMARK = PROJECTS.find((project) => project.slug === BENCHMARK_SLUG);
const RETAIL_OPS = PROJECTS.find((project) => project.slug === "retail-operations-intelligence-platform");

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="entry">
      <h2 className="entry-k">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main" className="wrap">
        <BackLink />

        <div className="page-head">
          <h1 className="h1">Engineer, building toward ML systems.</h1>
          <p className="lede">
            I&apos;m Mansoor Ali, a software engineer. I recently graduated in Software Engineering
            from Manchester Metropolitan University.
          </p>
        </div>

        <div className="items" style={{ borderTopColor: "var(--fg)" }}>
          <Block label="What I build">
            <p>
              Web apps, data pipelines and LLM evaluation tools, mostly in Python, TypeScript and
              React, with SQL and PostgreSQL underneath.
            </p>
            <p>
              My final-year project was a benchmarking framework that compares GPT-4o and Gemini
              2.5 Flash on financial sentiment analysis.
              {BENCHMARK ? (
                <>
                  {" "}
                  <Link href={`/projects/${BENCHMARK.slug}`} className="inline">
                    Read the case study
                  </Link>
                  .
                </>
              ) : null}
            </p>
          </Block>

          <Block label="Currently building">
            <p>
              The GB Grid Data Pipeline: Great Britain electricity data from the Elexon and NESO
              APIs, loaded into PostgreSQL on Azure with dbt tests and set up to run hourly in
              GitHub Actions.
            </p>
          </Block>

          <Block label="Learning">
            <p>
              Instead of a master&apos;s, I&apos;m teaching myself AI and machine learning. I&apos;m
              working by hand through a character-level GPT and a vision transformer in PyTorch,
              and explainable AI with SHAP.
            </p>
            <p>
              <Link href="/now" className="act">
                What I&apos;m working on now →
              </Link>
            </p>
          </Block>

          <Block label="Work and languages">
            <p>I am open to roles anywhere in the UK.</p>
            <p>I speak English, Italian, Urdu and Punjabi, and basic French.</p>
          </Block>
        </div>

        <section className="section" style={{ paddingTop: 56 }} aria-labelledby="about-projects">
          <div className="sec-head">
            <h2 id="about-projects" className="sec-title">
              Selected projects
            </h2>
          </div>
          <div className="items" style={{ borderTop: 0 }}>
            {RETAIL_OPS ? (
              <div className="item">
                <span className="item-t">
                  <Link href={`/projects/${RETAIL_OPS.slug}`}>{RETAIL_OPS.title}</Link>
                </span>
                <span className="item-d">
                  Batch ELT pipeline in Python, Prefect and PostgreSQL, with data-quality checks and a
                  FastAPI layer.
                </span>
                <span className="item-m">Data engineering · Case study →</span>
              </div>
            ) : null}
            {BENCHMARK ? (
              <div className="item">
                <span className="item-t">
                  <Link href={`/projects/${BENCHMARK.slug}`}>{BENCHMARK.title}</Link>
                </span>
                <span className="item-d">
                  Evaluation harness comparing GPT-4o and Gemini 2.5 Flash on financial sentiment,
                  with McNemar significance testing.
                </span>
                <span className="item-m">ML evaluation · Case study →</span>
              </div>
            ) : null}
          </div>
        </section>

        <section className="section" style={{ paddingBottom: 72 }}>
          <div className="sec-head">
            <h2 className="sec-title">Want to talk engineering?</h2>
            <span />
          </div>
          <div className="row-actions">
            <Link href="/contact" className="label">
              Get in touch →
            </Link>
            <Link href="/now" className="label">
              See what I&apos;m working on →
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
