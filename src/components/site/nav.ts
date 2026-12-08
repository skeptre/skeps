import { SITE } from "@/config/site";

export type HeaderLink = { label: string; href: string; newTab?: boolean };

/** Header and phone menu: the same four links everywhere. */
export const HEADER_LINKS: HeaderLink[] = [
  { label: "Projects", href: "/projects" },
  { label: "Notes", href: "/notes" },
  { label: "CV", href: "/Mansoor_Ali_CV.pdf", newTab: true },
  { label: "Contact", href: "/contact" },
];

/** Footer: pages that are not in the header, then the places elsewhere. */
export const FOOTER_LINKS: HeaderLink[] = [
  { label: "About", href: "/about" },
  { label: "Now", href: "/now" },
  { label: "CV (PDF)", href: "/Mansoor_Ali_CV.pdf", newTab: true },
  { label: "GitHub", href: SITE.github, newTab: true },
  { label: "LinkedIn", href: SITE.linkedin, newTab: true },
  { label: "LeetCode", href: SITE.leetcode, newTab: true },
  { label: "SkepsLabs", href: SITE.skepslabs, newTab: true },
];
