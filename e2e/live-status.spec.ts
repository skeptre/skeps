import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

import { WORK } from "../src/data/work";
import { parseStatus, timeAgo } from "../src/lib/live-status";

const grid = WORK.find((w) => w.id === "gb-grid");
const STATUS_URL = grid?.live?.statusUrl ?? "";
const DASHBOARD_URL = grid?.live?.dashboardUrl ?? "";

const MIN = 60_000;
const NOW = Date.parse("2026-12-17T12:00:00Z");
const iso = (ms: number) => new Date(ms).toISOString();

/** The parts of the pipeline's status.json that the row reads, shaped like the real file. */
function statusDoc(nowMs: number, over: Record<string, unknown> = {}) {
  return {
    generated_at: iso(nowMs - 5 * MIN),
    last_run: {
      run_id: 42,
      status: "succeeded",
      trigger: "schedule",
      started_at: iso(nowMs - 14 * MIN),
      finished_at: iso(nowMs - 12 * MIN),
      rows_fetched: 13212,
      rows_inserted: 3330,
      rows_quarantined: 0,
    },
    verdict: { state: "ok", heading: "Running normally. The data is up to date.", details: [] },
    ...over,
  };
}

test.describe("live line: reading status.json", () => {
  test("a normal run reads as live, with when and how many rows", () => {
    expect(parseStatus(statusDoc(NOW), NOW)).toEqual({
      state: "ok",
      text: "last run 12 min ago · 3,330 new rows",
    });
  });

  test("one row is singular, and missing counts are left out", () => {
    const one = statusDoc(NOW);
    (one.last_run as Record<string, unknown>).rows_inserted = 1;
    expect(parseStatus(one, NOW)?.text).toBe("last run 12 min ago · 1 new row");

    const none = statusDoc(NOW);
    (none.last_run as Record<string, unknown>).rows_inserted = null;
    expect(parseStatus(none, NOW)?.text).toBe("last run 12 min ago");
  });

  test("a failed run says so, and keeps the page's own state", () => {
    const doc = statusDoc(NOW, {
      verdict: { state: "fail", heading: "The last run failed.", details: [] },
    });
    (doc.last_run as Record<string, unknown>).status = "failed";
    (doc.last_run as Record<string, unknown>).finished_at = iso(NOW - 2 * 60 * MIN);
    expect(parseStatus(doc, NOW)).toEqual({ state: "fail", text: "last run failed 2 h ago" });
  });

  test("an unfinished run is not counted as done", () => {
    const doc = statusDoc(NOW);
    (doc.last_run as Record<string, unknown>).status = "running";
    (doc.last_run as Record<string, unknown>).finished_at = null;
    expect(parseStatus(doc, NOW)?.text).toBe("last run started 14 min ago, not finished");
  });

  test("an old status file is no longer 'ok', whatever it said", () => {
    const doc = statusDoc(NOW, { generated_at: iso(NOW - 3 * 60 * MIN) });
    expect(parseStatus(doc, NOW)?.state).toBe("warn");
  });

  test("anything it does not understand is null, so the row stays 'In progress'", () => {
    const bad: unknown[] = [
      null,
      "status",
      [],
      {},
      statusDoc(NOW, { generated_at: "not a date" }),
      statusDoc(NOW, { verdict: { state: "great" } }),
      statusDoc(NOW, { verdict: null }),
      statusDoc(NOW, { last_run: null }),
      statusDoc(NOW, { last_run: { status: "succeeded", started_at: "x", finished_at: 5 } }),
    ];
    for (const doc of bad) expect(parseStatus(doc, NOW)).toBeNull();
  });

  test("times read the way a person would say them", () => {
    expect(timeAgo(NOW + 5 * MIN, NOW)).toBe("just now");
    expect(timeAgo(NOW - 30_000, NOW)).toBe("just now");
    expect(timeAgo(NOW - 59 * MIN, NOW)).toBe("59 min ago");
    expect(timeAgo(NOW - 60 * MIN, NOW)).toBe("1 h ago");
    expect(timeAgo(NOW - 47 * 60 * MIN, NOW)).toBe("47 h ago");
    expect(timeAgo(NOW - 3 * 24 * 60 * MIN, NOW)).toBe("3 days ago");
  });
});

async function serveStatus(page: Page, body: unknown, status = 200) {
  await page.route(STATUS_URL, (route) =>
    route.fulfill({
      status,
      contentType: "application/json",
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify(body),
    }),
  );
}

/** Load a page and wait until the row has had the status file's answer (or failure). */
async function gotoAndSettle(page: Page, path: string, failed = false) {
  const settled = failed
    ? page.waitForEvent("requestfailed", (r) => r.url() === STATUS_URL)
    : page.waitForResponse(STATUS_URL);
  await page.goto(path);
  await settled;
  await page.waitForTimeout(300); // let the JSON parse and React render
}

const gridRow = (page: Page) =>
  page.locator("li.row").filter({ has: page.getByRole("link", { name: grid?.title ?? "" }) });

test.describe("live line: on the page", () => {
  test("the grid project points at grid.aliskeps.com", () => {
    expect(STATUS_URL).toBe("https://grid.aliskeps.com/status.json");
    expect(DASHBOARD_URL).toBe("https://grid.aliskeps.com/dashboard.html");
  });

  test("/projects shows 'Live' and a dashboard link once the status file loads", async ({ page }) => {
    await serveStatus(page, statusDoc(Date.now()));
    await page.goto("/projects");
    const line = gridRow(page).locator(".row-live");
    await expect(line).toHaveAttribute("data-state", "ok");
    await expect(line).toContainText(/Live · last run \d+ min ago · 3,330 new rows · Dashboard/i);
    await expect(line.getByRole("link", { name: /Dashboard/ })).toHaveAttribute(
      "href",
      DASHBOARD_URL,
    );
  });

  test("the home page row shows it too", async ({ page }) => {
    await serveStatus(page, statusDoc(Date.now()));
    await page.goto("/");
    await expect(gridRow(page).locator(".row-live")).toHaveAttribute("data-state", "ok");
  });

  test("a missing status file leaves 'In progress' and no dashboard link", async ({ page }) => {
    await serveStatus(page, { message: "not found" }, 404);
    await gotoAndSettle(page, "/projects");
    const line = gridRow(page).locator(".row-live");
    await expect(line).toHaveText("In progress");
    await expect(line).toHaveAttribute("data-state", "pending");
    await expect(line.getByRole("link")).toHaveCount(0);
  });

  test("an unreachable host leaves 'In progress'", async ({ page }) => {
    await page.route(STATUS_URL, (route) => route.abort("namenotresolved"));
    await gotoAndSettle(page, "/projects", true);
    await expect(gridRow(page).locator(".row-live")).toHaveText("In progress");
  });

  test("a status file it cannot read leaves 'In progress'", async ({ page }) => {
    await serveStatus(page, { generated_at: "yesterday" });
    await gotoAndSettle(page, "/projects");
    await expect(gridRow(page).locator(".row-live")).toHaveText("In progress");
  });

  test("the live line has no axe violations, on a phone too", async ({ page }) => {
    await serveStatus(page, statusDoc(Date.now()));
    for (const size of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(size);
      await page.goto("/projects");
      await expect(gridRow(page).locator(".row-live")).toHaveAttribute("data-state", "ok");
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
