import type { Metadata } from "next";

import SocialLinksNav from "@/components/site/SocialLinksNav";
import BackLink from "@/components/ui/BackLink";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE.name} about software engineering work and technical collaboration.`,
  alternates: { canonical: `${SITE.url}/contact` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact",
  url: `${SITE.url}/contact`,
  mainEntity: {
    "@type": "Person",
    name: SITE.name,
    jobTitle: SITE.role,
    email: SITE.email,
    url: SITE.url,
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main" className="wrap">
        <BackLink />

        <div className="page-head">
          <h1 className="h1">Want to talk engineering?</h1>
          <p className="lede">
            For software engineering opportunities, technical collaboration, or questions about my
            projects, email is the best way to reach me.
          </p>
        </div>

        <div className="items" style={{ borderTopColor: "var(--fg)" }}>
          <div className="item" style={{ paddingBottom: 28 }}>
            <a
              href={`mailto:${SITE.email}`}
              aria-label={`Send email to ${SITE.email}`}
              className="big-mail"
            >
              {SITE.email}
            </a>
            <div className="row-actions">
              <CopyEmailButton email={SITE.email} />
            </div>
          </div>
        </div>
        <SocialLinksNav exclude={["/contact"]} />
        <div style={{ height: 72 }} />
      </main>
    </>
  );
}
