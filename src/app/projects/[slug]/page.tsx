import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SITE } from "@/config/site";
import { PROJECTS } from "@/data/projects";
import Link from "next/link";

import ProjectEvidenceSection from "@/components/projects/ProjectEvidenceSection";
import BackLink from "@/components/ui/BackLink";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  const url = `${SITE.url}/projects/${slug}`;
  const featuredImage = project.media?.find((m) => m.featured)?.image;
  const ogImages = featuredImage
    ? [{ url: featuredImage, alt: project.title }]
    : undefined;

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.description,
      ...(ogImages && { images: ogImages }),
    },
    twitter: {
      card: featuredImage ? "summary_large_image" : "summary",
      title: project.title,
      description: project.description,
      ...(ogImages && { images: ogImages }),
    },
    ...(project.github
      ? { other: { "project:repository": project.github } }
      : {}),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const url = `${SITE.url}/projects/${slug}`;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? PROJECTS[index - 1] : undefined;
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : undefined;
  // Live site or demo first (it is what a visitor wants to see), then the code.
  const links = [
    project.demo ? { href: project.demo, label: (project.demoLabel ?? "Live site →").replace(/ →$/, "") } : null,
    project.github ? { href: project.github, label: "GitHub" } : null,
  ].filter((l): l is { href: string; label: string } => l !== null);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    url,
    ...(project.github ? { codeRepository: project.github } : {}),
    programmingLanguage: project.stack.map((name) => ({
      "@type": "ComputerLanguage",
      name,
    })),
    author: {
      "@type": "Person",
      name: SITE.name,
      url: SITE.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main" className="wrap">
        <BackLink href="/projects" label="Projects" />

        <header className="page-head">
          <h1 className="h1">{project.title}</h1>
          <p className="lede">{project.description}</p>
        </header>

        <article className="proj">
          <div className="proj-body">
            {project.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {project.bullets ? (
              <ul>
                {project.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            ) : null}
            {project.media && project.media.length > 0 ? (
              <ProjectEvidenceSection
                media={project.media}
                headingId={`project-evidence-${project.slug}`}
                title={project.evidenceTitle}
                subtitle={project.evidenceSubtitle}
              />
            ) : null}
          </div>

          <dl className="facts">
            <dt>Type</dt>
            <dd>{project.type}</dd>
            <dt>Stack</dt>
            <dd>
              <ul>
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </dd>
            {links.length > 0 ? (
              <>
                <dt>Links</dt>
                {links.map((link) => (
                  <dd key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label} →<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                ))}
              </>
            ) : null}
          </dl>
        </article>

        <nav className="pager" aria-label="More projects">
          {prev ? (
            <Link href={`/projects/${prev.slug}`} rel="prev">
              <small>← Previous</small>
              <span>{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/projects/${next.slug}`} rel="next">
              <small>Next →</small>
              <span>{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
        <p className="pager-back">
          <Link href="/projects" className="label">
            ← All projects
          </Link>
        </p>
      </main>
    </>
  );
}
