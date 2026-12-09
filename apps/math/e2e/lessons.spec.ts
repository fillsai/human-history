import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { AVAILABLE } from "../content";
import { ERA_KEYS } from "../lib/schema";

// Every authored lesson page must render math cleanly, show all its problems and pass axe.
for (const era of ERA_KEYS) {
  const inEra = AVAILABLE.filter((t) => t.era === era);
  for (const t of inEra) {
    test(`lesson ${t.id} (${era}): no KaTeX errors, practice present, axe clean`, async ({ page }) => {
      await page.goto(`/topic/${t.id}`, { waitUntil: "networkidle" });
      await expect(page.getByTestId("topic-title")).toHaveText(t.title);
      expect(await page.locator(".katex-error").count()).toBe(0);
      await expect(page.getByTestId("problems").locator("[data-problem]")).toHaveCount(t.problems.length);
      const res = await new AxeBuilder({ page }).analyze();
      expect(res.violations.map((v) => `${v.id}: ${v.nodes[0]?.html.slice(0, 120)}`)).toEqual([]);
    });
  }
}
