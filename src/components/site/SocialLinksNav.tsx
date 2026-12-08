import Link from "next/link";

import { SITE } from "@/config/site";

function isFileHref(href: string) {
  return href.endsWith(".pdf");
}

/**
 * Plain text links to GitHub, LinkedIn, LeetCode, the CV and the pages of the
 * site. The aria-label "Social and contact links" is relied on by the e2e tests.
 */
export default function SocialLinksNav({
  exclude = [],
}: {
  /** Hrefs to leave out (e.g. "/contact" when already on the contact page). */
  exclude?: string[];
}) {
  const links = SITE.nav.filter((link) => !exclude.includes(link.href));

  return (
    <nav className="social" aria-label="Social and contact links">
      {links.map((link) =>
        link.external || isFileHref(link.href) ? (
          <a key={link.href} href={link.href} aria-label={link.ariaLabel} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        ) : (
          <Link key={link.href} href={link.href} aria-label={link.ariaLabel}>
            {link.label}
          </Link>
        ),
      )}
    </nav>
  );
}
