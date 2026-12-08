import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

import { NOW_UPDATED } from "../src/data/now";
import { BLOG_POSTS } from "../src/data/posts";
import { PROJECTS } from "../src/data/projects";
import { WORK } from "../src/data/work";

const firstProject = PROJECTS[0];
const firstPost = BLOG_POSTS[0];

const PAGES = [
  "/",
  "/projects",
  `/projects/${firstProject.slug}`,
  "/notes",
  `/notes/${firstPost.slug}`,
  "/contact",
  "/about",
  "/now",
] as const;

test.describe("route smoke", () => {
  for (const path of PAGES) {
    test(`${path} renders main content`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("#main")).toBeVisible();
      await expect(page.getByRole("banner")).toBeVisible();
    });
  }

  test("homepage presents hero, projects, notes and contact paths", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: /software engineer/i }),
    ).toBeVisible();
    await expect(page.getByText(/Open to junior roles anywhere in the UK/)).toBeVisible();

    // The ASCII art is decoration: hidden from assistive tech.
    await expect(page.locator("pre.bh")).toHaveAttribute("aria-hidden", "true");
    await expect(page.locator("pre.bh")).not.toBeEmpty();

    await expect(
      page.getByRole("link", { name: "All projects →" }),
    ).toHaveAttribute("href", "/projects");

    const projects = page.locator("#projects ol > li");
    await expect(projects).toHaveCount(6);
    await expect(
      page.getByRole("link", { name: "Retail & Operations Intelligence Platform" }),
    ).toHaveAttribute("href", "/projects/retail-operations-intelligence-platform");

    await expect(page.getByRole("heading", { level: 2, name: "Notes" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: firstPost.title }),
    ).toHaveAttribute("href", `/notes/${firstPost.slug}`);

    await expect(page.getByRole("link", { name: /aliskepss@gmail\.com/ })).toHaveAttribute(
      "href",
      "mailto:aliskepss@gmail.com",
    );
    await expect(page.getByRole("navigation", { name: "Elsewhere" })).toBeVisible();
  });

  test("phone menu opens, lists the links and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const button = page.getByRole("button", { name: "Open menu" });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("navigation", { name: "Menu" })).toBeHidden();

    await button.click();
    const toggle = page.getByRole("button", { name: "Close menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    const menu = page.getByRole("navigation", { name: "Menu" });
    await expect(menu.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("black hole is static under reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const first = await page.locator("pre.bh").textContent();
    await page.waitForTimeout(500);
    expect(await page.locator("pre.bh").textContent()).toBe(first);
  });

  test("black hole animates by default", async ({ page }) => {
    await page.goto("/");
    const first = await page.locator("pre.bh").textContent();
    await expect.poll(async () => page.locator("pre.bh").textContent()).not.toBe(first);
  });

  for (const path of PAGES) {
    test(`${path} does not overflow a phone viewport`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(path);

      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));

      expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
    });
  }

  test("LinkedIn opens in a clean new tab", async ({ page }) => {
    await page.goto("/");

    const linkedin = page.getByRole("link", { name: /LinkedIn/ });
    await expect(linkedin).toHaveAttribute("href", "https://www.linkedin.com/in/skeps/");
    await expect(linkedin).toHaveAttribute("target", "_blank");
    await expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("home #links anchor navigation", async ({ page }) => {
    await page.goto("/#links");
    const links = page.locator("#links");
    await expect(links).toBeVisible();
    await expect(links.getByRole("navigation", { name: "Elsewhere" })).toBeVisible();
  });

  test("projects index lists every project and filters", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.getByRole("heading", { level: 1, name: "Projects" })).toBeVisible();

    const caseStudy = page.getByRole("link", { name: firstProject.title }).first();
    await expect(caseStudy).toHaveAttribute("href", `/projects/${firstProject.slug}`);

    const rows = page.locator("main ol > li");
    await expect(rows).toHaveCount(WORK.length);

    const lab = page.getByRole("button", { name: /^SkepsLabs/ });
    await lab.click();
    await expect(lab).toHaveAttribute("aria-pressed", "true");
    await expect(rows).toHaveCount(WORK.filter((w) => w.categories.includes("lab")).length);
  });

  test("project page shows facts and previous/next links", async ({ page }) => {
    await page.goto(`/projects/${firstProject.slug}`);
    await expect(page.getByRole("heading", { level: 1, name: firstProject.title })).toBeVisible();
    await expect(page.getByText(firstProject.type)).toBeVisible();
    await expect(page.getByRole("navigation", { name: "More projects" })).toBeVisible();
  });

  test("about page shows its heading", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("now page shows when it was last updated", async ({ page }) => {
    await page.goto("/now");
    await expect(page.getByText(`Last updated ${NOW_UPDATED}`)).toBeVisible();
  });

  test("blog index links to a technical note", async ({ page }) => {
    await page.goto("/notes");
    const note = page.getByRole("link", { name: firstPost.title });
    await expect(note).toHaveAttribute("href", `/notes/${firstPost.slug}`);
  });
});

test.describe("axe accessibility", () => {
  for (const path of PAGES) {
    test(`${path} has no axe violations`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
