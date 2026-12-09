"use client";

import Link from "next/link";
import { useCallback, useEffect, useEffectEvent, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type Ref } from "react";
import { ERAS, STRAND_BY_KEY, STRAND_META, DIFFICULTY_LABEL, formatYear } from "@/content/meta";
import { computeLayout, edgePath, shortTitle } from "@/lib/layout";
import type { TopicMeta } from "@/lib/meta";
import type { Strand } from "@/lib/schema";
import { ancestors, dependentsOf, descendants, learnableNow, topicState, type TopicState } from "@/lib/chain";
import { rulerTicks, scaleNote } from "@/lib/timescale";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { progress, useProgress } from "@/lib/store";
import { FocusPanel } from "@/components/FocusPanel";
import { VerticalTimeline } from "@/components/VerticalTimeline";

const ZOOM_MIN = 0.4;
const ZOOM_MAX = 3;
const clampZoom = (z: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, +z.toFixed(3)));
const TIERS = [1, 2, 3, 4, 5] as const;
const TIER_SHORT: Record<number, string> = { 1: "Elementary", 2: "School", 3: "Undergrad", 4: "Advanced", 5: "Graduate" };

export interface TimeMapHandle {
  /** Select a topic: opens the focus panel, highlights its chain and scrolls it into view. */
  focusTopic(id: string): void;
  /** Show only one branch of mathematics (others collapse) and scroll to it. */
  showBranch(strand: Strand): void;
  /** Bring the map into view. */
  scrollToMap(): void;
}

export function TimeMap({ topics, ref }: { topics: TopicMeta[]; ref?: Ref<TimeMapHandle> }) {
  const { completed, prefs } = useProgress();
  const byId = useMemo(() => Object.fromEntries(topics.map((t) => [t.id, t])), [topics]);
  const dependents = useMemo(() => dependentsOf(topics), [topics]);

  const [view, setViewState] = useState<"map" | "list">("map");
  const [hidden, setHidden] = useState<Set<Strand>>(new Set());
  const [collapsed, setCollapsedState] = useState<Set<Strand>>(new Set());
  const [tiers, setTiers] = useState<Set<number>>(new Set(TIERS));
  const [lessonsOnly, setLessonsOnly] = useState(false);
  const [learnOnly, setLearnOnly] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [active, setActive] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string>("tally-counting");
  const [cursorYear, setCursorYear] = useState<number | null>(null);
  const [scroll, setScroll] = useState({ left: 0, width: 1, client: 1 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const anchorRef = useRef<{ year: number; px: number } | null>(null);
  const pendingScroll = useRef<string | null>(null);
  const urlReady = useRef(false);
  const collapsedLoaded = useRef(false);

  const layout = useMemo(() => computeLayout(topics, { zoom, collapsed }), [topics, zoom, collapsed]);
  const { scale } = layout;
  const ticks = useMemo(() => rulerTicks(scale), [scale]);
  const spanStart = scale.segments[0].start;
  const spanEnd = scale.segments[scale.segments.length - 1].end;

  // ----- view preference: small screens default to the vertical timeline -----
  useEffect(() => {
    const preferred = prefs.view ?? (window.matchMedia("(max-width: 800px)").matches ? "list" : "map");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setViewState(preferred);
  }, [prefs.view]);
  const setView = (v: "map" | "list") => {
    setViewState(v);
    progress.setView(v);
  };

  // ----- collapsed branches are remembered -----
  useEffect(() => {
    if (collapsedLoaded.current || !prefs.collapsed) return;
    collapsedLoaded.current = true;
    setCollapsedState(new Set(prefs.collapsed as Strand[]));
  }, [prefs.collapsed]);
  const setCollapsed = (next: Set<Strand>) => {
    collapsedLoaded.current = true;
    setCollapsedState(next);
    progress.setCollapsed([...next]);
  };

  // ----- derived state -----
  const stateOf = useCallback((t: TopicMeta): TopicState => topicState(t, completed), [completed]);
  const learnableCount = useMemo(() => topics.filter((t) => learnableNow(t, completed)).length, [topics, completed]);
  const visible = useCallback(
    (t: TopicMeta) =>
      !hidden.has(t.strand) && (!lessonsOnly || t.status === "available") && tiers.has(t.difficulty) && (!learnOnly || learnableNow(t, completed)),
    [hidden, lessonsOnly, tiers, learnOnly, completed],
  );
  const nextUp = useMemo(() => topics.find((t) => learnableNow(t, completed)), [topics, completed]);

  const up = useMemo(() => (selected ? ancestors(selected, byId) : new Set<string>()), [selected, byId]);
  const down = useMemo(() => (selected ? descendants(selected, dependents) : new Set<string>()), [selected, dependents]);

  // ----- intro animation (skipped for reduced motion) -----
  useGSAP(
    () => {
      if (view !== "map" || prefersReducedMotion()) return;
      gsap.from(".map-node", {
        opacity: 0,
        scale: 0.4,
        duration: 0.45,
        ease: "back.out(2)",
        stagger: { amount: 1.1, from: "start" },
        clearProps: "opacity,transform",
      });
      gsap.from(".edge", { opacity: 0, duration: 0.8, stagger: { amount: 1.2 }, clearProps: "opacity" });
    },
    { scope: rootRef, dependencies: [view] },
  );

  // ----- scroll sync -----
  const syncScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setScroll({ left: el.scrollLeft, width: el.scrollWidth, client: el.clientWidth });
  }, []);
  useEffect(() => {
    syncScroll();
    const el = scrollRef.current;
    const ro = typeof ResizeObserver !== "undefined" && el ? new ResizeObserver(syncScroll) : null;
    if (el) ro?.observe(el);
    window.addEventListener("resize", syncScroll);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", syncScroll);
    };
  }, [syncScroll, view, zoom, selected]);

  // Keep the year under the anchor fixed when the zoom changes.
  useLayoutEffect(() => {
    const a = anchorRef.current;
    const el = scrollRef.current;
    if (!a || !el) return;
    anchorRef.current = null;
    el.scrollLeft = Math.max(0, scale.xOf(a.year) - a.px);
    syncScroll();
  }, [scale, syncScroll]);

  const behavior = (): ScrollBehavior => (prefersReducedMotion() ? "auto" : "smooth");
  const scrollToX = (x: number, b: ScrollBehavior = behavior()) => scrollRef.current?.scrollTo({ left: Math.max(0, x), behavior: b });
  const jumpTo = (x: number) => scrollToX(x - 20);
  const centerYearAt = (year: number) => {
    const el = scrollRef.current;
    if (el) scrollToX(scale.xOf(year) - el.clientWidth / 2);
  };

  /** Zoom around a year kept under `px` (defaults to the middle of the viewport). */
  const zoomAround = (next: number, px?: number) => {
    const z = clampZoom(next);
    if (z === zoom) return;
    const el = scrollRef.current;
    if (el) {
      const at = px ?? el.clientWidth / 2;
      anchorRef.current = { year: scale.yearOf(el.scrollLeft + at), px: at };
    }
    setZoom(z);
  };

  // ----- which era is centred in view -----
  const centerX = scroll.left + scroll.client / 2;
  const bandIndex = Math.max(0, layout.bands.findIndex((b) => centerX >= b.x0 && centerX < b.x1));
  const currentBand = layout.bands[bandIndex] ?? layout.bands[0];

  // ----- selection -----
  const selectTopic = useCallback(
    (id: string, opts: { scroll?: boolean } = {}) => {
      const t = byId[id];
      if (!t) return;
      setSelected(id);
      setFocusId(id);
      setHidden((h) => {
        if (!h.has(t.strand)) return h;
        const n = new Set(h);
        n.delete(t.strand);
        return n;
      });
      if (collapsed.has(t.strand)) {
        const n = new Set(collapsed);
        n.delete(t.strand);
        setCollapsed(n);
      }
      if (layout.nodes[id]?.cluster) {
        anchorRef.current = { year: t.year, px: (scrollRef.current?.clientWidth ?? 800) / 2 };
        setZoom((z) => clampZoom(Math.max(1, z)));
      }
      if (opts.scroll !== false) pendingScroll.current = id;
    },
    [byId, collapsed, layout],
  );
  const clearSelection = useCallback(() => setSelected(null), []);

  // Scroll a requested topic into view once it is rendered.
  useLayoutEffect(() => {
    const id = pendingScroll.current;
    if (!id) return;
    const sel = view === "map" ? `[data-node="${id}"]` : `[data-vcard="${id}"]`;
    const el = rootRef.current?.querySelector<Element>(sel);
    if (!el) return;
    pendingScroll.current = null;
    el.scrollIntoView({ block: "center", inline: "center", behavior: behavior() });
  });

  useImperativeHandle(ref, () => ({
    focusTopic: (id) => selectTopic(id),
    showBranch: (strand) => {
      const first = topics.filter((t) => t.strand === strand).sort((a, b) => a.year - b.year)[0];
      setHidden(new Set());
      setCollapsed(new Set(STRAND_META.map((s) => s.key).filter((k) => k !== strand)));
      setSelected(null);
      if (view !== "map") setView("map");
      if (first) pendingScroll.current = first.id;
    },
    scrollToMap: () => (sectionRef.current ?? rootRef.current)?.scrollIntoView({ block: "start", behavior: behavior() }),
  }));

  // ----- URL state: ?t=<topic>&y=<year> -----
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get("t");
    const y = q.get("y");
    if (t && byId[t]) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelected(t);
      setFocusId(t);
      pendingScroll.current = t;
    }
    if (y !== null && y !== "" && Number.isFinite(Number(y))) {
      const yr = Math.round(Math.min(spanEnd, Math.max(spanStart, Number(y))));
      setCursorYear(yr);
      if (!t) {
        const el = scrollRef.current;
        if (el) el.scrollLeft = Math.max(0, scale.xOf(yr) - el.clientWidth / 2);
      }
    }
    urlReady.current = true;
    // read once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!urlReady.current) return;
    const url = new URL(window.location.href);
    if (selected) url.searchParams.set("t", selected);
    else url.searchParams.delete("t");
    if (cursorYear !== null) url.searchParams.set("y", String(cursorYear));
    else url.searchParams.delete("y");
    const next = url.pathname + url.search + url.hash;
    if (next !== window.location.pathname + window.location.search + window.location.hash) window.history.replaceState(window.history.state, "", next);
  }, [selected, cursorYear]);

  // ----- year cursor -----
  const nearest = useMemo(() => {
    if (cursorYear === null) return null;
    let best: TopicMeta | null = null;
    for (const t of topics) if (!best || Math.abs(t.year - cursorYear) < Math.abs(best.year - cursorYear)) best = t;
    const eraKey = scale.segmentAt(cursorYear).key;
    return { topic: best, era: ERAS.find((e) => e.key === eraKey)! };
  }, [cursorYear, topics, scale]);

  const cursorFromPointer = (clientX: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursorYear(Math.round(scale.yearOf(clientX - rect.left)));
  };
  const rulerDrag = useRef(false);
  const onRulerDown = (e: React.PointerEvent<SVGRectElement>) => {
    rulerDrag.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    cursorFromPointer(e.clientX);
  };
  const onRulerMove = (e: React.PointerEvent<SVGRectElement>) => {
    if (rulerDrag.current) cursorFromPointer(e.clientX);
  };
  const onRulerUp = (e: React.PointerEvent<SVGRectElement>) => {
    rulerDrag.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const onCursorKey = (e: React.KeyboardEvent) => {
    if (cursorYear === null) return;
    const seg = scale.segmentAt(cursorYear);
    const step = Math.max(1, Math.round(10 / seg.ppy)) * (e.shiftKey ? 10 : 1);
    let next = cursorYear;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next += step;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next -= step;
    else if (e.key === "Home") next = spanStart;
    else if (e.key === "End") next = spanEnd;
    else return;
    e.preventDefault();
    e.stopPropagation();
    setCursorYear(Math.round(Math.min(spanEnd, Math.max(spanStart, next))));
  };

  // ----- pan (mouse drag), pinch (two touches) and wheel / trackpad zoom -----
  const pan = useRef<{ x: number; left: number; id: number; moved: boolean } | null>(null);
  const justPanned = useRef(false);
  const touches = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; zoom: number } | null>(null);

  const onScrollPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    if (e.pointerType === "touch") {
      touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touches.current.size === 2) {
        const [a, b] = [...touches.current.values()];
        pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), zoom };
      }
      return;
    }
    if (e.button !== 0) return;
    if ((e.target as Element).closest("[data-node],[data-cluster],[role=slider],[data-testid=ruler-hit]")) return;
    pan.current = { x: e.clientX, left: el.scrollLeft, id: e.pointerId, moved: false };
  };
  const onScrollPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    if (e.pointerType === "touch") {
      if (!touches.current.has(e.pointerId)) return;
      touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touches.current.size === 2 && pinch.current) {
        const [a, b] = [...touches.current.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const mid = (a.x + b.x) / 2 - el.getBoundingClientRect().left;
        zoomAround(pinch.current.zoom * (dist / (pinch.current.dist || 1)), mid);
      }
      return;
    }
    const p = pan.current;
    if (!p || p.id !== e.pointerId) return;
    const dx = e.clientX - p.x;
    if (!p.moved && Math.abs(dx) > 4) {
      p.moved = true;
      el.setPointerCapture(e.pointerId);
    }
    if (p.moved) el.scrollLeft = p.left - dx;
  };
  const onScrollPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    touches.current.delete(e.pointerId);
    if (touches.current.size < 2) pinch.current = null;
    const p = pan.current;
    if (p && p.id === e.pointerId) {
      justPanned.current = p.moved;
      pan.current = null;
      if (scrollRef.current?.hasPointerCapture(e.pointerId)) scrollRef.current.releasePointerCapture(e.pointerId);
      if (p.moved) window.setTimeout(() => (justPanned.current = false), 0);
    }
  };
  const onWheel = useEffectEvent((e: WheelEvent) => {
    if (!(e.ctrlKey || e.metaKey)) return; // plain wheel scrolls the page; ctrl/cmd or trackpad pinch zooms
    e.preventDefault();
    const el = scrollRef.current;
    if (!el) return;
    zoomAround(zoom * Math.exp(-e.deltaY * 0.01), e.clientX - el.getBoundingClientRect().left);
  });
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const h = (e: WheelEvent) => onWheel(e);
    el.addEventListener("wheel", h, { passive: false });
    return () => el.removeEventListener("wheel", h);
  }, [view]);

  // ----- keyboard -----
  const ordered = useMemo(
    () => [...topics].sort((a, b) => layout.nodes[a.id].x - layout.nodes[b.id].x || layout.nodes[a.id].y - layout.nodes[b.id].y),
    [topics, layout],
  );
  const focusNode = (id: string) => {
    setFocusId(id);
    const el = rootRef.current?.querySelector<SVGAElement | HTMLAnchorElement>(`[data-node="${id}"]`);
    el?.focus({ preventScroll: false });
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    switch (e.key) {
      case "+":
      case "=":
        e.preventDefault();
        zoomAround(zoom * 1.25);
        return;
      case "-":
      case "_":
        e.preventDefault();
        zoomAround(zoom / 1.25);
        return;
      case "[":
      case "]": {
        e.preventDefault();
        const i = Math.min(layout.bands.length - 1, Math.max(0, bandIndex + (e.key === "]" ? 1 : -1)));
        jumpTo(layout.bands[i].x0);
        return;
      }
    }
    const cur = layout.nodes[focusId];
    if (!cur) return;
    const vis = ordered.filter((t) => visible(t) && !layout.nodes[t.id].cluster && !collapsed.has(t.strand));
    let target: TopicMeta | undefined;
    const idx = vis.findIndex((t) => t.id === focusId);
    switch (e.key) {
      case "ArrowRight":
        target = vis[idx + 1];
        break;
      case "ArrowLeft":
        target = vis[idx - 1];
        break;
      case "Home":
        target = vis[0];
        break;
      case "End":
        target = vis[vis.length - 1];
        break;
      case "ArrowDown":
      case "ArrowUp": {
        const dir = e.key === "ArrowDown" ? 1 : -1;
        const candidates = vis.filter((t) => Math.sign(layout.nodes[t.id].lane - cur.lane) === dir);
        if (candidates.length) {
          const nearestLane = Math.min(...candidates.map((t) => Math.abs(layout.nodes[t.id].lane - cur.lane)));
          target = candidates
            .filter((t) => Math.abs(layout.nodes[t.id].lane - cur.lane) === nearestLane)
            .sort((a, b) => Math.abs(layout.nodes[a.id].x - cur.x) - Math.abs(layout.nodes[b.id].x - cur.x))[0];
        }
        break;
      }
      default:
        return;
    }
    e.preventDefault();
    if (target) {
      focusNode(target.id);
      setActive(target.id);
    }
  };

  const toggleStrand = (s: Strand) =>
    setHidden((h) => {
      const n = new Set(h);
      if (n.has(s)) n.delete(s);
      else n.add(s);
      return n;
    });
  const toggleTier = (d: number) =>
    setTiers((cur) => {
      const n = new Set(cur);
      if (n.has(d)) n.delete(d);
      else n.add(d);
      return n.size === 0 ? new Set(TIERS) : n;
    });
  const toggleCollapsed = (s: Strand) => {
    const n = new Set(collapsed);
    if (n.has(s)) n.delete(s);
    else n.add(s);
    setCollapsed(n);
  };

  const frontierX = useMemo(() => {
    let m = 0;
    for (const t of topics) if (completed[t.id]) m = Math.max(m, layout.nodes[t.id].x);
    return m;
  }, [topics, completed, layout]);

  // highlight set: the selected chain wins over hover
  const related = useMemo(() => {
    if (selected) return new Set<string>([selected, ...up, ...down]);
    if (!active) return null;
    const s = new Set<string>([active]);
    for (const p of byId[active]?.prerequisites ?? []) s.add(p);
    for (const d of dependents[active] ?? []) s.add(d);
    return s;
  }, [selected, up, down, active, byId, dependents]);

  const activeTopic = active ? byId[active] : selected ? byId[selected] : undefined;
  const selectedTopic = selected ? byId[selected] : undefined;
  const W = layout.width;
  const H = layout.height;
  const rulerY = 62;
  const anyCollapsed = collapsed.size > 0;

  const zoomIntoCluster = (from: number, to: number) => {
    const mid = (from + to) / 2;
    anchorRef.current = { year: mid, px: (scrollRef.current?.clientWidth ?? 800) / 2 };
    setZoom(clampZoom(Math.max(1, zoom)));
    setCursorYear(Math.round(mid));
  };

  const panel = selectedTopic && (
    <FocusPanel
      topic={selectedTopic}
      byId={byId}
      dependents={dependents}
      completed={completed}
      chain={{ up: up.size, down: down.size }}
      onPick={(id) => selectTopic(id)}
      onClose={clearSelection}
      variant={view === "map" ? "dock" : "sheet"}
    />
  );

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-[1500px] px-3 sm:px-5">
      {/* ---------- Toolbar ---------- */}
      <div className="no-print mb-3 flex flex-wrap items-center gap-2" role="toolbar" aria-label="Map controls">
        <div className="flex overflow-hidden rounded border border-line" role="group" aria-label="View">
          <button type="button" className="btn rounded-none border-0" aria-pressed={view === "map"} onClick={() => setView("map")}>
            Map
          </button>
          <button type="button" className="btn rounded-none border-0" aria-pressed={view === "list"} onClick={() => setView("list")} data-testid="view-timeline">
            Timeline
          </button>
        </div>
        <button type="button" className="btn" aria-pressed={lessonsOnly} onClick={() => setLessonsOnly((v) => !v)}>
          Lessons ready
        </button>
        <button type="button" className="btn" aria-pressed={learnOnly} onClick={() => setLearnOnly((v) => !v)} data-testid="learnable-toggle">
          Learnable now ({learnableCount})
        </button>
        {view === "map" && (
          <div className="flex items-center gap-1" role="group" aria-label="Zoom">
            <button type="button" className="btn" aria-label="Zoom out" onClick={() => zoomAround(zoom / 1.25)}>
              −
            </button>
            <span className="w-12 text-center font-mono text-xs text-dim" aria-live="polite" data-testid="zoom-level">
              {Math.round(zoom * 100)}%
            </span>
            <button type="button" className="btn" aria-label="Zoom in" onClick={() => zoomAround(zoom * 1.25)}>
              +
            </button>
          </div>
        )}
        <label className="flex items-center gap-2 font-mono text-xs text-dim">
          Go to year
          <input
            type="number"
            inputMode="numeric"
            aria-label="Go to year (negative numbers are BCE)"
            placeholder="e.g. -300"
            className="w-28 rounded border border-line bg-panel px-2 py-1 text-chalk"
            data-testid="year-input"
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              const raw = (e.target as HTMLInputElement).value;
              const v = Number(raw);
              if (raw === "" || !Number.isFinite(v)) return;
              const y = Math.min(spanEnd, Math.max(spanStart, Math.round(v)));
              setCursorYear(y);
              if (view === "map") centerYearAt(y);
            }}
          />
        </label>
        {anyCollapsed && (
          <button type="button" className="btn" onClick={() => setCollapsed(new Set())} data-testid="expand-all">
            Expand all branches
          </button>
        )}
        {nextUp && (
          <Link href={`/topic/${nextUp.id}`} className="btn btn-primary ml-auto" data-testid="next-up">
            Next up: {nextUp.title} →
          </Link>
        )}
      </div>

      <div className="no-print mb-2 flex flex-wrap gap-1.5" role="group" aria-label="Filter by branch of mathematics">
        {STRAND_META.map((s) => (
          <button
            key={s.key}
            type="button"
            className="chip"
            aria-pressed={!hidden.has(s.key)}
            onClick={() => toggleStrand(s.key)}
            style={{ opacity: hidden.has(s.key) ? 0.45 : 1 }}
          >
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
            {s.short}
          </button>
        ))}
      </div>
      <div className="no-print mb-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by difficulty">
        <span className="label mr-1">Difficulty</span>
        {TIERS.map((d) => (
          <button
            key={d}
            type="button"
            className="chip"
            aria-pressed={tiers.has(d)}
            onClick={() => toggleTier(d)}
            title={DIFFICULTY_LABEL[d]}
            data-testid={`tier-${d}`}
            style={{ opacity: tiers.has(d) ? 1 : 0.45 }}
          >
            {d} · {TIER_SHORT[d]}
          </button>
        ))}
        {learnOnly && learnableCount === 0 && (
          <span className="font-mono text-[0.7rem] text-faint" role="status">
            Nothing is ready yet. Finish a lesson to unlock the next ones.
          </span>
        )}
      </div>

      {/* ---------- Number line of time ---------- */}
      {view === "map" && (
        <nav aria-label="Number line of time: jump to an era" className="no-print mb-3">
          <div className="relative flex h-[58px] overflow-hidden rounded border border-line bg-panel/70">
            {layout.bands.map((b) => {
              const era = ERAS.find((e) => e.key === b.key)!;
              const inEra = topics.filter((t) => t.era === b.key && t.status === "available");
              const doneN = inEra.filter((t) => completed[t.id]).length;
              const pct = inEra.length ? (doneN / inEra.length) * 100 : 0;
              return (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => jumpTo(b.x0)}
                  aria-label={`Jump to ${era.name}, ${formatYear(era.start)} to ${formatYear(era.end)}`}
                  aria-current={currentBand.key === b.key ? "true" : undefined}
                  className="relative min-w-0 overflow-hidden border-r border-line/70 px-1.5 text-left last:border-r-0 hover:bg-panel2"
                  style={{ width: `${((b.x1 - b.x0) / W) * 100}%` }}
                >
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-amber/80" style={{ height: 4, width: `${pct}%` }} />
                  <span className="block truncate font-display text-[0.72rem] font-semibold leading-tight text-chalk">{era.name}</span>
                  <span className="block truncate font-mono text-[0.62rem] text-faint">{formatYear(era.start)}</span>
                  <span className="block truncate font-mono text-[0.62rem] text-dim">
                    {doneN}/{inEra.length} lessons
                  </span>
                </button>
              );
            })}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 rounded border-2 border-cyan/80 bg-cyan/10"
              style={{ left: `${(scroll.left / (scroll.width || 1)) * 100}%`, width: `${(scroll.client / (scroll.width || 1)) * 100}%` }}
            />
          </div>
          <Minimap layout={layout} topics={topics} scroll={scroll} onSeek={(x) => scrollToX(x - scroll.client / 2, "auto")} completed={completed} />
          <p className="mt-1 font-mono text-[0.68rem] text-faint" role="status">
            Viewing {currentBand.name}: {formatYear(currentBand.start)} to {formatYear(currentBand.end)}. Position is to scale: each era has its own
            labelled scale (see the ruler), and the scale changes only at the dashed era lines. Drag to pan, Ctrl or pinch to zoom, [ and ] jump eras.
          </p>
        </nav>
      )}

      <div className="no-print mb-3 grid gap-3 md:grid-cols-[1fr_minmax(0,22rem)]">
        <div className="card h-[148px] overflow-hidden p-3.5 md:h-[132px]" aria-live="polite" data-testid="preview">
          {activeTopic ? (
            <>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-display text-xl font-semibold">{activeTopic.title}</h2>
                <span className="font-mono text-xs text-amber">{formatYear(activeTopic.year)}</span>
                <span className="font-mono text-xs text-faint">{STRAND_BY_KEY[activeTopic.strand].name}</span>
                <span className="font-mono text-xs text-faint">
                  {DIFFICULTY_LABEL[activeTopic.difficulty]} · {activeTopic.status === "available" ? `${activeTopic.problemCount} problems` : "lesson planned"}
                </span>
              </div>
              <p className="mt-1 max-w-3xl text-[0.98rem] text-dim">{activeTopic.summary}</p>
              <p className="mt-1 font-mono text-[0.72rem] text-faint">
                {activeTopic.origin}
                {activeTopic.prerequisites.length > 0 && (
                  <>
                    {" · needs: "}
                    {activeTopic.prerequisites.map((p) => `${completed[p] ? "✓ " : ""}${byId[p]?.title ?? p}`).join(", ")}
                  </>
                )}
              </p>
            </>
          ) : (
            <p className="text-dim">
              Select a topic to open its focus panel: prerequisites, what it unlocks, and its whole chain highlighted back to counting. Arrow keys move
              along time (left and right) and between branches (up and down); Enter selects; + and − zoom; Escape closes.
            </p>
          )}
        </div>
        <div className="card p-3.5" data-testid="cursor-readout" aria-live="polite">
          <p className="label">Year cursor</p>
          {cursorYear === null || !nearest ? (
            <p className="mt-1 text-sm text-dim">Click or drag along the ruler to place a year cursor, or type a year above.</p>
          ) : (
            <>
              <p className="mt-1 font-display text-2xl font-semibold text-amber" data-testid="cursor-year">
                {formatYear(cursorYear)}
              </p>
              <p className="text-sm text-dim">{nearest.era.name}</p>
              {nearest.topic && (
                <p className="mt-1 text-sm text-dim">
                  Nearest topic:{" "}
                  <button type="button" className="text-cyan underline underline-offset-2" onClick={() => selectTopic(nearest.topic!.id)}>
                    {nearest.topic.title}
                  </button>{" "}
                  ({STRAND_BY_KEY[nearest.topic.strand].short}, {formatYear(nearest.topic.year)})
                </p>
              )}
              <button type="button" className="btn mt-2" onClick={() => setCursorYear(null)}>
                Clear cursor
              </button>
            </>
          )}
        </div>
      </div>

      {/* ---------- MAP ---------- */}
      {view === "map" && (
        <section ref={sectionRef} aria-label="Dependency map of mathematics, in chronological order" className="card overflow-hidden" onKeyDown={onKey}>
          <div className="flex">
            <div className="sticky left-0 z-10 w-[84px] shrink-0 border-r border-line bg-ink/95 sm:w-[112px]" style={{ height: H }} role="group" aria-label="Branches. Collapse or expand a branch.">
              {layout.lanes.map((l) => {
                const s = STRAND_BY_KEY[l.key];
                return (
                  <button
                    key={l.key}
                    type="button"
                    aria-expanded={!l.collapsed}
                    aria-label={`${s.name} branch, ${l.collapsed ? "collapsed. Expand" : "expanded. Collapse"}`}
                    data-lane={l.key}
                    onClick={() => toggleCollapsed(l.key)}
                    className="absolute left-0 flex w-full items-center gap-1.5 px-2 text-left hover:bg-panel2/60"
                    style={{ top: l.top, height: l.height, opacity: hidden.has(l.key) ? 0.3 : 1 }}
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.color }} aria-hidden="true" />
                    <span className="font-mono text-[0.62rem] uppercase leading-tight tracking-wider text-dim sm:text-[0.68rem]">{s.short}</span>
                    <span aria-hidden="true" className="ml-auto font-mono text-[0.7rem] text-faint">
                      {l.collapsed ? "▸" : "▾"}
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              ref={scrollRef}
              className="map-scroll relative min-w-0 grow cursor-grab"
              onScroll={syncScroll}
              data-testid="map-scroll"
              style={{ touchAction: "pan-x pan-y" }}
              onPointerDown={onScrollPointerDown}
              onPointerMove={onScrollPointerMove}
              onPointerUp={onScrollPointerUp}
              onPointerCancel={onScrollPointerUp}
              onClickCapture={(e) => {
                if (justPanned.current) {
                  e.preventDefault();
                  e.stopPropagation();
                }
              }}
            >
              <svg
                ref={svgRef}
                width={W}
                height={H}
                role="group"
                aria-label="Topics. Use the arrow keys to move between topics and Enter to select one."
                className={related ? "map-dim" : undefined}
                data-testid="map-svg"
                data-zoom={zoom}
              >
                {/* era bands, drawn from the same time scale as every node */}
                {layout.bands.map((b, i) => (
                  <g key={b.key} aria-hidden="true" data-era={b.key} data-x0={b.x0.toFixed(2)} data-x1={b.x1.toFixed(2)}>
                    <rect x={b.x0} y={0} width={b.x1 - b.x0} height={H} fill={i % 2 ? "rgba(36,58,107,0.10)" : "rgba(0,0,0,0)"} />
                    <line x1={b.x0} x2={b.x0} y1={0} y2={H} stroke="#31508f" strokeDasharray="4 5" />
                    <svg x={b.x0} y={0} width={Math.max(0, b.x1 - b.x0)} height={56} overflow="hidden">
                      <text x={10} y={18} fill="#e9eefc" fontSize={14} fontFamily="var(--font-display)" fontWeight={600}>
                        {b.name}
                      </text>
                      <text x={10} y={32} fill="#8497c6" fontSize={10.5} fontFamily="var(--font-mono)">
                        {formatYear(b.start)} → {formatYear(b.end)}
                      </text>
                      <text x={10} y={46} fill="#6f84b8" fontSize={9.5} fontFamily="var(--font-mono)">
                        scale: {scaleNote(scale.segments[i])}
                      </text>
                    </svg>
                  </g>
                ))}

                {/* ruler: real ticks at round years */}
                <g data-testid="ruler">
                  <line x1={0} x2={W} y1={rulerY} y2={rulerY} stroke="#31508f" strokeWidth={2} aria-hidden="true" />
                  <line x1={0} x2={frontierX} y1={rulerY} y2={rulerY} stroke="#ffc857" strokeWidth={3} data-testid="frontier" aria-hidden="true" />
                  {ticks.map((t) => (
                    <g key={`${t.year}`} aria-hidden="true" data-tick={t.year} data-x={t.x.toFixed(2)} data-major={t.major ? 1 : 0}>
                      <line
                        x1={t.x}
                        x2={t.x}
                        y1={t.scaleBreak ? rulerY - 12 : t.major ? rulerY - 8 : rulerY - 4}
                        y2={t.scaleBreak ? rulerY + 12 : t.major ? rulerY + 8 : rulerY + 4}
                        stroke={t.scaleBreak ? "#ffc857" : "#5b7ac2"}
                        strokeWidth={t.scaleBreak ? 2 : 1}
                      />
                      {t.label && (
                        <text x={t.x} y={rulerY + 20} textAnchor="middle" fontSize={9.5} fill="#a9b8dc" fontFamily="var(--font-mono)">
                          {t.label}
                        </text>
                      )}
                    </g>
                  ))}
                  {selectedTopic && (
                    <line
                      x1={layout.nodes[selectedTopic.id].x}
                      x2={layout.nodes[selectedTopic.id].x}
                      y1={rulerY - 14}
                      y2={rulerY + 14}
                      stroke="#ffc857"
                      strokeWidth={3}
                      aria-hidden="true"
                      data-testid="selected-year-mark"
                    />
                  )}
                  <rect
                    x={0}
                    y={rulerY - 16}
                    width={W}
                    height={36}
                    fill="transparent"
                    style={{ cursor: "ew-resize", touchAction: "none" }}
                    data-testid="ruler-hit"
                    onPointerDown={onRulerDown}
                    onPointerMove={onRulerMove}
                    onPointerUp={onRulerUp}
                    onPointerCancel={onRulerUp}
                  />
                </g>

                {/* lanes */}
                {layout.lanes.map((l) => (
                  <line
                    key={l.key}
                    aria-hidden="true"
                    x1={0}
                    x2={W}
                    y1={l.top + l.height - 1}
                    y2={l.top + l.height - 1}
                    stroke={STRAND_BY_KEY[l.key].color}
                    strokeOpacity={hidden.has(l.key) ? 0.03 : 0.12}
                    strokeDasharray="2 6"
                  />
                ))}

                {/* edges */}
                <g aria-hidden="true">
                  {topics.flatMap((t) =>
                    t.prerequisites.map((p) => {
                      const a = layout.nodes[p];
                      const b = layout.nodes[t.id];
                      if (!a || !b || a.cluster || b.cluster || !visible(t) || !visible(byId[p])) return null;
                      if (collapsed.has(t.strand) || collapsed.has(byId[p].strand)) return null;
                      const hot = !selected && (active === t.id || active === p);
                      const chainUp = !!selected && (t.id === selected || up.has(t.id)) && up.has(p);
                      const chainDown = !!selected && (p === selected || down.has(p)) && down.has(t.id);
                      const cls = completed[p] && completed[t.id] ? "done" : completed[p] && t.status === "available" ? "ready" : "";
                      return (
                        <path
                          key={`${p}>${t.id}`}
                          d={edgePath(a, b)}
                          className={`edge ${cls} ${hot ? "hot" : ""} ${chainUp ? "chain-up" : ""} ${chainDown ? "chain-down" : ""}`}
                        />
                      );
                    }),
                  )}
                </g>

                {/* cluster bubbles (only when zoomed out) */}
                <g>
                  {layout.clusters.map((c) => {
                    const members = c.ids.filter((id) => visible(byId[id]));
                    if (!members.length) return null;
                    const label = `${members.length} topics, ${formatYear(c.from)} to ${formatYear(c.to)}. Activate to zoom in.`;
                    return (
                      <g
                        key={c.id}
                        role="button"
                        tabIndex={0}
                        aria-label={label}
                        data-cluster={c.id}
                        data-count={members.length}
                        className="map-node"
                        onClick={() => zoomIntoCluster(c.from, c.to)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            e.stopPropagation();
                            zoomIntoCluster(c.from, c.to);
                          }
                        }}
                      >
                        <circle cx={c.x} cy={c.y} r={18} fill="#132349" stroke="#8497c6" strokeWidth={2} strokeDasharray="3 3" />
                        <text x={c.x} y={c.y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#e9eefc" fontFamily="var(--font-mono)">
                          {members.length}
                        </text>
                        <text x={c.x} y={c.y + 31} textAnchor="middle" fontSize={9} fill="#a9b8dc" fontFamily="var(--font-mono)" style={{ paintOrder: "stroke", stroke: "#070d1c", strokeWidth: 3 }}>
                          {formatYear(c.from).replace(" CE", "")}–{formatYear(c.to).replace(" CE", "")}
                        </text>
                      </g>
                    );
                  })}
                </g>

                {/* nodes */}
                <g>
                  {topics.map((t) => {
                    const pos = layout.nodes[t.id];
                    if (!visible(t) || pos.cluster) return null;
                    const st = stateOf(t);
                    const color = STRAND_BY_KEY[t.strand].color;
                    if (collapsed.has(t.strand)) {
                      return <circle key={t.id} cx={pos.x} cy={pos.y} r={3} fill={st === "done" ? color : "#0b1530"} stroke={color} strokeWidth={1.2} aria-hidden="true" data-collapsed-dot={t.id} />;
                    }
                    const r = t.status === "available" ? 11 : 7;
                    const isSel = selected === t.id;
                    const isActive = active === t.id || focusId === t.id || isSel;
                    const label = `${t.title}, ${formatYear(t.year)}. ${
                      st === "done" ? "Completed." : st === "ready" ? "Lesson ready." : st === "locked" ? "Lesson ready, prerequisites not complete." : "Planned, lesson not written yet."
                    }`;
                    const chainCls = isSel ? "selected" : up.has(t.id) ? "chain-up" : down.has(t.id) ? "chain-down" : "";
                    return (
                      <Link
                        key={t.id}
                        href={`/topic/${t.id}`}
                        data-node={t.id}
                        data-state={st}
                        data-year={t.year}
                        data-x={pos.x.toFixed(2)}
                        aria-label={label}
                        aria-current={isSel ? "true" : undefined}
                        tabIndex={focusId === t.id ? 0 : -1}
                        className={`map-node ${related?.has(t.id) ? "related" : ""} ${chainCls}`}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                          e.preventDefault();
                          selectTopic(t.id, { scroll: false });
                        }}
                        onMouseEnter={() => setActive(t.id)}
                        onMouseLeave={() => setActive(null)}
                        onFocus={() => {
                          setFocusId(t.id);
                          setActive(t.id);
                        }}
                        onBlur={() => setActive(null)}
                        style={{ transformBox: "fill-box", transformOrigin: "center" }}
                      >
                        {isActive && <line x1={pos.x} x2={pos.x} y1={rulerY + 4} y2={pos.y - r} stroke="#ffc857" strokeOpacity={0.45} strokeDasharray="2 3" />}
                        <circle cx={pos.x} cy={pos.y} r={Math.max(r + 6, 14)} fill="transparent" />
                        <circle className="focus-ring" cx={pos.x} cy={pos.y} r={r + 6} />
                        {isSel && <circle cx={pos.x} cy={pos.y} r={r + 7} fill="none" stroke="#ffc857" strokeWidth={2.5} />}
                        {!isSel && up.has(t.id) && <circle cx={pos.x} cy={pos.y} r={r + 5} fill="none" stroke="#ffc857" strokeWidth={2} />}
                        {!isSel && down.has(t.id) && <circle cx={pos.x} cy={pos.y} r={r + 5} fill="none" stroke="#5ad1ff" strokeWidth={2} />}
                        {st === "ready" && <circle cx={pos.x} cy={pos.y} r={r + 4} fill="none" stroke="#ffc857" strokeOpacity={0.5} strokeWidth={1.5} />}
                        <circle
                          className="ring"
                          data-testid="node-dot"
                          cx={pos.x}
                          cy={pos.y}
                          r={r}
                          fill={st === "done" ? color : st === "planned" ? "#070d1c" : "#0b1530"}
                          stroke={color}
                          strokeWidth={st === "planned" ? 1.8 : 2.5}
                          strokeDasharray={st === "planned" ? "2.5 2.5" : undefined}
                          opacity={st === "planned" ? 0.95 : st === "locked" ? 0.85 : 1}
                        />
                        {st === "done" && <path d={`M${pos.x - 4.5} ${pos.y} l3.2 3.4 l5.8 -6.6`} fill="none" stroke="#070d1c" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />}
                        {st === "ready" && <circle cx={pos.x} cy={pos.y} r={3.2} fill="#ffc857" />}
                        {(pos.labelled || isActive) && (
                          <g>
                            <text
                              x={pos.x + r + 6}
                              y={pos.y - 1}
                              fontSize={11}
                              fill={st === "done" ? "#ffc857" : "#e9eefc"}
                              fontFamily="var(--font-mono)"
                              style={{ paintOrder: "stroke", stroke: "#070d1c", strokeWidth: 3 }}
                            >
                              {shortTitle(t.title)}
                            </text>
                            <text
                              x={pos.x + r + 6}
                              y={pos.y + 11}
                              fontSize={9.5}
                              fill="#a9b8dc"
                              fontFamily="var(--font-mono)"
                              style={{ paintOrder: "stroke", stroke: "#070d1c", strokeWidth: 3 }}
                            >
                              {formatYear(t.year)}
                            </text>
                          </g>
                        )}
                      </Link>
                    );
                  })}
                </g>

                {/* year cursor */}
                {cursorYear !== null && (
                  <g data-testid="cursor" data-year={cursorYear} data-x={scale.xOf(cursorYear).toFixed(2)}>
                    <line x1={scale.xOf(cursorYear)} x2={scale.xOf(cursorYear)} y1={rulerY} y2={H} stroke="#5ad1ff" strokeWidth={1.5} strokeDasharray="5 4" aria-hidden="true" />
                    <g
                      role="slider"
                      tabIndex={0}
                      aria-label="Year cursor"
                      aria-orientation="horizontal"
                      aria-valuemin={spanStart}
                      aria-valuemax={spanEnd}
                      aria-valuenow={cursorYear}
                      aria-valuetext={formatYear(cursorYear)}
                      onKeyDown={onCursorKey}
                      style={{ cursor: "ew-resize" }}
                    >
                      <rect x={scale.xOf(cursorYear) - 30} y={rulerY - 38} width={60} height={20} rx={3} fill="#5ad1ff" />
                      <text x={scale.xOf(cursorYear)} y={rulerY - 24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#06101f" fontFamily="var(--font-mono)">
                        {formatYear(cursorYear).replace(" CE", "").replace(" BCE", " BC")}
                      </text>
                      <path d={`M${scale.xOf(cursorYear) - 6} ${rulerY - 18} h12 l-6 9 z`} fill="#5ad1ff" />
                    </g>
                  </g>
                )}
              </svg>
            </div>
            {panel}
          </div>
        </section>
      )}

      {view === "map" && (
        <ul className="no-print mt-3 flex flex-wrap gap-x-6 gap-y-1.5 font-mono text-[0.7rem] text-dim" aria-label="Legend">
          <Legend kind="done" text="Completed" />
          <Legend kind="ready" text="Ready to learn" />
          <Legend kind="locked" text="Lesson, prerequisites open" />
          <Legend kind="planned" text="Planned (on the map)" />
        </ul>
      )}

      {/* ---------- VERTICAL TIMELINE (true-year spine) ---------- */}
      {view === "list" && (
        <div className="mx-auto max-w-2xl pb-24">
          <p className="no-print mb-3 font-mono text-[0.7rem] text-faint" role="status">
            Vertical timeline on the same true-year scale as the map: dots sit at their year on the spine, cards hang off to the right. Tap a card for its focus panel.
          </p>
          <VerticalTimeline
            topics={topics}
            visible={visible}
            stateOf={stateOf}
            selected={selected}
            up={up}
            down={down}
            onSelect={(id) => selectTopic(id, { scroll: false })}
            cursorYear={cursorYear}
          />
        </div>
      )}
      {view === "list" && panel}
    </div>
  );
}

/** Navigator: every topic drawn on the SAME time scale as the map, with a draggable viewport window. */
function Minimap({
  layout,
  topics,
  scroll,
  onSeek,
  completed,
}: {
  layout: ReturnType<typeof computeLayout>;
  topics: TopicMeta[];
  scroll: { left: number; width: number; client: number };
  onSeek: (x: number) => void;
  completed: Record<string, number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const down = useRef(false);
  const seek = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    onSeek(((clientX - r.left) / r.width) * layout.width);
  };
  const lanes = STRAND_META.length;
  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label="Map navigator. Drag, click or use the arrow keys to pan the map."
      aria-valuemin={0}
      aria-valuemax={Math.max(0, Math.round(scroll.width - scroll.client))}
      aria-valuenow={Math.round(scroll.left)}
      data-testid="minimap"
      className="relative mt-1 h-[26px] cursor-ew-resize touch-none overflow-hidden rounded border border-line bg-ink/70"
      onPointerDown={(e) => {
        down.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        seek(e.clientX);
      }}
      onPointerMove={(e) => down.current && seek(e.clientX)}
      onPointerUp={(e) => {
        down.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      onKeyDown={(e) => {
        const step = scroll.client * 0.4;
        if (e.key === "ArrowRight") onSeek(scroll.left + scroll.client / 2 + step);
        else if (e.key === "ArrowLeft") onSeek(scroll.left + scroll.client / 2 - step);
        else return;
        e.preventDefault();
      }}
    >
      <svg width="100%" height="26" viewBox={`0 0 ${layout.width} ${lanes * 3}`} preserveAspectRatio="none" aria-hidden="true">
        {layout.bands.map((b) => (
          <line key={b.key} x1={b.x0} x2={b.x0} y1={0} y2={lanes * 3} stroke="#31508f" strokeWidth={Math.max(1, layout.width / 900)} />
        ))}
        {topics.map((t) => {
          const n = layout.nodes[t.id];
          const lane = STRAND_META.findIndex((s) => s.key === t.strand);
          return (
            <rect
              key={t.id}
              x={n.x - layout.width / 1200}
              y={lane * 3 + 0.4}
              width={(layout.width / 1200) * 2}
              height={2.2}
              fill={STRAND_BY_KEY[t.strand].color}
              opacity={completed[t.id] ? 1 : t.status === "available" ? 0.9 : 0.5}
            />
          );
        })}
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 rounded border-2 border-cyan/80 bg-cyan/10"
        style={{ left: `${(scroll.left / (scroll.width || 1)) * 100}%`, width: `${(scroll.client / (scroll.width || 1)) * 100}%` }}
      />
    </div>
  );
}

function Legend({ kind, text }: { kind: "done" | "ready" | "locked" | "planned"; text: string }) {
  return (
    <li className="flex items-center gap-2">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle
          cx="10"
          cy="10"
          r={kind === "planned" ? 5 : 7}
          fill={kind === "done" ? "#5ad1ff" : "#0b1530"}
          stroke="#5ad1ff"
          strokeWidth={kind === "planned" ? 1.5 : 2.5}
          strokeDasharray={kind === "planned" ? "2.5 2.5" : undefined}
        />
        {kind === "ready" && <circle cx="10" cy="10" r="2.5" fill="#ffc857" />}
        {kind === "done" && <path d="M6.5 10l2.5 2.6 4.5-5" fill="none" stroke="#070d1c" strokeWidth="2" strokeLinecap="round" />}
      </svg>
      {text}
    </li>
  );
}
