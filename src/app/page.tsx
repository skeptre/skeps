import type { Metadata } from "next";
import Link from "next/link";

import { SITE } from "@/config/site";
import BlackHole from "@/components/home/BlackHole";
import ProjectRows from "@/components/projects/ProjectRows";
import { INTERESTS } from "@/data/interests";
import { BLOG_POSTS } from "@/data/posts";
import { WORK } from "@/data/work";

export const metadata: Metadata = {
  description: SITE.description,
  alternates: { canonical: SITE.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  sameAs: [SITE.github, SITE.linkedin, SITE.leetcode],
  knowsAbout: [
    "Software engineering",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Data engineering",
    "Machine learning",
    "Large language model evaluation",
  ],
};

const HOME_IDS = ["retail-ops", "llm-benchmark", "activity-tracker", "bakery-shop", "construction-site"];
const HOME_PROJECTS = HOME_IDS.flatMap((id) => WORK.filter((w) => w.id === id));
const LATEST_NOTES = BLOG_POSTS.slice(0, 2);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main" className="wrap">
        <section className="hero">
          <div className="hero-text">
            <h1 className="h1">Software Engineer</h1>
            <p className="sub">Python · TypeScript · Data · AI</p>
            <p className="lede">
              2026 Software Engineering graduate in Manchester. I build web apps, data
              pipelines and tools for testing language models, mostly in Python, TypeScript and
              PostgreSQL.
              Open to junior roles anywhere in the UK.
            </p>
          </div>
          <BlackHole />
        </section>

        <section id="projects" className="section" aria-labelledby="projects-heading">
          <div className="sec-head">
            <h2 id="projects-heading" className="sec-title">
              Selected projects
            </h2>
            <Link href="/projects">All projects →</Link>
          </div>
          <ProjectRows items={HOME_PROJECTS} />
        </section>

        {LATEST_NOTES.length > 0 ? (
          <section id="notes" className="section split" aria-labelledby="notes-heading">
            <h2 id="notes-heading" className="sec-title">
              Notes
            </h2>
            <div className="items">
              {LATEST_NOTES.map((note) => (
                <div key={note.slug} className="item">
                  <span className="item-t">
                    <Link href={`/notes/${note.slug}`}>{note.title}</Link>
                  </span>
                  <span className="item-d">{note.description}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}
        <section id="interests" className="section split" aria-labelledby="interests-heading">
          <h2 id="interests-heading" className="sec-title">
            Interests
          </h2>
          <ol className="interests">
            {INTERESTS.map((it, i) => (
              <li key={it.title} className="interest">
                <span className="interest-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="interest-t">
                  {it.href ? (
                    <a href={it.href} target="_blank" rel="noopener noreferrer">
                      {it.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    it.title
                  )}
                </span>
                <span className="interest-d">{it.line}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
