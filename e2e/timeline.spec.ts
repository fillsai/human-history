import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import events from "../content/events.json";

async function ready(page: Page, url = "/") {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.getByTestId("live-year").waitFor({ state: "attached" }).catch(() => undefined);
  await page.waitForTimeout(1200);
}

const yearText = (page: Page) => page.evaluate(() => document.querySelector('[data-testid="live-year"]')?.textContent ?? "");

test("hero renders and scrolling advances the live year and era", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready(page);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Humanity");
  const before = await yearText(page);
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.evaluate((y) => window.scrollTo(0, y), Math.round(h * 0.5));
  await page.waitForTimeout(1500);
  const after = await yearText(page);
  expect(after).not.toBe(before);
  await expect(page.getByRole("status")).toContainText(/Postclassical|Classical|Early States|Prehistory/);
});

test("scrubber is an accessible slider that moves through time", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready(page, "/?y=1500");
  const slider = page.getByRole("slider", { name: /human history timeline/i });
  await expect(slider).toBeVisible();
  await slider.focus();
  await slider.press("End");
  await expect.poll(() => new URL(page.url()).searchParams.get("y"), { timeout: 8000 }).not.toBeNull();
  await expect.poll(async () => Number(await slider.getAttribute("aria-valuenow")), { timeout: 8000 }).toBeGreaterThan(900);
  await slider.press("Home");
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 8000 }).toBeLessThan(50);
});

test("deep link opens the right moment and the dossier shows sources", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready(page, "/?e=apollo-11");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: /Apollo 11/ })).toBeVisible();
  await expect(dialog.getByRole("link", { name: /NASA/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect.poll(() => new URL(page.url()).searchParams.get("e")).toBeNull();
});

test("command palette filters by category and jumps to a moment", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await ready(page);
  await page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: /search/i }).click();
  const dialog = page.getByRole("dialog", { name: /search the timeline/i });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Filter: Evolution" }).click();
  await expect(dialog.getByText("Sahelanthropus", { exact: false }).first()).toBeVisible();
  await expect(dialog.getByText("Apollo 11 Moon landing")).toHaveCount(0);
  await dialog.getByRole("option", { name: /Homo erectus/ }).click();
  await expect(dialog).toBeHidden();
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 8000 }).toBeGreaterThan(3000);
});

test("featured stage image loads at its deep link", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready(page, "/?y=1969");
  await page.waitForTimeout(800);
  const ok = await page.evaluate(async () => {
    const imgs = Array.from(document.images).filter((i) => {
      const r = i.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight && r.width > 100;
    });
    await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = () => r(null); }))));
    return imgs.length > 0 && imgs.every((i) => i.naturalWidth > 0);
  });
  expect(ok).toBe(true);
});

test("every referenced event image is served", async ({ request }) => {
  const srcs = [...new Set(events.events.map((e) => e.image.src))];
  expect(srcs.length).toBeGreaterThan(60);
  for (const src of srcs) {
    const res = await request.get(src);
    expect(res.status(), src).toBe(200);
    expect(res.headers()["content-type"], src).toMatch(/image\//);
  }
});

test("sources and about pages render", async ({ page }) => {
  await page.goto("/sources");
  await expect(page.getByRole("heading", { level: 1, name: /sources/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /NASA — Apollo 11/ })).toBeVisible();
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1, name: /about/i })).toBeVisible();
});

test("axe has no serious violations on the timeline", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready(page, "/?y=1969");
  const results = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze();
  const serious = results.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? ""));
  expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
});

test("responsive screenshots", async ({ page }) => {
  for (const width of [1440, 1024, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await ready(page, "/?y=1969");
    await page.screenshot({ path: `test-results/shot-${width}.png` });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    expect(overflow, `horizontal overflow at ${width}`).toBe(false);
  }
});
