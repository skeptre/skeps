import type { Metadata } from "next";
import { Suspense } from "react";

import { SITE } from "@/config/site";
import { WORK } from "@/data/work";
import { WorkListStatic, WorkListWithParams } from "@/components/work/WorkList";

const DESCRIPTION = `Data pipelines, AI evaluation, web and mobile apps, live client sites and experiments by ${SITE.name}.`;

export const metadata: Metadata = {
  title: "Projects",
  description: DESCRIPTION,
  alternates: { canonical: `${SITE.url}/projects` },
};

const absolute = (href: string) => (href.startsWith("http") ? href : `${SITE.url}${href}`);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Projects",
  description: DESCRIPTION,
  url: `${SITE.url}/projects`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: WORK.map((w, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: w.title,
        description: w.blurb,
        ...(w.links[0] ? { url: absolute(w.links[0].href) } : {}),
      },
    })),
  },
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main" className="wrap">
        <div className="page-head">
          <h1 className="h1">Projects</h1>
          <p className="lede">
            Data pipelines, AI evaluation, web and mobile apps, live client sites and the experiments
            I build for fun. Filter by what you care about, or scroll through all of it.
          </p>
        </div>

        <Suspense fallback={<WorkListStatic />}>
          <WorkListWithParams />
        </Suspense>
      </main>
    </>
  );
}
