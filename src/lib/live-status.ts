/**
 * Reads the public status file of a project that runs on its own (for now,
 * the GB Grid Data Pipeline) and turns it into one short, true line for its
 * project row. Pure functions only, so every rule can be tested without a
 * browser. The fetch lives in components/projects/LiveStatus.tsx.
 *
 * The file is written by the pipeline (gb-grid-pipeline, src/gridpipe/status.py):
 * generated_at, last_run.{status, started_at, finished_at, rows_inserted} and
 * verdict.state. A run's status is 'running', 'success' or 'failed'.
 */

export type LiveState = "ok" | "warn" | "fail";

export type LiveLine = {
  state: LiveState;
  /** The state in words: "Live", "Live, with warnings", "Data problem", "Last run failed"... */
  label: string;
  /** The whole line, starting with the label, e.g. "Live · last run 12 min ago · 3,330 new rows". */
  text: string;
};

/** The status page itself warns when it is older than this (same rule as the pipeline's page). */
const STALE_AFTER_MS = 2 * 60 * 60 * 1000;
/** A status file older than this means the pipeline has stopped publishing. */
const STOPPED_AFTER_MS = 24 * 60 * 60 * 1000;
/** A time further ahead than this means a wrong clock somewhere: trust nothing. */
const CLOCK_SKEW_MS = 5 * 60 * 1000;

const STATES: readonly LiveState[] = ["ok", "warn", "fail"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseTime(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
}

/** "just now", "12 min ago", "5 h ago", "3 days ago". */
export function timeAgo(thenMs: number, nowMs: number): string {
  const minutes = Math.floor(Math.max(0, nowMs - thenMs) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 48) return `${hours} h ago`;
  return `${Math.floor(hours / 24)} days ago`;
}

function plural(count: number, noun: string): string {
  return `${count.toLocaleString("en-GB")} ${noun}${count === 1 ? "" : "s"}`;
}

/**
 * The line for a status.json document, or null when the document is not one
 * this site understands. Null means the row keeps saying "In progress".
 * "Live" on its own only ever means: the last run succeeded and the pipeline's
 * own verdict is ok, from a file under two hours old. A file over a day old
 * says "Stopped", whatever it says inside.
 */
export function parseStatus(doc: unknown, nowMs: number): LiveLine | null {
  if (!isRecord(doc)) return null;

  const generatedAt = parseTime(doc.generated_at);
  const run = doc.last_run;
  const verdict = doc.verdict;
  if (generatedAt === null || !isRecord(run) || !isRecord(verdict)) return null;
  if (generatedAt > nowMs + CLOCK_SKEW_MS) return null;

  const verdictState = verdict.state;
  if (typeof verdictState !== "string" || !STATES.includes(verdictState as LiveState)) return null;
  let state = verdictState as LiveState;
  if (nowMs - generatedAt > STOPPED_AFTER_MS) {
    return { state: "fail", label: "Stopped", text: `Stopped · last update ${timeAgo(generatedAt, nowMs)}` };
  }
  // An old status file means runs have stopped publishing, whatever it said then.
  if (state === "ok" && nowMs - generatedAt > STALE_AFTER_MS) state = "warn";

  const startedAt = parseTime(run.started_at);
  const finishedAt = parseTime(run.finished_at);

  if (run.status === "running") {
    if (startedAt === null || startedAt > nowMs + CLOCK_SKEW_MS) return null;
    const label = "Last run not finished";
    return { state: "fail", label, text: `${label} · started ${timeAgo(startedAt, nowMs)}` };
  }

  const runAt = finishedAt ?? startedAt;
  if (runAt === null || runAt > nowMs + CLOCK_SKEW_MS) return null;
  const ago = timeAgo(runAt, nowMs);

  if (run.status === "failed") {
    return { state: "fail", label: "Last run failed", text: `Last run failed ${ago}` };
  }
  if (run.status !== "success") return null;

  if (state === "fail") {
    return { state, label: "Data problem", text: `Data problem · last run ${ago}` };
  }
  if (state === "warn") {
    return { state, label: "Live, with warnings", text: `Live, with warnings · last run ${ago}` };
  }
  const rows = run.rows_inserted;
  const text =
    typeof rows === "number" && Number.isInteger(rows) && rows >= 0
      ? `Live · last run ${ago} · ${plural(rows, "new row")}`
      : `Live · last run ${ago}`;
  return { state, label: "Live", text };
}
