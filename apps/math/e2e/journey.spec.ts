import { AVAILABLE, TOPICS, TOPIC_BY_ID } from "../content";

/** The latest topic still planned (the last authored era is the last to fill in); undefined once everything is authored. */
const PLANNED = [...TOPICS].reverse().find((t) => t.status === "planned");
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function open(page: Page, url = "/") {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => window.localStorage.clear());
  await page.reload({ waitUntil: "networkidle" });
}
const serious = (r: { violations: { impact?: string | null }[] }) => r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");

test.describe("journey home", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

  test("offers three modes; follow history gives one guided next step and a start button", async ({ page }) => {
    await open(page);
    for (const m of ["follow", "explore", "branch"]) await expect(page.getByTestId(`mode-${m}`)).toBeVisible();
    await expect(page.getByTestId("mode-follow")).toHaveAttribute("aria-checked", "true");
    await expect(page.getByTestId("follow-step")).toContainText("Tally Marks");
    await expect(page.getByTestId("follow-step")).toContainText(`Step 1 of ${AVAILABLE.length}`);
    await page.getByTestId("follow-show").click();
    await expect(page.getByTestId("focus-panel")).toHaveAttribute("data-topic", "tally-counting");
    await page.getByTestId("follow-open").click();
    await expect(page).toHaveURL(/\/topic\/tally-counting/);
  });

  test("the continue card remembers the last lesson opened, and the guided step advances after completing", async ({ page }) => {
    await open(page);
    await expect(page.getByTestId("continue-card")).toContainText("not started");
    await page.goto("/topic/tally-counting", { waitUntil: "networkidle" });
    await page.getByTestId("complete-btn").click();
    await page.goto("/topic/arithmetic-basics", { waitUntil: "networkidle" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("continue-card")).toContainText("Arithmetic");
    await page.getByTestId("continue-open").click();
    await expect(page).toHaveURL(/\/topic\/arithmetic-basics/);
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("follow-step")).toContainText(`Step 2 of ${AVAILABLE.length}`);
  });

  test("explore mode scrolls to the map; branch mode collapses the other branches and can expand them again", async ({ page }) => {
    await open(page);
    await page.getByTestId("mode-explore").click();
    await expect(page.getByTestId("mode-explore")).toHaveAttribute("aria-checked", "true");
    await page.getByTestId("explore-go").click();
    await expect.poll(() => page.getByTestId("map-svg").evaluate((el) => el.getBoundingClientRect().top < 900)).toBe(true);

    await page.getByTestId("mode-branch").click();
    await page.getByTestId("branch-geometry").click();
    await expect(page.locator('[data-lane="geometry"]')).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator('[data-lane="algebra"]')).toHaveAttribute("aria-expanded", "false");
    expect(await page.locator("[data-collapsed-dot]").count()).toBeGreaterThan(20);
    expect(await page.locator('[data-node][data-year]').count()).toBeLessThan(60);
    await page.getByTestId("expand-all").click();
    await expect(page.locator('[data-lane="algebra"]')).toHaveAttribute("aria-expanded", "true");
    expect(await page.locator("[data-collapsed-dot]").count()).toBe(0);
  });

  test("collapsed branches are remembered across a reload", async ({ page }) => {
    await open(page);
    await page.locator('[data-lane="discrete"]').click();
    await expect(page.locator('[data-lane="discrete"]')).toHaveAttribute("aria-expanded", "false");
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator('[data-lane="discrete"]')).toHaveAttribute("aria-expanded", "false");
  });
});

test.describe("focus panel and chain highlighting", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

  test("selecting a node opens the panel with prerequisite and unlock chips and lights up the whole chain", async ({ page }) => {
    await open(page);
    await page.locator('[data-node="pythagorean-theorem"]').click();
    const panel = page.getByTestId("focus-panel");
    await expect(panel).toBeVisible();
    await expect(page.getByTestId("focus-title")).toHaveText("The Pythagorean Theorem");
    await expect(page.getByTestId("focus-year")).toContainText("530 BCE");
    await expect(page.getByTestId("mini-timebar")).toBeVisible();
    await expect(page.getByTestId("focus-prereqs").locator("[data-chip]")).not.toHaveCount(0);
    await expect(page.getByTestId("focus-unlocks").locator('[data-chip="euclid-elements"]')).toBeVisible();
    await expect(page.getByTestId("focus-open")).toHaveAttribute("href", "/topic/pythagorean-theorem");
    // chain highlight: ancestors in amber back to counting, descendants in blue
    expect(await page.locator(".edge.chain-up").count()).toBeGreaterThan(0);
    expect(await page.locator(".edge.chain-down").count()).toBeGreaterThan(0);
    await expect(page.locator('[data-node="tally-counting"]')).toHaveClass(/chain-up/);
    await expect(page.locator('[data-node="geometry-basics"]')).toHaveClass(/chain-up/);
    await expect(page.locator('[data-node="euclid-elements"]')).toHaveClass(/chain-down/);
    await expect(page.locator('[data-node="pythagorean-theorem"]')).toHaveClass(/selected/);
    await expect(page.getByTestId("selected-year-mark")).toHaveCount(1);
    // the URL is shareable
    await expect(page).toHaveURL(/[?&]t=pythagorean-theorem/);
    // chips navigate within the panel
    await page.getByTestId("focus-unlocks").locator('[data-chip="euclid-elements"]').click();
    await expect(page.getByTestId("focus-panel")).toHaveAttribute("data-topic", "euclid-elements");
    await expect(page).toHaveURL(/[?&]t=euclid-elements/);
    // Escape closes and clears the URL
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("focus-panel")).toHaveCount(0);
    await expect(page).not.toHaveURL(/[?&]t=/);
  });

  test("?t= and ?y= restore a view", async ({ page }) => {
    await open(page);
    await page.goto("/?t=euclid-elements&y=1665", { waitUntil: "networkidle" });
    await expect(page.getByTestId("focus-panel")).toHaveAttribute("data-topic", "euclid-elements");
    await expect(page.getByTestId("cursor-year")).toHaveText("1665 CE");
    await expect(page.locator('[data-node="euclid-elements"]')).toBeInViewport();
  });

  test("planned topics get a panel too, with their place in the graph", async ({ page }) => {
    test.skip(!PLANNED, "every topic is authored");
    await open(page, `/?t=${PLANNED!.id}`);
    await expect(page.getByTestId("focus-panel")).toContainText(PLANNED!.title);
    await expect(page.getByTestId("focus-prereqs").getByText(TOPIC_BY_ID[PLANNED!.prerequisites[0]].title).first()).toBeVisible();
    await expect(page.getByTestId("focus-state")).toContainText("planned");
  });
});

test.describe("pan, zoom, minimap, keyboard, filters", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

  test("dragging pans, ctrl+wheel zooms around the pointer, and keys zoom and jump eras", async ({ page }) => {
    await open(page);
    const scroller = page.getByTestId("map-scroll");
    await scroller.scrollIntoViewIfNeeded();
    const box = (await scroller.boundingBox())!;
    const startLeft = await scroller.evaluate((el) => el.scrollLeft);
    await page.mouse.move(box.x + 400, Math.min(box.y + box.height - 20, 860));
    await page.mouse.down();
    await page.mouse.move(box.x + 200, Math.min(box.y + box.height - 20, 860), { steps: 6 });
    await page.mouse.up();
    expect(await scroller.evaluate((el) => el.scrollLeft)).toBeGreaterThan(startLeft + 100);
    expect(page.url()).not.toContain("/topic/");

    await page.mouse.move(box.x + 500, Math.max(box.y + 200, 160)); // stay below the sticky header
    await page.keyboard.down("Control");
    await page.mouse.wheel(0, -200);
    await page.keyboard.up("Control");
    await expect.poll(async () => Number((await page.getByTestId("zoom-level").textContent())!.replace("%", ""))).toBeGreaterThan(100);

    await page.locator('[data-node="tally-counting"]').focus();
    const z1 = Number((await page.getByTestId("zoom-level").textContent())!.replace("%", ""));
    await page.keyboard.press("-");
    await expect.poll(async () => Number((await page.getByTestId("zoom-level").textContent())!.replace("%", ""))).toBeLessThan(z1);
    await page.keyboard.press("+");
    await page.keyboard.press("]");
    await expect(page.getByRole("status").first()).toContainText(/Viewing/);
  });

  test("the minimap pans the map to the clicked point", async ({ page }) => {
    await open(page);
    const scroller = page.getByTestId("map-scroll");
    const mm = page.getByTestId("minimap");
    await mm.scrollIntoViewIfNeeded();
    const b = (await mm.boundingBox())!;
    await page.mouse.click(b.x + b.width * 0.8, b.y + b.height / 2);
    const left = await scroller.evaluate((el) => el.scrollLeft);
    const width = await scroller.evaluate((el) => el.scrollWidth);
    expect(left).toBeGreaterThan(width * 0.5);
  });

  test("difficulty and learnable-now filters change what is on the map", async ({ page }) => {
    await open(page);
    const all = await page.locator("[data-node]").count();
    await page.getByTestId("learnable-toggle").click();
    await expect(page.locator("[data-node]")).toHaveCount(1);
    await expect(page.locator('[data-node="tally-counting"]')).toBeVisible();
    await page.getByTestId("learnable-toggle").click();
    await expect(page.locator("[data-node]")).toHaveCount(all);
    for (const d of [3, 4, 5]) await page.getByTestId(`tier-${d}`).click();
    const low = await page.locator("[data-node]").count();
    expect(low).toBeLessThan(all);
    const diffs = await page.locator("[data-node]").evaluateAll((els) => els.length);
    expect(diffs).toBe(low);
  });

  test("reduced motion: nodes are visible immediately and scrolling is instant", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const opacity = await page.locator('[data-node="tally-counting"]').evaluate((el) => getComputedStyle(el).opacity);
    expect(opacity).toBe("1");
    await page.getByRole("button", { name: /Jump to Renaissance/ }).click();
    const left = await page.getByTestId("map-scroll").evaluate((el) => el.scrollLeft);
    expect(left).toBeGreaterThan(1000);
  });
});

test.describe("mobile vertical timeline", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

  test("replaces the horizontal map with a true-year spine: every dot sits at its year", async ({ page }) => {
    await open(page);
    await expect(page.getByTestId("topic-list")).toBeVisible();
    await expect(page.getByTestId("map-svg")).toHaveCount(0);
    const data = await page.evaluate(() => {
      const root = document.querySelector('[data-testid="topic-list"]') as HTMLElement;
      const top = root.getBoundingClientRect().top;
      const mid = (el: Element) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2 - top;
      };
      const ticks = [...root.querySelectorAll("[data-vtick]")].map((g) => ({ year: Number(g.getAttribute("data-vtick")), y: mid(g.querySelector("line")!) })).sort((a, b) => a.year - b.year);
      const dots = [...root.querySelectorAll("[data-vdot]")].map((d) => ({ id: d.getAttribute("data-vdot")!, year: Number(d.getAttribute("data-year")), y: mid(d) }));
      return { ticks, dots };
    });
    const at = (year: number) => {
      let lo = data.ticks[0];
      let hi = data.ticks[data.ticks.length - 1];
      for (const t of data.ticks) {
        if (t.year <= year) lo = t;
        if (t.year >= year) {
          hi = t;
          break;
        }
      }
      return hi.year === lo.year ? lo.y : lo.y + ((year - lo.year) / (hi.year - lo.year)) * (hi.y - lo.y);
    };
    expect(data.dots.length).toBeGreaterThanOrEqual(150);
    const bad = data.dots.filter((d) => Math.abs(d.y - at(d.year)) > 1).map((d) => `${d.id} ${d.year}`);
    expect(bad).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("tapping a card opens the focus sheet with chain highlighting, and axe is clean", async ({ page }) => {
    await open(page);
    await page.locator('[data-vcard="pythagorean-theorem"]').click();
    await expect(page.getByTestId("focus-panel")).toBeVisible();
    await expect(page.getByTestId("focus-title")).toHaveText("The Pythagorean Theorem");
    const box = (await page.getByTestId("focus-panel").boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(800 + 1);
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(serious(r)).toEqual([]);
    await page.getByTestId("focus-close").click();
    await expect(page.getByTestId("focus-panel")).toHaveCount(0);
  });
});

test("axe: journey modes, map with focus panel, branch mode", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page);
  for (const mode of ["follow", "explore", "branch"]) {
    await page.getByTestId(`mode-${mode}`).click();
    expect(serious(await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze()), mode).toEqual([]);
  }
  await page.getByTestId("branch-geometry").click();
  await page.locator('[data-node="euclid-elements"]').click();
  await expect(page.getByTestId("focus-panel")).toBeVisible();
  expect(serious(await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())).toEqual([]);
});
