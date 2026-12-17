/**
 * Reads the public status file of a project that runs on its own (for now,
 * the GB Grid Data Pipeline) and turns it into one short, true line for its
 * project row. Pure functions only, so every rule can be tested without a
 * browser. The fetch lives in components/projects/LiveStatus.tsx.
 */

export type LiveState = "ok" | "warn" | "fail";

export type LiveLine = {
  state: LiveState;
  /** e.g. "last run 12 min ago · 3,330 new rows" */
  text: string;
};

/** The status page itself warns when it is older than this (same rule as the pipeline's page). */
const STALE_AFTER_MS = 2 * 60 * 60 * 1000;

const STATES: readonly LiveState[] = ["ok", "warn", "fail"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseTime(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
}

/** "just now", "12 min ago", "5 h ago", "3 days ago". A time in the future counts as just now. */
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
 */
export function parseStatus(doc: unknown, nowMs: number): LiveLine | null {
  if (!isRecord(doc)) return null;

  const generatedAt = parseTime(doc.generated_at);
  const run = doc.last_run;
  const verdict = doc.verdict;
  if (generatedAt === null || !isRecord(run) || !isRecord(verdict)) return null;

  const verdictState = verdict.state;
  if (typeof verdictState !== "string" || !STATES.includes(verdictState as LiveState)) return null;
  let state = verdictState as LiveState;

  const runAt = parseTime(run.finished_at) ?? parseTime(run.started_at);
  if (runAt === null) return null;
  const ago = timeAgo(runAt, nowMs);

  let text: string;
  if (run.status === "failed") {
    text = `last run failed ${ago}`;
  } else if (run.status === "running") {
    text = `last run started ${ago}, not finished`;
  } else {
    const rows = run.rows_inserted;
    text =
      typeof rows === "number" && Number.isInteger(rows) && rows >= 0
        ? `last run ${ago} · ${plural(rows, "new row")}`
        : `last run ${ago}`;
  }

  // An old status file means runs have stopped publishing, whatever it said then.
  if (state === "ok" && nowMs - generatedAt > STALE_AFTER_MS) state = "warn";

  return { state, text };
}
