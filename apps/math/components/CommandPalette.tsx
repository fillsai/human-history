"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { KIND_LABEL, groupByKind, searchEntries, type SearchEntry } from "@/lib/search";

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        returnFocus.current = document.activeElement as HTMLElement | null;
        setOpen((o) => !o);
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        returnFocus.current = document.activeElement as HTMLElement | null;
        setOpen(true);
      }
    };
    const onOpen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mathema:search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mathema:search", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open || index || loading.current) return;
    loading.current = true;
    fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: SearchEntry[]) => setIndex(d))
      .catch(() => setFailed(true))
      .finally(() => {
        loading.current = false;
      });
  }, [open, index]);

  const groups = useMemo(() => (index ? groupByKind(searchEntries(index, query)) : []), [index, query]);

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) {
          setQuery("");
          requestAnimationFrame(() => returnFocus.current?.focus());
        }
      }}
      label="Search Mathema"
      shouldFilter={false}
      loop
      overlayClassName="palette-overlay"
      contentClassName="palette"
    >
      <Command.Input value={query} onValueChange={setQuery} placeholder="Search topics, problems, formulas, words..." className="palette-input" aria-label="Search" />
      <Command.List className="palette-list" data-testid="palette-list">
        {failed && <div className="palette-empty">Search is unavailable offline. Try again when connected.</div>}
        {!failed && !index && <div className="palette-empty">Loading index…</div>}
        {index && groups.length === 0 && <Command.Empty className="palette-empty">Nothing matches “{query}”.</Command.Empty>}
        {groups.map((g) => (
          <Command.Group key={g.kind} heading={KIND_LABEL[g.kind]} className="palette-group">
            {g.items.map((e) => (
              <Command.Item key={`${e.k}:${e.href}:${e.t}`} value={`${e.k}:${e.href}:${e.t}`} onSelect={() => go(e.href)} className="palette-item" data-kind={e.k}>
                <span className="palette-title">{e.t}</span>
                {e.s && <span className="palette-sub">{e.s}</span>}
              </Command.Item>
            ))}
          </Command.Group>
        ))}
      </Command.List>
      <div className="palette-foot" aria-hidden="true">
        <span>↑↓ move</span>
        <span>↵ open</span>
        <span>esc close</span>
      </div>
    </Command.Dialog>
  );
}

export function SearchButton() {
  return (
    <button
      type="button"
      className="btn no-print"
      onClick={() => window.dispatchEvent(new Event("mathema:search"))}
      aria-keyshortcuts="Control+K Meta+K /"
      data-testid="search-btn"
    >
      <span>Search</span>
      <kbd className="font-mono text-[0.65rem] text-faint" aria-hidden="true">
        ⌘K
      </kbd>
    </button>
  );
}
