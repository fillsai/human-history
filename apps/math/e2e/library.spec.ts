import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function axe(page: Page) {
  const res = await new AxeBuilder({ page }).analyze();
  expect(res.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
}

const PDF = "/api/library/library/india/ncert-class6-ganita-prakash.pdf";

test("library shelf lists books and filters by country, level, area and search", async ({ page }) => {
  await page.goto("/library", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Textbooks");
  const count = page.getByTestId("book-count");
  await expect(count).toContainText("211 of 211");

  await page.getByLabel("Country").selectOption("Finland");
  await expect(count).toContainText("10 of 211");
  await page.getByRole("button", { name: "Clear filters" }).click();

  await page.getByLabel("Level").selectOption("primary");
  await page.getByLabel("Mathematical area").selectOption("geometry");
  const n = Number((await count.innerText()).split(" ")[0]);
  expect(n).toBeGreaterThan(0);
  expect(n).toBeLessThan(211);
  await page.getByRole("button", { name: "Clear filters" }).click();

  await page.getByLabel(/Search title/).fill("topology without tears");
  await expect(count).toContainText("1 of 211");
  await expect(page.getByRole("link", { name: "Topology Without Tears" })).toBeVisible();

  await page.getByLabel(/Search title/).fill("zzzzzz");
  await expect(page.getByText("No book matches these filters.")).toBeVisible();
  await axe(page);
});

test("library accessibility: shelf, unlock and book pages", async ({ page }) => {
  for (const url of ["/library", "/library/unlock", "/library/openstax-calculus-volume-1", "/library/morris-topology-without-tears"]) {
    await page.goto(url, { waitUntil: "networkidle" });
    await axe(page);
  }
});

test("deep links filter by area and topic", async ({ page }) => {
  await page.goto("/library?area=calculus", { waitUntil: "networkidle" });
  await expect(page.getByLabel("Mathematical area")).toHaveValue("calculus");
  await page.goto("/library?topic=euclid-elements", { waitUntil: "networkidle" });
  await expect(page.getByText(/Books for the topic/)).toBeVisible();
  const n = Number((await page.getByTestId("book-count").innerText()).split(" ")[0]);
  expect(n).toBeGreaterThan(0);
});

test("book detail: licence, official link, availability state", async ({ page }) => {
  await page.goto("/library/openstax-calculus-volume-1", { waitUntil: "networkidle" });
  await expect(page.getByTestId("book-title")).toContainText("Calculus Volume 1");
  await expect(page.getByTestId("licence")).toContainText("CC BY");
  const link = page.getByTestId("official-link");
  await expect(link).toHaveAttribute("href", /^https:\/\//);
  await expect(link).toHaveAttribute("rel", /noopener/);

  // link-only book: only the official link, no viewer, no PDF controls
  await page.goto("/library/morris-topology-without-tears", { waitUntil: "networkidle" });
  await expect(page.getByTestId("link-only")).toBeVisible();
  await expect(page.getByTestId("official-link")).toBeVisible();
  await expect(page.getByRole("link", { name: /Download PDF/ })).toHaveCount(0);
  await expect(page.getByTestId("viewer-state")).toHaveCount(0);
});

test("topic pages show 'Books for this topic' linking into the library", async ({ page }) => {
  await page.goto("/topic/euclid-elements", { waitUntil: "networkidle" });
  const section = page.getByTestId("topic-books");
  await expect(section).toBeVisible();
  await expect(section.getByRole("heading", { name: "Books for this topic" })).toBeVisible();
  await section.getByRole("link").first().click();
  await expect(page).toHaveURL(/\/library\//);
  await page.goto("/topic/pythagorean-theorem", { waitUntil: "networkidle" });
  await axe(page);
});

test("noindex: robots.txt, X-Robots-Tag and meta robots", async ({ page, request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Disallow: \/library/);
  expect(robots).toMatch(/Disallow: \/api\/library/);
  const shelf = await request.get("/library");
  expect(shelf.headers()["x-robots-tag"]).toContain("noindex");
  await page.goto("/library/openstax-calculus-volume-1");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const api = await request.get(PDF);
  expect(api.headers()["x-robots-tag"]).toContain("noindex");
});

test("PDF route: validation, passcode cookie and graceful missing store", async ({ request, page, context }) => {
  // no cookie
  const locked = await request.get(PDF, { maxRedirects: 0 });
  expect(locked.status()).toBe(401);
  expect(locked.headers()["x-content-type-options"]).toBe("nosniff");

  // bad paths are rejected before anything else
  const badPaths = ["/api/library/library/..%2F..%2Fsecret.pdf", "/api/library/library/india/%2e%2e/x.pdf", "/api/library/https:/evil.example/x.pdf", "/api/library/library/india/a%00.pdf"];
  for (const bad of badPaths) {
    const r = await request.get(bad, { maxRedirects: 0 });
    expect([400, 401, 404]).toContain(r.status());
  }

  // wrong passcode
  await page.goto("/library/unlock?next=/library/openstax-calculus-volume-1");
  await page.getByLabel("Passcode").fill("wrong");
  await page.getByRole("button", { name: "Unlock" }).click();
  await expect(page.getByTestId("unlock-error")).toContainText("not right");

  // right passcode -> httpOnly cookie, redirected back
  await page.getByLabel("Passcode").fill("e2e-passcode");
  await page.getByRole("button", { name: "Unlock" }).click();
  await expect(page).toHaveURL(/\/library\/openstax-calculus-volume-1$/);
  const cookie = (await context.cookies()).find((c) => c.name === "mathema_library");
  expect(cookie?.httpOnly).toBe(true);
  expect(cookie?.sameSite).toBe("Lax");

  // allowlisted path with the cookie: not uploaded / store not connected locally, never 401/200 here
  const ok = await page.request.get(PDF);
  expect([404, 503]).toContain(ok.status());
  // bad paths with a valid cookie: never served
  for (const bad of badPaths) {
    const r = await page.request.get(bad, { maxRedirects: 0 });
    expect([400, 404]).toContain(r.status());
  }
  // not in catalog
  const nope = await page.request.get("/api/library/library/india/not-a-book.pdf");
  expect(nope.status()).toBe(404);
  // forged cookie
  const forged = await request.get(PDF, { headers: { cookie: "mathema_library=v1.9999999999.abc.def" } });
  expect(forged.status()).toBe(401);
});

test("hosted book viewer: asks for the passcode, then degrades gracefully without a store", async ({ page }) => {
  await page.goto("/library/ncert-class6-ganita-prakash", { waitUntil: "networkidle" });
  const state = page.getByTestId("viewer-state");
  await expect(state).toHaveAttribute("data-state", "locked");
  await expect(page.getByRole("heading", { name: /Enter the library passcode/ })).toBeVisible();
  await axe(page);
  await page.getByLabel("Passcode").fill("e2e-passcode");
  await page.getByRole("button", { name: "Unlock" }).click();
  await expect(page).toHaveURL(/\/library\/ncert-class6-ganita-prakash$/);
  // the e2e server has no Blob token: the viewer reports the store is unreachable instead of breaking
  await expect(page.getByTestId("viewer-state")).toHaveAttribute("data-state", /unavailable|missing/);
  await expect(page.getByTestId("official-link")).toBeVisible();
});
