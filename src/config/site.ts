export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
  mobileHidden?: boolean;
  ariaLabel?: string;
  /** Draw this link in the accent colour so it stands out. */
  highlight?: boolean;
};

const nav: NavLink[] = [
  { label: "GitHub",   href: "https://github.com/skeptre",         external: true, ariaLabel: "Open GitHub profile in a new tab" },
  { label: "Projects", href: "/projects",                                           ariaLabel: "View projects" },
  { label: "About",    href: "/about",                                              ariaLabel: "About Mansoor Ali" },
  { label: "Notes",    href: "/notes",                                               ariaLabel: "Read technical notes" },
  { label: "Now",      href: "/now",                                                ariaLabel: "What I'm working on now" },
  { label: "SkepsLabs", href: "https://skepslabs.com",             external: true, highlight: true, ariaLabel: "Open SkepsLabs, my side-project lab, in a new tab" },
  { label: "LeetCode", href: "https://leetcode.com/u/skeps/",      external: true, mobileHidden: true, ariaLabel: "Open LeetCode profile in a new tab" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/skeps/", external: true, ariaLabel: "Open LinkedIn profile in a new tab" },
  { label: "CV",       href: "/Mansoor_Ali_CV.pdf",                                 ariaLabel: "Open CV (PDF) in a new tab" },
  { label: "Contact",  href: "/contact",                                            ariaLabel: "Go to contact page" },
];

export const SITE = {
  name: "Mansoor Ali",
  handle: "ali",
  role: "Junior Software Engineer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aliskeps.com",
  description:
    "Junior Software Engineer in Manchester building data pipelines in Python, SQL and PostgreSQL, and teaching myself AI and ML. Open to junior data and software roles in the UK.",
  email: "aliskepss@gmail.com",
  github: "https://github.com/skeptre",
  linkedin: "https://www.linkedin.com/in/skeps/",
  leetcode: "https://leetcode.com/u/skeps/",
  // Side-project lab: experiments and niche ideas, published as "Skeps".
  skepslabs: "https://skepslabs.com",
  // Bump this when page content changes (used for sitemap lastmod).
  updated: "2026-12-14",
  nav,
} as const;
