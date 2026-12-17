import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

import { WORK } from "../src/data/work";
import { parseStatus, timeAgo } from "../src/lib/live-status";

const grid = WORK.find((w) => w.id === "gb-grid");
const STATUS_URL = grid?.live?.statusUrl ?? "";
const DASHBOARD_URL = grid?.live?.dashboardUrl ?? "";
const STATUS_PAGE_URL = grid?.live?.statusPageUrl ?? "";

const MIN = 60_000;
const NOW = Date.parse("2026-12-17T12:00:00Z");
/** The pipeline writes UTC times as 2026-12-17T11:48:00Z (status.py, _json_value). */
const utc = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");

type Doc = {
  generated_at: unknown;
  last_run: Record<string, unknown> | null;
  verdict: Record<string, unknown> | null;
  [key: string]: unknown;
};

/**
 * The parts of status.json the row reads, with the field names and values the
 * pipeline really writes (gb-grid-pipeline src/gridpipe/status.py, _last_run;
 * a run's status is 'running', 'success' or 'failed').
 */
function statusDoc(nowMs: number): Doc {
  return {
    generated_at: utc(nowMs - 5 * MIN),
    last_run: {
      run_id: 42,
      status: "success",
      trigger: "schedule",
      started_at: utc(nowMs - 14 * MIN),
      finished_at: utc(nowMs - 12 * MIN),
      duration_s: 93.0,
      rows_fetched: 13212,
      rows_inserted: 3330,
      rows_quarantined: 0,
      ci_run_url: "https://github.com/skeptre/gb-grid-pipeline/actions/runs/1",
      problems: [],
    },
    verdict: { state: "ok", heading: "Running normally. The data is up to date.", details: [] },
  };
}

function withRun(doc: Doc, run: Record<string, unknown>): Doc {
  return { ...doc, last_run: { ...doc.last_run, ...run } };
}
function withVerdict(doc: Doc, state: string, heading = ""): Doc {
  return { ...doc, verdict: { state, heading, details: [] } };
}

test.describe("live line: reading status.json", () => {
  test("a good run reads as Live, with when and how many rows", () => {
    expect(parseStatus(statusDoc(NOW), NOW)).toEqual({
      state: "ok",
      label: "Live",
      text: "Live · last run 12 min ago · 3,330 new rows",
    });
  });

  test("one row is singular, and a missing count is left out", () => {
    expect(parseStatus(withRun(statusDoc(NOW), { rows_inserted: 1 }), NOW)?.text).toBe(
      "Live · last run 12 min ago · 1 new row",
    );
    expect(parseStatus(withRun(statusDoc(NOW), { rows_inserted: null }), NOW)?.text).toBe(
      "Live · last run 12 min ago",
    );
  });

  test("a failed run says so in words", () => {
    const doc = withVerdict(
      withRun(statusDoc(NOW), { status: "failed", finished_at: utc(NOW - 2 * 60 * MIN) }),
      "fail",
      "The last run failed.",
    );
    expect(parseStatus(doc, NOW)).toEqual({
      state: "fail",
      label: "Last run failed",
      text: "Last run failed 2 h ago",
    });
  });

  test("a run that has not finished is not counted as done", () => {
    const doc = withVerdict(
      withRun(statusDoc(NOW), { status: "running", finished_at: null }),
      "fail",
      "The last run has not finished.",
    );
    expect(parseStatus(doc, NOW)).toEqual({
      state: "fail",
      label: "Last run not finished",
      text: "Last run not finished · started 14 min ago",
    });
  });

  test("a good run with a failing verdict is a data problem, not Live", () => {
    const doc = withVerdict(statusDoc(NOW), "fail", "Some data has stopped arriving.");
    expect(parseStatus(doc, NOW)).toEqual({
      state: "fail",
      label: "Data problem",
      text: "Data problem · last run 12 min ago",
    });
  });

  test("a warning verdict is Live, with warnings", () => {
    const doc = withVerdict(statusDoc(NOW), "warn", "Running, but some data is late.");
    expect(parseStatus(doc, NOW)).toEqual({
      state: "warn",
      label: "Live, with warnings",
      text: "Live, with warnings · last run 12 min ago",
    });
  });

  test("an old status file is no longer plain Live, whatever it said", () => {
    const doc = { ...statusDoc(NOW), generated_at: utc(NOW - 3 * 60 * MIN) };
    expect(parseStatus(doc, NOW)?.label).toBe("Live, with warnings");
  });

  test("a status file over a day old says Stopped, never Live", () => {
    const doc = { ...statusDoc(NOW), generated_at: utc(NOW - 3 * 24 * 60 * MIN) };
    expect(parseStatus(doc, NOW)).toEqual({
      state: "fail",
      label: "Stopped",
      text: "Stopped · last update 3 days ago",
    });
  });

  test("times in the future mean a wrong clock: the row stays In progress", () => {
    expect(parseStatus({ ...statusDoc(NOW), generated_at: utc(NOW + 30 * MIN) }, NOW)).toBeNull();
    expect(parseStatus(withRun(statusDoc(NOW), { finished_at: utc(NOW + 30 * MIN) }), NOW)).toBeNull();
    // A few seconds ahead is normal clock drift.
    expect(parseStatus({ ...statusDoc(NOW), generated_at: utc(NOW + 30_000) }, NOW)?.label).toBe("Live");
  });

  test("anything it does not understand is null, so the row stays In progress", () => {
    const bad: unknown[] = [
      null,
      "status",
      [],
      {},
      { ...statusDoc(NOW), generated_at: "not a date" },
      { ...statusDoc(NOW), verdict: { state: "great" } },
      { ...statusDoc(NOW), verdict: null },
      { ...statusDoc(NOW), last_run: null },
      withRun(statusDoc(NOW), { status: "succeeded" }),
      withRun(statusDoc(NOW), { status: undefined }),
      withRun(statusDoc(NOW), { started_at: "x", finished_at: 5 }),
    ];
    for (const doc of bad) expect(parseStatus(doc, NOW)).toBeNull();
  });

  test("times read the way a person would say them", () => {
    expect(timeAgo(NOW - 30_000, NOW)).toBe("just now");
    expect(timeAgo(NOW - 59 * MIN, NOW)).toBe("59 min ago");
    expect(timeAgo(NOW - 60 * MIN, NOW)).toBe("1 h ago");
    expect(timeAgo(NOW - 47 * 60 * MIN, NOW)).toBe("47 h ago");
    expect(timeAgo(NOW - 3 * 24 * 60 * MIN, NOW)).toBe("3 days ago");
  });
});

async function serveStatus(
  page: Page,
  body: unknown,
  { status = 200, raw = false }: { status?: number; raw?: boolean } = {},
) {
  await page.route(STATUS_URL, (route) =>
    route.fulfill({
      status,
      contentType: "application/json",
      headers: { "Access-Control-Allow-Origin": "*" },
      body: raw ? String(body) : JSON.stringify(body),
    }),
  );
}

const gridRow = (page: Page) =>
  page.locator("li.row").filter({ has: page.getByRole("link", { name: grid?.title ?? "" }) });
const gridLine = (page: Page) => gridRow(page).locator(".row-live");

/** The row has had its answer (or given up): only then does "In progress" prove anything. */
async function expectStillInProgress(page: Page) {
  const line = gridLine(page);
  await expect(line).toHaveAttribute("data-checked", "true");
  await expect(line).toHaveAttribute("data-state", "pending");
  await expect(line).toHaveText("In progress");
  await expect(line.getByRole("link")).toHaveCount(0);
}

test.describe("live line: on the page", () => {
  test("the grid project points at grid.aliskeps.com", () => {
    expect(STATUS_URL).toBe("https://grid.aliskeps.com/status.json");
    expect(DASHBOARD_URL).toBe("https://grid.aliskeps.com/dashboard.html");
    expect(STATUS_PAGE_URL).toBe("https://grid.aliskeps.com/");
  });

  test("/projects shows Live and a working dashboard link once the file loads", async ({ page }) => {
    await serveStatus(page, statusDoc(Date.now()));
    await page.context().route(DASHBOARD_URL, (route) =>
      route.fulfill({ status: 200, contentType: "text/html", body: "<title>Dashboard</title>" }),
    );
    await page.goto("/projects");
    const line = gridLine(page);
    await expect(line).toHaveAttribute("data-state", "ok");
    await expect(line).toHaveText(/^Live · last run \d+ min ago · 3,330 new rows · Dashboard/);

    // The link sits above the row's stretched title link, so a click opens the dashboard.
    const opened = page.waitForEvent("popup");
    await line.getByRole("link", { name: /Dashboard/ }).click();
    const popup = await opened;
    await popup.waitForURL(DASHBOARD_URL);
  });

  test("the home page row shows it too", async ({ page }) => {
    await serveStatus(page, statusDoc(Date.now()));
    await page.goto("/");
    await expect(gridLine(page)).toHaveAttribute("data-state", "ok");
  });

  test("a failed run never shows the word Live, and links the status page", async ({ page }) => {
    await serveStatus(page, withVerdict(withRun(statusDoc(Date.now()), { status: "failed" }), "fail"));
    await page.goto("/projects");
    const line = gridLine(page);
    await expect(line).toHaveAttribute("data-state", "fail");
    await expect(line).toHaveText(/^Last run failed \d+ min ago · Status/);
    await expect(line).not.toContainText("Live");
    await expect(line.getByRole("link", { name: /Status/ })).toHaveAttribute("href", STATUS_PAGE_URL);
  });

  test("a data problem never shows the word Live", async ({ page }) => {
    await serveStatus(page, withVerdict(statusDoc(Date.now()), "fail"));
    await page.goto("/projects");
    await expect(gridLine(page)).toHaveText(/^Data problem · last run \d+ min ago · Status/);
  });

  test("a warning says so", async ({ page }) => {
    await serveStatus(page, withVerdict(statusDoc(Date.now()), "warn"));
    await page.goto("/projects");
    await expect(gridLine(page)).toHaveText(/^Live, with warnings · last run \d+ min ago · Status/);
  });

  test("a missing file leaves In progress", async ({ page }) => {
    await serveStatus(page, { message: "not found" }, { status: 404 });
    await page.goto("/projects");
    await expectStillInProgress(page);
  });

  test("an unreachable host leaves In progress", async ({ page }) => {
    await page.route(STATUS_URL, (route) => route.abort("namenotresolved"));
    await page.goto("/projects");
    await expectStillInProgress(page);
  });

  test("a body that is not JSON leaves In progress", async ({ page }) => {
    await serveStatus(page, "<html>not json</html>", { raw: true });
    await page.goto("/projects");
    await expectStillInProgress(page);
  });

  test("a file it cannot read leaves In progress", async ({ page }) => {
    await serveStatus(page, { generated_at: "yesterday" });
    await page.goto("/projects");
    await expectStillInProgress(page);
  });

  test("a host that never answers is given up on after 6 seconds", async ({ page }) => {
    await page.clock.install();
    await page.route(STATUS_URL, () => {
      /* never answer */
    });
    await page.goto("/projects");
    await expect(gridLine(page)).toHaveAttribute("data-checked", "false");
    await page.clock.fastForward(6500);
    await expectStillInProgress(page);
  });

  test("the live line has no axe violations, on a phone too", async ({ page }) => {
    await serveStatus(page, statusDoc(Date.now()));
    for (const size of [
      { width: 1280, height: 900 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(size);
      await page.goto("/projects");
      await expect(gridLine(page)).toHaveAttribute("data-state", "ok");
      const results = await new AxeBuilder({ page }).include("li.row").analyze();
      expect(results.violations).toEqual([]);
    }
  });

  test("only the grid project has a live line", async ({ page }) => {
    await serveStatus(page, statusDoc(Date.now()));
    await page.goto("/projects");
    await expect(page.locator(".row-live")).toHaveCount(1);
  });
});

test.describe("live line: without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the row says In progress and makes no claim", async ({ page }) => {
    await page.goto("/projects");
    const line = gridLine(page);
    await expect(line).toHaveText("In progress");
    await expect(line).toHaveAttribute("data-state", "pending");
  });
});
