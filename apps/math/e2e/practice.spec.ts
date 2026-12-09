import { test, expect, type Locator, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { AVAILABLE } from "../content";
import type { Problem } from "../lib/schema";

const PROBLEMS = new Map<string, Problem>(AVAILABLE.flatMap((t) => t.problems.map((p) => [p.id, p] as const)));

async function fresh(page: Page, url: string) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => window.localStorage.clear());
  await page.reload({ waitUntil: "networkidle" });
}

async function answer(card: Locator, p: Problem, correct = true) {
  if (p.kind === "choice") {
    const idx = correct ? p.correct : (p.correct + 1) % p.options.length;
    await card.getByRole("radio").nth(idx).check();
  } else {
    await card.getByTestId("answer-input").fill(correct ? (p.kind === "numeric" ? String(p.answer) : p.answer) : "999999");
  }
  await card.getByTestId("check-btn").click();
}

test("a topic's practice: wrong, hint, correct, reveal, and persistence", async ({ page }) => {
  await fresh(page, "/topic/tally-counting");
  const cards = page.getByTestId("problems").locator("[data-problem]");
  const n = AVAILABLE.find((t) => t.id === "tally-counting")!.problems.length;
  await expect(cards).toHaveCount(n);
  await expect(page.getByTestId("practice-summary")).toContainText(`Solved 0 of ${n}`);

  const first = cards.nth(0);
  const p0 = PROBLEMS.get((await first.getAttribute("data-problem"))!)!;
  if (p0.kind !== "choice") {
    await answer(first, p0, false);
    await expect(first.getByTestId("feedback")).toContainText("Not yet");
  }
  await first.getByTestId("hint-btn").click();
  await expect(first.getByTestId("hints").locator("li")).toHaveCount(1);
  await answer(first, p0);
  await expect(first).toHaveAttribute("data-phase", "correct");
  await expect(first.getByTestId("feedback")).toContainText("Correct");

  // reveal on the second counts as a miss and shows the worked solution
  const second = cards.nth(1);
  await second.getByTestId("reveal-btn").click();
  await expect(second).toHaveAttribute("data-phase", "revealed");
  await expect(second.getByTestId("solution")).toBeVisible();

  for (let i = 2; i < n; i++) {
    const c = cards.nth(i);
    await answer(c, PROBLEMS.get((await c.getAttribute("data-problem"))!)!);
    await expect(c).toHaveAttribute("data-phase", "correct");
  }
  await expect(page.getByTestId("practice-summary")).toContainText(`Solved ${n - 1} of ${n}`);
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.getByTestId("practice-summary")).toContainText(`Solved ${n - 1} of ${n}`);
});

test("a bad symbolic expression is reported, not graded", async ({ page }) => {
  const sym = AVAILABLE.flatMap((t) => t.problems.map((p) => [t.id, p] as const)).find(([, p]) => p.kind === "symbolic");
  expect(sym, "at least one symbolic problem is authored").toBeTruthy();
  await fresh(page, `/topic/${sym![0]}`);
  const card = page.locator(`[data-problem="${sym![1].id}"]`);
  await card.getByTestId("answer-input").fill("2 +* x");
  await card.getByTestId("check-btn").click();
  await expect(card.getByTestId("feedback")).not.toContainText("Not yet");
  await expect(card).toHaveAttribute("data-phase", "open");
});

test("Today: finish a session, then reviews come due two days later", async ({ page }) => {
  await fresh(page, "/today");
  await expect(page.getByTestId("stat-due")).toHaveText("0");
  const progressText = page.getByTestId("session-progress");
  await expect(progressText).toContainText("Problem 1 of");
  const total = Number(/of (\d+)/.exec((await progressText.textContent())!)![1]);
  expect(total).toBeGreaterThanOrEqual(3);

  for (let i = 0; i < total; i++) {
    const card = page.locator("[data-problem]").first();
    const p = PROBLEMS.get((await card.getAttribute("data-problem"))!)!;
    await answer(card, p);
    await expect(card).toHaveAttribute("data-phase", "correct");
    await page.getByTestId("next-btn").click();
  }
  await expect(page.getByTestId("session-done")).toContainText(`${total} of ${total}`);
  await expect(page.getByTestId("stat-answered")).toHaveText(String(total));
  await expect(page.getByTestId("stat-streak")).toHaveText("1");
  await expect(page.getByTestId("stat-cards")).toHaveText(String(total));

  // Two days later every card (first interval is one day) is due.
  await page.clock.install({ time: Date.now() + 2 * 24 * 3600 * 1000 });
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.getByTestId("stat-due")).toHaveText(String(total));
  await expect(page.getByTestId("due-badge")).toHaveText(String(total));
  await expect(page.getByTestId("session-progress")).toContainText("review");
});

test("practice dashboard reflects progress and is accessible", async ({ page }) => {
  await fresh(page, "/topic/tally-counting");
  const c = page.getByTestId("problems").locator("[data-problem]").first();
  await answer(c, PROBLEMS.get((await c.getAttribute("data-problem"))!)!);
  await page.goto("/practice", { waitUntil: "networkidle" });
  await expect(page.locator('[data-topic="tally-counting"]')).toContainText("1/5 mastered");
  const res = await new AxeBuilder({ page }).analyze();
  expect(res.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
});

test("Today and a problem card pass axe", async ({ page }) => {
  await fresh(page, "/today");
  await expect(page.getByTestId("session-progress")).toBeVisible();
  const res = await new AxeBuilder({ page }).analyze();
  expect(res.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
});

test("Today lazy-loads only the era problem banks the learner can reach", async ({ page }) => {
  const banks: string[] = [];
  page.on("request", (r) => {
    const m = /\/bank\/([a-z]+)$/.exec(new URL(r.url()).pathname);
    if (m) banks.push(m[1]);
  });
  await fresh(page, "/today");
  await expect(page.getByTestId("session-progress")).toBeVisible();
  expect(banks.length).toBeGreaterThan(0);
  expect(banks).not.toContain("modern");
  expect(banks).not.toContain("rigor");
  expect(new Set(banks).size).toBeLessThan(5);
});
