import Link from "next/link";

import LiveStatus from "@/components/projects/LiveStatus";

import type { WorkItem, WorkLink } from "@/data/work";

/** The link a project row opens: its case study if it has one, else its first link. */
export function primaryLink(item: WorkItem): WorkLink | undefined {
  return item.links.find((l) => l.label === "Case study") ?? item.links[0];
}

const isExternal = (href: string) => /^https?:\/\//.test(href);

function RowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return isExternal(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href}>{children}</Link>
  );
}

/**
 * Numbered project rows: number | title | one line | tags. The title is the
 * link; a stretched ::after makes the whole row clickable. With `allLinks`
 * the other links (live site, code...) are listed under the line as well.
 */
export default function ProjectRows({
  items,
  tagCount = 2,
  allLinks = false,
}: {
  items: WorkItem[];
  tagCount?: number;
  allLinks?: boolean;
}) {
  return (
    <ol className="list">
      {items.map((item, i) => {
        const main = primaryLink(item);
        const others = allLinks ? item.links.filter((l) => l !== main) : [];
        return (
          <li key={item.id} className="row">
            <span className="row-n" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="row-t">
              {main ? <RowLink href={main.href}>{item.title}</RowLink> : item.title}
            </span>
            <span className="row-d">
              {item.blurb}
              {!main && item.note ? <small>{item.note}</small> : null}
              {item.live ? <LiveStatus live={item.live} /> : null}
            </span>
            <span className="row-tags">{item.stack.slice(0, tagCount).join(" · ")}</span>
            {others.length > 0 ? (
              <span className="row-links">
                {others.map((l) => (
                  <RowLink key={l.href} href={l.href}>
                    {l.label}
                  </RowLink>
                ))}
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
