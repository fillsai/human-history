import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function open(page: Page, url = "/") {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => window.localStorage.clear());
  await page.reload({ waitUntil: "networkidle" });
}

test("home renders the map with every topic, the number line and a legend", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("in the order");
  await expect(page.getByTestId("map-svg")).toBeVisible();
  const nodes = page.locator("[data-node]");
  expect(await nodes.count()).toBeGreaterThanOrEqual(150);
  expect(await page.locator('[data-node][data-state="ready"], [data-node][data-state="locked"]').count()).toBe(12);
  await expect(page.getByRole("navigation", { name: /number line of time/i })).toBeVisible();
  await expect(page.getByRole("list", { name: "Legend" })).toBeVisible();
});

test("number line jumps to an era and scrolls the map", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page);
  const scroller = page.getByTestId("map-scroll");
  const before = await scroller.evaluate((el) => el.scrollLeft);
  await page.getByRole("button", { name: /Jump to Renaissance/ }).click();
  await expect.poll(() => scroller.evaluate((el) => el.scrollLeft), { timeout: 5000 }).toBeGreaterThan(before + 500);
  await expect(page.getByRole("status").first()).toContainText(/Viewing/);
});

test("keyboard moves between nodes and Enter opens a lesson", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page);
  const first = page.locator('[data-node="tally-counting"]');
  await first.focus();
  await expect(page.getByTestId("preview")).toContainText("Tally Marks");
  await page.keyboard.press("ArrowRight");
  const focused = await page.evaluate(() => document.activeElement?.getAttribute("data-node"));
  expect(focused).not.toBe("tally-counting");
  await page.keyboard.press("Home");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/topic\/body-counting-number-words|\/topic\/tally-counting/);
});

test("lesson page renders KaTeX, practice and cheat sheet; completing fills the map", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, "/topic/pythagorean-theorem");
  await expect(page.getByTestId("topic-title")).toHaveText("The Pythagorean Theorem");
  expect(await page.locator(".katex").count()).toBeGreaterThan(20);
  await expect(page.locator("svg.fig")).toBeVisible();
  await expect(page.getByTestId("problems").locator("li[data-problem]")).toHaveCount(6);
  await expect(page.getByTestId("sheet")).toBeVisible();
  const btn = page.getByTestId("complete-btn");
  await btn.click();
  await expect(btn).toContainText("Completed");
  await expect(page.getByTestId("progress-count")).toContainText("1 / 12");
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator('[data-node="pythagorean-theorem"]')).toHaveAttribute("data-state", "done");
  // persistence across reload
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator('[data-node="pythagorean-theorem"]')).toHaveAttribute("data-state", "done");
});

test("a planned topic has an honest placeholder page with its place in the graph", async ({ page }) => {
  await open(page, "/topic/cubic-equation-solution");
  await expect(page.getByTestId("planned")).toContainText("not written yet");
  await expect(page.getByRole("link", { name: /Omar Khayyam/ }).first()).toBeVisible();
});

test("list view works on a small screen and the Library slot exists", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await open(page);
  await expect(page.getByTestId("topic-list")).toBeVisible();
  await page.getByRole("link", { name: "Library" }).click();
  await expect(page.getByTestId("library-placeholder")).toBeVisible();
});

test("no serious accessibility violations on map, list and lesson", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const url of ["/", "/topic/euclid-elements", "/library"]) {
    await open(page, url);
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(r.violations.filter((v) => v.impact === "serious" || v.impact === "critical"), url).toEqual([]);
  }
  await page.setViewportSize({ width: 390, height: 800 });
  await open(page, "/");
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(r.violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual([]);
});
