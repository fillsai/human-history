import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { maxYear, minYear, xToYear } from "../lib/time-scale";

const WIDTH = 1440;

test("overview click sets year and URL; reload restores", async ({ page }) => {
  await page.setViewportSize({ width: WIDTH, height: 900 });
  await page.goto("/");
  const slider = page.getByRole("slider", { name: /human history timeline overview/i });
  await slider.waitFor();
  const box = await slider.boundingBox();
  expect(box).toBeTruthy();
  const clickX = Math.round(box!.width * 0.82);
  await slider.click({ position: { x: clickX, y: 80 } });
  const expectedYear = Math.round(xToYear(clickX, Math.round(box!.width)));
  await expect.poll(async () => {
    const url = new URL(page.url());
    return url.searchParams.get("y");
  }).not.toBeNull();
  const y = Number(new URL(page.url()).searchParams.get("y"));
  expect(Math.abs(y - expectedYear)).toBeLessThan(5000);
  await page.reload();
  expect(new URL(page.url()).searchParams.get("y")).toBe(String(y));
});

test("keyboard navigation on overview", async ({ page }) => {
  await page.setViewportSize({ width: WIDTH, height: 900 });
  await page.goto("/?y=1500");
  const slider = page.getByRole("slider", { name: /human history timeline overview/i });
  await slider.focus();
  await slider.press("Home");
  await expect.poll(() => new URL(page.url()).searchParams.get("y")).toBe(
    String(minYear()),
  );
  await slider.press("End");
  await expect.poll(() => new URL(page.url()).searchParams.get("y")).toBe(
    String(maxYear()),
  );
  await slider.press("ArrowLeft");
  await expect.poll(() => Number(new URL(page.url()).searchParams.get("y"))).toBe(
    maxYear() - 1,
  );
});

test("category filter via command palette", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/?y=1969");
  await page.getByRole("button", { name: /search/i }).click();
  await page.getByText("Filter: Evolution").click();
  await expect(page).toHaveURL(/cat=evolution/);
});

test("axe has no serious violations on timeline", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .disableRules(["color-contrast"])
    .analyze();
  const serious = results.violations.filter((v) =>
    ["serious", "critical"].includes(v.impact ?? ""),
  );
  expect(serious).toEqual([]);
});

test("responsive screenshots", async ({ page }) => {
  for (const width of [1440, 1024, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/?y=1500");
    await page.screenshot({ path: `test-results/shot-${width}.png`, fullPage: true });
  }
});