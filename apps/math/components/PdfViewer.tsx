"use client";

import { useEffect, useState } from "react";

type State = "checking" | "ready" | "locked" | "missing" | "unavailable";

/** Checks the PDF route first (HEAD), then embeds it. Always offers open-in-new-tab and download. */
export function PdfViewer({ src, title, bookId, size }: { src: string; title: string; bookId: string; size: string }) {
  const [state, setState] = useState<State>("checking");

  useEffect(() => {
    let live = true;
    fetch(src, { method: "HEAD", credentials: "same-origin" })
      .then((r) => {
        if (!live) return;
        setState(r.ok ? "ready" : r.status === 401 ? "locked" : r.status === 404 ? "missing" : "unavailable");
      })
      .catch(() => live && setState("unavailable"));
    return () => {
      live = false;
    };
  }, [src]);

  const links = (
    <div className="flex flex-wrap gap-2">
      <a href={src} target="_blank" rel="noopener noreferrer" className="btn">
        Open in new tab<span className="sr-only"> (opens the PDF)</span>
      </a>
      <a href={src} download={`${bookId}.pdf`} className="btn">
        Download PDF{size ? ` (${size})` : ""}
      </a>
    </div>
  );

  if (state === "checking")
    return (
      <p className="card-dashed p-5 text-dim" role="status" data-testid="viewer-state" data-state="checking">
        Checking access to the PDF...
      </p>
    );

  if (state === "locked")
    return (
      <div className="card p-5" data-testid="viewer-state" data-state="locked">
        <h3 className="font-display text-xl font-semibold">Enter the library passcode to read this book</h3>
        <p className="mt-1 max-w-xl text-dim">Hosted PDFs are shared with a passcode. Ask whoever sent you the link.</p>
        <form method="post" action="/api/library-unlock" className="mt-4 flex flex-wrap items-end gap-3">
          <input type="hidden" name="next" value={`/library/${bookId}`} />
          <div>
            <label htmlFor="viewer-pass" className="label mb-1 block">
              Passcode
            </label>
            <input
              id="viewer-pass"
              name="passcode"
              type="password"
              autoComplete="current-password"
              required
              className="rounded border border-line bg-ink px-3 py-2 font-mono text-sm text-chalk focus:border-amber"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Unlock
          </button>
        </form>
      </div>
    );

  if (state === "missing" || state === "unavailable")
    return (
      <div className="card-dashed p-5" data-testid="viewer-state" data-state={state} role="status">
        <p className="text-dim">
          {state === "missing" ? "This PDF has not been uploaded yet." : "The PDF store is not reachable right now. Try again in a minute."} The official source link above always works.
        </p>
      </div>
    );

  return (
    <div data-testid="viewer-state" data-state="ready">
      <iframe src={`${src}#view=FitH`} title={`PDF viewer: ${title}`} className="h-[75vh] min-h-[420px] w-full rounded border border-line bg-panel" data-testid="pdf-frame" />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        {links}
        <p className="font-mono text-xs text-faint">If the viewer stays blank, use Open in new tab or Download.</p>
      </div>
    </div>
  );
}
