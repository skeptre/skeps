import { test, expect } from "@playwright/test";

const CV_PATH = "/Mansoor_Ali_CV.pdf";

test.describe("CV", () => {
  test("home page CV link opens the PDF in a new tab", async ({ page }) => {
    await page.goto("/");

    const cv = page.getByRole("navigation", { name: "Elsewhere" }).getByRole("link", { name: "CV (PDF)" });
    await expect(cv).toHaveAttribute("href", CV_PATH);
    await expect(cv).toHaveAttribute("target", "_blank");
    await expect(cv).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("the CV file is served as a PDF", async ({ request }) => {
    const response = await request.get(CV_PATH);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    const body = await response.body();
    expect(body.subarray(0, 5).toString()).toBe("%PDF-");
  });
});

test.describe("not found", () => {
  test("an unknown URL shows the 404 page", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);

    await expect(page.getByRole("heading", { level: 1, name: "Page not found." })).toBeVisible();
    await expect(page.getByRole("link", { name: /Back home/ }).first()).toHaveAttribute("href", "/");
  });

  test("the 404 page link takes you home", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");
    await page.getByRole("link", { name: /Back home/ }).click();
    await expect(page).toHaveURL("/");
    await expect(page.getByRole("heading", { level: 1, name: /software engineer/i })).toBeVisible();
  });
});
