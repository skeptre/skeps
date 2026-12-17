"use client";

import { useEffect, useState } from "react";

import type { WorkLive } from "@/data/work";
import { parseStatus, type LiveLine } from "@/lib/live-status";

const TIMEOUT_MS = 6000;

/**
 * One line under a project's description. It says "In progress" until the
 * project's public status file loads, then "Live", when the last run was and
 * how many rows it added, with a link to the dashboard. If the file is
 * missing, broken or slow, the line stays "In progress": the row never claims
 * more than the status file shows.
 */
export default function LiveStatus({ live }: { live: WorkLive }) {
  const [line, setLine] = useState<LiveLine | null>(null);

  useEffect(() => {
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
        if (doc !== null) setLine(parseStatus(doc, Date.now()));
      })
      .catch(() => {
        // Offline, blocked or not published yet: keep "In progress".
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [live.statusUrl]);

  if (!line) {
    return (
      <span className="row-live" data-state="pending">
        In progress
      </span>
    );
  }

  return (
    <span className="row-live" data-state={line.state}>
      <span className="row-live-dot" aria-hidden="true" />
      Live · {line.text} ·{" "}
      <a href={live.dashboardUrl} target="_blank" rel="noopener noreferrer">
        Dashboard
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </span>
  );
}
