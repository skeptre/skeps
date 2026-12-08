import Link from "next/link";

import { SITE } from "@/config/site";

import MobileMenu from "./MobileMenu";
import { HEADER_LINKS } from "./nav";

export default function SiteHeader() {
  return (
    <header className="wrap">
      <div className="hdr">
        <Link href="/" className="brand">
          {SITE.name}
        </Link>
        <nav className="nav" aria-label="Main">
          {HEADER_LINKS.map((link) =>
            link.newTab ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ),
          )}
        </nav>
        <MobileMenu links={HEADER_LINKS} />
      </div>
    </header>
  );
}
