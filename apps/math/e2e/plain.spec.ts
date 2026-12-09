import { TOPICS } from "../content";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PLANNED = [...TOPICS].reverse().find((t) => t.status === "planned");

const serious = (r: { violations: { impact?: string | null }[] }) => r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");

async function fresh(page: Page, url: string) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => window.localStorage.clear());
  await page.reload({ waitUntil: "networkidle" });
}

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("a full lesson shows the explainer, the summary box and a quick check with revealable answers", async ({ page }) => {
  await fresh(page, "/topic/place-value");
  await expect(page.getByTestId("explainer")).toBeVisible();
  await expect(page.getByTestId("explainer-simple")).not.toBeEmpty();
  // explainer sits above the lesson
  const [ey, ly] = await Promise.all([page.getByTestId("explainer").boundingBox(), page.getByTestId("lesson").boundingBox()]);
  expect(ey!.y).toBeLessThan(ly!.y);
  await expect(page.locator('[data-simple-box="true"]')).toBeVisible();
  const first = page.locator("details.check-answer").first();
  await expect(first).toBeVisible();
  await first.locator("summary").click();
  await expect(first.locator("p")).toBeVisible();
});

test("Simple / Detailed toggle hides and shows closer-look blocks, and remembers the choice", async ({ page }) => {
  await fresh(page, "/topic/prime-numbers");
  await expect(page.getByTestId("lesson-view")).toHaveAttribute("data-mode", "simple");
  await expect(page.locator(".detailed-only").first()).toBeHidden();
  await page.getByTestId("mode-detailed").click();
  await expect(page.getByTestId("lesson-view")).toHaveAttribute("data-mode", "detailed");
  await expect(page.locator(".detailed-only").first()).toBeVisible();
  await page.goto("/topic/irrational-numbers", { waitUntil: "networkidle" });
  await expect(page.getByTestId("lesson-view")).toHaveAttribute("data-mode", "detailed");
  await page.getByTestId("mode-simple").click();
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.getByTestId("lesson-view")).toHaveAttribute("data-mode", "simple");
});

test("a planned topic is never empty: it shows its plain-words explainer", async ({ page }) => {
  test.skip(!PLANNED, "every topic is authored, so no planned page remains");
  await fresh(page, `/topic/${PLANNED!.id}`);
  await expect(page.getByTestId("planned")).toBeVisible();
  await expect(page.getByTestId("explainer")).toBeVisible();
  expect((await page.getByTestId("explainer-simple").innerText()).length).toBeGreaterThan(100);
});

test("the focus panel on the map shows the explainer", async ({ page }) => {
  await fresh(page, "/");
  await page.getByTestId("follow-show").click();
  await expect(page.getByTestId("focus-panel")).toBeVisible();
  await expect(page.getByTestId("focus-simple")).not.toBeEmpty();
});

test("search finds explainer words and the glossary shows plain definitions", async ({ page }) => {
  const idx = (await (await page.request.get("/search-index.json")).json()) as { k: string; t: string; q?: string }[];
  expect(idx.filter((e) => e.k === "topic" && (e.q ?? "").length > 400).length).toBeGreaterThan(150);
  await page.goto("/glossary", { waitUntil: "networkidle" });
  expect(await page.getByTestId("word-plain").count()).toBeGreaterThan(5);
});

test("topic page with explainer, planned topic and the toggle pass axe", async ({ page }) => {
  for (const url of ["/topic/tally-counting", ...(PLANNED ? [`/topic/${PLANNED.id}`] : []), "/glossary"]) {
    await page.goto(url, { waitUntil: "networkidle" });
    const r = await new AxeBuilder({ page }).analyze();
    expect(serious(r), url).toEqual([]);
  }
  await page.goto("/topic/tally-counting", { waitUntil: "networkidle" });
  await page.getByTestId("mode-detailed").click();
  expect(serious(await new AxeBuilder({ page }).analyze())).toEqual([]);
});
