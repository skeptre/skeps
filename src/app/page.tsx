import type { Metadata } from "next";
import Link from "next/link";

import { SITE } from "@/config/site";
import BlackHole from "@/components/home/BlackHole";
import ProjectRows from "@/components/projects/ProjectRows";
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
    "Backend engineering",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Data engineering",
    "Machine learning",
    "Large language model evaluation",
  ],
};

const HOME_IDS = ["retail-ops", "relay", "llm-benchmark", "activity-tracker", "bakery-shop", "construction-site"];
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
            <p className="sub">Backend · Data · Language models</p>
            <p className="lede">
              Mansoor Ali (noun): a 2026 Software Engineering graduate in Manchester who builds
              backend systems, data pipelines and tools for testing language models, mostly in
              Python and PostgreSQL. Open to junior roles anywhere in the UK.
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
      </main>
    </>
  );
}
