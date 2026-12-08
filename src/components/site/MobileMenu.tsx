"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import type { HeaderLink } from "./nav";

/**
 * Phone menu: a 44px button that expands a plain list of links under the
 * header bar. It is hidden from 761px up, where the inline nav shows instead.
 * The menu closes on navigation, on Escape and when a link is chosen.
 */
export default function MobileMenu({ links }: { links: HeaderLink[] }) {
  const pathname = usePathname();
  // Remember which page the menu was opened on: navigating away closes it
  // without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="menu-btn"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 8h18M3 16h18"} />
        </svg>
      </button>
      <nav id="mobile-nav" className="menu-panel" aria-label="Menu" hidden={!open}>
        {links.map((link) =>
          link.newTab ? (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpenOn(null)}
            >
              {link.label}
            </a>
          ) : (
            <Link key={link.href} href={link.href} onClick={() => setOpenOn(null)}>
              {link.label}
            </Link>
          ),
        )}
      </nav>
    </>
  );
}
