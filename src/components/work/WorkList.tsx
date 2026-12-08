"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

import ProjectRows from "@/components/projects/ProjectRows";
import { WORK, WORK_FILTERS, type WorkCategory } from "@/data/work";

type FilterId = "all" | WorkCategory;

const isFilter = (v: string | null): v is FilterId => !!v && WORK_FILTERS.some((f) => f.id === v);

/**
 * Filterable list of every project. The active filter lives in ?filter= so a
 * recruiter can be sent straight to, say, /projects?filter=ai-data.
 */
export function WorkListWithParams() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const q = params.get("filter");
  const filter: FilterId = isFilter(q) ? q : "all";

  const choose = useCallback(
    (id: FilterId) => {
      router.replace(id === "all" ? pathname : `${pathname}?filter=${id}`, { scroll: false });
    },
    [router, pathname],
  );

  return <WorkList filter={filter} onChoose={choose} />;
}

/** Server-render fallback before search params are known: everything. */
export function WorkListStatic() {
  return <WorkList filter="all" onChoose={() => {}} />;
}

function WorkList({ filter, onChoose }: { filter: FilterId; onChoose: (id: FilterId) => void }) {
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: WORK.length };
    for (const item of WORK) for (const cat of item.categories) c[cat] = (c[cat] ?? 0) + 1;
    return c;
  }, []);

  const items = useMemo(
    () => (filter === "all" ? WORK : WORK.filter((w) => w.categories.includes(filter))),
    [filter],
  );

  return (
    <section aria-labelledby="work-heading">
      <h2 id="work-heading" className="sr-only">
        All projects
      </h2>
      <div className="sec-head">
        <div role="toolbar" aria-label="Filter projects" className="filters">
          {WORK_FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={f.id === filter} onClick={() => onChoose(f.id)}>
              {f.label}
              <span className="mono">{counts[f.id] ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {items.length} {items.length === 1 ? "project" : "projects"}
      </p>

      <ProjectRows items={items} tagCount={3} allLinks />
    </section>
  );
}
