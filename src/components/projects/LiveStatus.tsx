"use client";

import { useEffect, useState } from "react";

import type { WorkLive } from "@/data/work";
import { parseStatus, type LiveLine } from "@/lib/live-status";

const TIMEOUT_MS = 6000;

/**
 * One line under a project's description. It says "In progress" until the
 * project's public status file loads, then says in words how the project is
 * doing ("Live", "Live, with warnings", "Data problem", "Last run failed"),
 * when it last ran and, when all is well, how many rows it added. A missing,
 * broken or slow file keeps "In progress": the row never claims more than the
 * status file shows. data-checked="true" marks that the answer has arrived.
 */
export default function LiveStatus({ live }: { live: WorkLive }) {
  const [line, setLine] = useState<LiveLine | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let cancelled = false; // set when the row unmounts: then nothing is updated
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

    fetch(live.statusUrl, {
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((doc: unknown) => {
        if (doc !== null && !cancelled) setLine(parseStatus(doc, Date.now()));
      })
      .catch(() => {
        // Offline, blocked, not JSON or not published yet: keep "In progress".
      })
      .finally(() => {
        window.clearTimeout(timer);
        if (!cancelled) setChecked(true);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [live.statusUrl]);

  if (!line) {
    return (
      <span className="row-live" data-state="pending" data-checked={checked}>
        In progress
      </span>
    );
  }

  // When all is well the link opens the dashboard; otherwise the status page, which says what is wrong.
  const link =
    line.state === "ok"
      ? { href: live.dashboardUrl, text: "Dashboard" }
      : { href: live.statusPageUrl, text: "Status" };

  return (
    <span className="row-live" data-state={line.state} data-checked="true">
      <span className="row-live-dot" aria-hidden="true" />
      {line.text} ·{" "}
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.text}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </span>
  );
}
