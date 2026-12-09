import { AVAILABLE } from "../content";
const FORMULAS = AVAILABLE.reduce((n, t) => n + t.sheet!.formulas.length, 0);
const WORDS = AVAILABLE.reduce((n, t) => n + t.glossary.length, 0);
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function axe(page: Page) {
  const res = await new AxeBuilder({ page }).analyze();
  expect(res.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
}

test("command palette: Ctrl+K opens, typing finds a topic, Enter navigates", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.keyboard.press("Control+k");
  const input = page.getByRole("combobox", { name: "Search" });
  await expect(input).toBeFocused();
  await input.fill("euclid");
  await expect(page.locator('[cmdk-item][data-kind="topic"]').first()).toContainText("Euclid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/topic\/euclid-elements/);
  await expect(page.getByTestId("topic-title")).toBeVisible();
});

test("palette searches problems, sheets, formulas and words, and closes with Escape", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByTestId("search-btn").click();
  const input = page.getByRole("combobox", { name: "Search" });
  await input.fill("hypotenuse");
  await expect(page.locator('[cmdk-item][data-kind="word"]').first()).toBeVisible();
  await input.fill("area");
  await expect(page.locator('[cmdk-item][data-kind="formula"]').first()).toBeVisible();
  await input.fill("tally");
  await expect(page.locator('[cmdk-item][data-kind="sheet"]').first()).toBeVisible();
  await expect(page.locator('[cmdk-item][data-kind="problem"]').first()).toBeVisible();
  await axe(page);
  await page.keyboard.press("Escape");
  await expect(input).toBeHidden();
  await expect(page.getByTestId("search-btn")).toBeFocused();
});

test("slash opens the palette and a problem result deep-links to the problem", async ({ page }) => {
  await page.goto("/practice", { waitUntil: "networkidle" });
  await page.keyboard.press("/");
  await page.getByRole("combobox", { name: "Search" }).fill("tally");
  await page.locator('[cmdk-item][data-kind="problem"]').first().click();
  await expect(page).toHaveURL(/\/topic\/tally-counting#/);
  const id = new URL(page.url()).hash.slice(1);
  await expect(page.locator(`[data-problem="${id}"]`)).toBeInViewport();
});

test("sheets index, topic sheet and era bundle render; print hides chrome", async ({ page }) => {
  await page.goto("/sheets", { waitUntil: "networkidle" });
  await expect(page.locator("[data-era]")).toHaveCount(9);
  await axe(page);
  await page.getByRole("link", { name: /Print the Greek Proof bundle/ }).click();
  await expect(page.getByTestId("print-sheet")).toBeVisible();
  expect(await page.getByTestId("sheet").count()).toBeGreaterThanOrEqual(3);
  await expect(page.locator(".katex").first()).toBeVisible();
  await axe(page);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("header").first()).toBeHidden();
  await expect(page.getByTestId("print-btn")).toBeHidden();
  await expect(page.getByTestId("print-sheet")).toBeVisible();
  await page.emulateMedia({ media: "screen" });

  await page.goto("/sheets/topic/pythagorean-theorem", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Pythagorean");
  await expect(page.getByTestId("print-btn")).toBeVisible();
  await axe(page);
});

test("formula index filters by text and strand", async ({ page }) => {
  await page.goto("/formulas", { waitUntil: "networkidle" });
  const count = page.getByTestId("formula-count");
  await expect(count).toContainText(`of ${FORMULAS} formulas`);
  await page.getByLabel("Filter formulas").fill("circle");
  await expect(count).not.toContainText(`${FORMULAS} of ${FORMULAS}`);
  const n = await page.getByTestId("formula-list").locator("li").count();
  expect(n).toBeGreaterThan(0);
  await page.getByLabel("Filter formulas").fill("qqqq");
  await expect(page.getByText("No formula matches")).toBeVisible();
  await page.getByLabel("Filter formulas").fill("");
  await page.getByRole("button", { name: "Number & Arithmetic" }).click();
  await expect(count).not.toContainText(`${FORMULAS} of ${FORMULAS}`);
  await axe(page);
});

test("glossary lists etymology and origin, filters, and anchors work", async ({ page }) => {
  await page.goto("/glossary", { waitUntil: "networkidle" });
  await expect(page.getByTestId("word-count")).toContainText(`of ${WORDS} words`);
  await expect(page.getByText("Etymology").first()).toBeVisible();
  await page.getByLabel("Filter words").fill("Greek");
  await expect(page.getByTestId("word-count")).not.toContainText(`${WORDS} of ${WORDS}`);
  await axe(page);
  await page.goto("/glossary#hypotenuse", { waitUntil: "networkidle" });
  await expect(page.locator('[data-word="hypotenuse"]')).toBeInViewport();
});

test("palette and nav work on a phone-sized screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByTestId("search-btn").click();
  await page.getByRole("combobox", { name: "Search" }).fill("prime");
  await expect(page.locator("[cmdk-item]").first()).toBeVisible();
  const box = await page.locator(".palette").boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(390);
});
