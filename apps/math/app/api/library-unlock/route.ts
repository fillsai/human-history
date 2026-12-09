import type { NextRequest } from "next/server";
import { COOKIE_MAX_AGE_S, COOKIE_NAME, cookieSecret, createCookieValue, createRateLimiter, safeEqual, safeNext } from "@/lib/library-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 8 attempts per 10 minutes per client address, per server instance.
const limiter = createRateLimiter(8, 10 * 60 * 1000);

function back(request: NextRequest, path: string, params: Record<string, string> = {}) {
  const url = new URL(path, request.url);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return new Response(null, { status: 303, headers: { Location: url.pathname + url.search, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}

/** POST /api/library-unlock (form: passcode, next). Sets the signed httpOnly cookie on success. */
export async function POST(request: NextRequest) {
  const form = await request.formData().catch(() => null);
  const next = safeNext(String(form?.get("next") ?? ""));
  const unlockPath = "/library/unlock";

  const expected = process.env.LIBRARY_PASSCODE;
  if (!expected) return back(request, unlockPath, { error: "unconfigured", next });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (!limiter.take(ip)) return back(request, unlockPath, { error: "rate", next });

  const given = String(form?.get("passcode") ?? "").slice(0, 200);
  if (!given || !safeEqual(given, expected)) return back(request, unlockPath, { error: "bad", next });

  limiter.reset(ip);
  const res = back(request, next);
  res.headers.append(
    "Set-Cookie",
    [
      `${COOKIE_NAME}=${createCookieValue(cookieSecret())}`,
      "Path=/",
      `Max-Age=${COOKIE_MAX_AGE_S}`,
      "HttpOnly",
      "SameSite=Lax",
      ...(process.env.NODE_ENV === "production" ? ["Secure"] : []),
    ].join("; "),
  );
  return res;
}

/** GET clears the cookie (lock). */
export function GET(request: NextRequest) {
  const res = back(request, "/library");
  res.headers.append("Set-Cookie", `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`);
  return res;
}
