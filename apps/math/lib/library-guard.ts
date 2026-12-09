import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const COOKIE_NAME = "mathema_library";
export const COOKIE_MAX_AGE_S = 60 * 60 * 24 * 30;

/** Constant-time string comparison (hashes first so lengths never leak). */
export function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export type PathCheck = { ok: true; pathname: string } | { ok: false; reason: string };

/**
 * Validates the catch-all segments of /api/library/[...path] before they get anywhere near Blob.
 * Rejects: percent signs (encoded traversal), absolute URLs and schemes, backslashes, control characters,
 * empty / "." / ".." segments, and anything that is not in the catalog allowlist.
 */
export function validateLibraryPath(segments: string[] | undefined, allow: ReadonlySet<string>): PathCheck {
  if (!segments || segments.length === 0 || segments.length > 6) return { ok: false, reason: "bad-path" };
  for (const s of segments) {
    if (!s || s === "." || s === "..") return { ok: false, reason: "bad-segment" };
    if (s.includes("%")) return { ok: false, reason: "encoded" };
    if (/[\\:?#*\0-\x1f\x7f]/.test(s)) return { ok: false, reason: "bad-char" };
    if (!/^[A-Za-z0-9._-]+$/.test(s)) return { ok: false, reason: "bad-char" };
  }
  const pathname = segments.join("/");
  if (pathname.length > 200 || pathname.startsWith("/") || /^[a-z][a-z0-9+.-]*:/i.test(pathname)) return { ok: false, reason: "absolute" };
  if (!allow.has(pathname)) return { ok: false, reason: "not-in-catalog" };
  return { ok: true, pathname };
}

/** Same-origin, /library-only redirect target; anything else falls back to /library. */
export function safeNext(next: string | null | undefined): string {
  if (!next || !next.startsWith("/library") || next.startsWith("//") || /[\\\0-\x1f%]/.test(next) || next.includes("..")) return "/library";
  return next;
}

function sign(secret: string, payload: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

/** Cookie value: v1.<expiry epoch seconds>.<nonce>.<hmac>. */
export function createCookieValue(secret: string, nowMs: number = Date.now(), maxAgeS: number = COOKIE_MAX_AGE_S): string {
  const payload = `v1.${Math.floor(nowMs / 1000) + maxAgeS}.${randomBytes(9).toString("base64url")}`;
  return `${payload}.${sign(secret, payload)}`;
}

export function verifyCookieValue(secret: string, value: string | undefined | null, nowMs: number = Date.now()): boolean {
  if (!secret || !value) return false;
  const parts = value.split(".");
  if (parts.length !== 4 || parts[0] !== "v1") return false;
  const [v, exp, nonce, mac] = parts;
  const payload = `${v}.${exp}.${nonce}`;
  if (!safeEqual(sign(secret, payload), mac)) return false;
  const expiry = Number(exp);
  return Number.isFinite(expiry) && expiry * 1000 > nowMs;
}

/** Signing secret: a dedicated env var when set, otherwise derived from the passcode. */
export function cookieSecret(env: Record<string, string | undefined> = process.env): string {
  const pass = env.LIBRARY_PASSCODE ?? "";
  if (!pass) return "";
  return env.LIBRARY_COOKIE_SECRET || createHash("sha256").update(`mathema-library-cookie:${pass}`).digest("hex");
}

export function isUnlocked(cookieValue: string | undefined | null, env: Record<string, string | undefined> = process.env, nowMs: number = Date.now()): boolean {
  return verifyCookieValue(cookieSecret(env), cookieValue, nowMs);
}

/** Light in-memory sliding-window limiter (per server instance; a speed bump, not a guarantee). */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return {
    /** Records an attempt; returns false when the key is over its limit. */
    take(key: string, now: number = Date.now()): boolean {
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.set(key, recent);
      if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
      return true;
    },
    reset(key: string) {
      hits.delete(key);
    },
  };
}
