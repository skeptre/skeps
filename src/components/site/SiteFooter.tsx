import { SITE } from "@/config/site";

import { FOOTER_LINKS } from "./nav";

export default function SiteFooter() {
  return (
    <footer className="wrap" id="links">
      <div className="ftr">
        <a href={`mailto:${SITE.email}`} className="ftr-mail">
          {SITE.email}
        </a>
        <nav aria-label="Elsewhere">
          {FOOTER_LINKS.map((link) =>
            link.newTab ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
