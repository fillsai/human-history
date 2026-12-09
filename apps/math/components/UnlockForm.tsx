"use client";

import { useEffect, useState } from "react";

const MESSAGE: Record<string, string> = {
  bad: "That passcode is not right.",
  rate: "Too many attempts. Wait a few minutes and try again.",
  unconfigured: "The library passcode is not configured on this deployment.",
};

export function UnlockForm() {
  const [next, setNext] = useState("/library");
  const [error, setError] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const n = p.get("next") ?? "";
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from the URL */
    if (n.startsWith("/library") && !n.startsWith("//")) setNext(n);
    setError(MESSAGE[p.get("error") ?? ""] ?? "");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  return (
    <form method="post" action="/api/library-unlock" className="card mt-6 p-5">
      <input type="hidden" name="next" value={next} />
      {error && (
        <p role="alert" className="mb-4 rounded border border-red bg-ink px-3 py-2 font-mono text-sm text-red" data-testid="unlock-error">
          {error}
        </p>
      )}
      <label htmlFor="passcode" className="label mb-1 block">
        Passcode
      </label>
      <input
        id="passcode"
        name="passcode"
        type="password"
        autoComplete="current-password"
        required
        className="w-full rounded border border-line bg-ink px-3 py-2 font-mono text-sm text-chalk focus:border-amber"
      />
      <button type="submit" className="btn btn-primary mt-4">
        Unlock
      </button>
    </form>
  );
}
