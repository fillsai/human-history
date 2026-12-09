import { describe, expect, it } from "vitest";
import { TOPIC_BY_ID } from "@/content";
import { AREAS, AREA_TOPICS } from "@/content/library-map";
import { BOOKS, PDF_ALLOWLIST, availability, booksForTopic, topicsForBook } from "@/lib/library";
import {
  cookieSecret,
  createCookieValue,
  createRateLimiter,
  isUnlocked,
  safeEqual,
  safeNext,
  validateLibraryPath,
  verifyCookieValue,
} from "@/lib/library-guard";

const allow = new Set(["library/india/ncert-class6-ganita-prakash.pdf", "library/united-states/openstax-calculus-volume-1.pdf"]);
const seg = (p: string) => p.split("/");

describe("validateLibraryPath", () => {
  it("accepts allowlisted catalog paths", () => {
    expect(validateLibraryPath(seg("library/india/ncert-class6-ganita-prakash.pdf"), allow)).toEqual({
      ok: true,
      pathname: "library/india/ncert-class6-ganita-prakash.pdf",
    });
  });

  it.each([
    ["traversal", "library/../secret.pdf"],
    ["dot", "library/./india/x.pdf"],
    ["percent-encoded dots", "library/%2e%2e/secret.pdf"],
    ["percent anywhere", "library/india/a%2Fb.pdf"],
    ["absolute url", "https://evil.example/x.pdf"],
    ["scheme", "http:/x.pdf"],
    ["backslash", "library\\india\\x.pdf"],
    ["empty segment", "library//india/x.pdf"],
    ["query char", "library/india/x.pdf?x=1"],
    ["not in catalog", "library/india/other.pdf"],
    ["wrong prefix", "other/india/ncert-class6-ganita-prakash.pdf"],
    ["unicode", "library/india/ncert\u202e.pdf"],
  ])("rejects %s", (_n, p) => {
    expect(validateLibraryPath(seg(p), allow).ok).toBe(false);
  });

  it("rejects missing, empty and very long inputs", () => {
    expect(validateLibraryPath(undefined, allow).ok).toBe(false);
    expect(validateLibraryPath([], allow).ok).toBe(false);
    expect(validateLibraryPath(Array(20).fill("a"), allow).ok).toBe(false);
  });

  it("flags a clean but unknown path as not-in-catalog", () => {
    expect(validateLibraryPath(seg("library/x/y.pdf"), allow)).toEqual({ ok: false, reason: "not-in-catalog" });
  });

  it("accepts every blobPath in the real catalog allowlist", () => {
    expect(PDF_ALLOWLIST.size).toBeGreaterThan(150);
    for (const p of PDF_ALLOWLIST) expect(validateLibraryPath(seg(p), PDF_ALLOWLIST).ok, p).toBe(true);
  });
});

describe("cookie signing", () => {
  const secret = "s3cret";
  const now = 1_800_000_000_000;

  it("verifies a fresh cookie", () => {
    expect(verifyCookieValue(secret, createCookieValue(secret, now), now + 1000)).toBe(true);
  });

  it("rejects tampering, wrong secret, expiry and junk", () => {
    const c = createCookieValue(secret, now, 60);
    const parts = c.split(".");
    expect(verifyCookieValue("other", c, now)).toBe(false);
    expect(verifyCookieValue(secret, c, now + 61_000)).toBe(false);
    expect(verifyCookieValue(secret, `${parts[0]}.${Number(parts[1]) + 99999}.${parts[2]}.${parts[3]}`, now)).toBe(false);
    expect(verifyCookieValue(secret, `${c}x`, now)).toBe(false);
    expect(verifyCookieValue(secret, "", now)).toBe(false);
    expect(verifyCookieValue(secret, undefined, now)).toBe(false);
    expect(verifyCookieValue(secret, "v1.1.2.3", now)).toBe(false);
    expect(verifyCookieValue("", c, now)).toBe(false);
  });

  it("derives a secret from the passcode and never unlocks without one", () => {
    const env = { LIBRARY_PASSCODE: "hunter2" };
    const c = createCookieValue(cookieSecret(env), now);
    expect(isUnlocked(c, env, now)).toBe(true);
    expect(isUnlocked(c, { LIBRARY_PASSCODE: "different" }, now)).toBe(false);
    expect(isUnlocked(c, {}, now)).toBe(false);
    expect(cookieSecret({})).toBe("");
  });
});

describe("safeEqual, safeNext, rate limiter", () => {
  it("compares in constant time semantics (value equality only)", () => {
    expect(safeEqual("abc", "abc")).toBe(true);
    expect(safeEqual("abc", "abd")).toBe(false);
    expect(safeEqual("abc", "abcd")).toBe(false);
    expect(safeEqual("", "x")).toBe(false);
  });

  it("only redirects to /library paths", () => {
    expect(safeNext("/library/openstax-calculus-volume-1")).toBe("/library/openstax-calculus-volume-1");
    for (const bad of ["https://evil.example", "//evil.example", "/other", "/library/../x", "/library\\evil", "/library%2f", null, ""]) {
      expect(safeNext(bad as string), String(bad)).toBe("/library");
    }
  });

  it("limits attempts per key within the window", () => {
    const l = createRateLimiter(3, 1000);
    expect([l.take("a", 0), l.take("a", 1), l.take("a", 2), l.take("a", 3)]).toEqual([true, true, true, false]);
    expect(l.take("b", 3)).toBe(true);
    expect(l.take("a", 1500)).toBe(true);
    l.reset("a");
    expect(l.take("a", 1501)).toBe(true);
  });
});

describe("library data and topic links", () => {
  it("maps every area to existing topic ids", () => {
    for (const a of AREAS) {
      expect(AREA_TOPICS[a].length, a).toBeGreaterThan(0);
      for (const id of AREA_TOPICS[a]) expect(TOPIC_BY_ID[id], `${a} -> ${id}`).toBeDefined();
    }
  });

  it("derives availability from the generated file", () => {
    expect(BOOKS.length).toBe(211);
    for (const b of BOOKS) {
      const s = availability(b);
      if (b.linkOnly) {
        expect(s).toBe("link-only");
        expect(b.blobPath).toBeNull();
      } else {
        expect(s).toBe(b.uploaded ? "hosted" : "pending");
        expect(b.sizeBytes).toBeGreaterThan(0);
      }
      expect(b.officialUrl).toMatch(/^https?:\/\//);
    }
  });

  it("links books to topics and topics to books", () => {
    const calc = BOOKS.find((b) => b.id === "openstax-calculus-volume-1")!;
    const topics = topicsForBook(calc);
    expect(topics.length).toBeGreaterThan(0);
    expect(topics).toContain("fundamental-theorem-calculus");
    expect(booksForTopic("fundamental-theorem-calculus").some((b) => b.id === calc.id)).toBe(true);
    expect(booksForTopic("euclid-elements").length).toBeGreaterThan(0);
  });
});
