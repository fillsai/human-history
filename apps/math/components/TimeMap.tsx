"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ERAS, STRAND_BY_KEY, STRAND_META, DIFFICULTY_LABEL, formatYear } from "@/content/meta";
import { computeLayout, edgePath, LAYOUT } from "@/lib/layout";
import type { TopicMeta } from "@/lib/meta";
import type { Strand } from "@/lib/schema";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { isUnlocked, progress, useProgress } from "@/lib/store";

function wrapLabel(title: string): string[] {
  const words = title.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 14 && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  if (lines.length > 2) {
    const rest = lines.slice(1).join(" ");
    return [lines[0], rest.length > 15 ? rest.slice(0, 14) + "…" : rest];
  }
  return lines;
}


export function TimeMap({ topics }: { topics: TopicMeta[] }) {
  const { completed, prefs } = useProgress();
  const byId = useMemo(() => Object.fromEntries(topics.map((t) => [t.id, t])), [topics]);
  const layout = useMemo(() => computeLayout(topics), [topics]);
  const dependents = useMemo(() => {
    const m: Record<string, string[]> = {};
    for (const t of topics) for (const p of t.prerequisites) (m[p] ??= []).push(t.id);
    return m;
  }, [topics]);

  const [view, setViewState] = useState<"map" | "list">("map");
  const [hidden, setHidden] = useState<Set<Strand>>(new Set());
  const [lessonsOnly, setLessonsOnly] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [active, setActive] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string>("tally-counting");
  const [scroll, setScroll] = useState({ left: 0, width: 1, client: 1 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Remember the preferred view; small screens default to the list.
  useEffect(() => {
    const preferred = prefs.view ?? (window.matchMedia("(max-width: 800px)").matches ? "list" : "map");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setViewState(preferred);
  }, [prefs.view]);
  const setView = (v: "map" | "list") => {
    setViewState(v);
    progress.setView(v);
  };

  const visible = useCallback(
    (t: TopicMeta) => !hidden.has(t.strand) && (!lessonsOnly || t.status === "available"),
    [hidden, lessonsOnly],
  );

  const stateOf = useCallback(
    (t: TopicMeta): "done" | "ready" | "locked" | "planned" => {
      if (t.status === "planned") return "planned";
      if (completed[t.id]) return "done";
      return isUnlocked(t.prerequisites, completed) ? "ready" : "locked";
    },
    [completed],
  );

  const nextUp = useMemo(
    () => topics.find((t) => t.status === "available" && !completed[t.id] && isUnlocked(t.prerequisites, completed)),
    [topics, completed],
  );

  // ----- Intro animation (respects reduced motion) -----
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

  // ----- Scroll sync for the number-line navigator -----
  const syncScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setScroll({ left: el.scrollLeft, width: el.scrollWidth, client: el.clientWidth });
  }, []);
  useEffect(() => {
    syncScroll();
    window.addEventListener("resize", syncScroll);
    return () => window.removeEventListener("resize", syncScroll);
  }, [syncScroll, view, zoom]);

  const jumpTo = (x: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: Math.max(0, x * zoom - 20), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  // ----- Which era is centred in view -----
  const centerX = (scroll.left + scroll.client / 2) / zoom;
  const currentBand = layout.bands.find((b) => centerX >= b.x0 && centerX < b.x1) ?? layout.bands[0];

  // ----- Related set for highlighting -----
  const related = useMemo(() => {
    if (!active) return null;
    const s = new Set<string>([active]);
    for (const p of byId[active]?.prerequisites ?? []) s.add(p);
    for (const d of dependents[active] ?? []) s.add(d);
    return s;
  }, [active, byId, dependents]);

  // ----- Keyboard navigation (roving tabindex) -----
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
    const cur = layout.nodes[focusId];
    if (!cur) return;
    const vis = ordered.filter(visible);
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

  const frontierX = useMemo(() => {
    let m = 0;
    for (const t of topics) if (completed[t.id]) m = Math.max(m, layout.nodes[t.id].x);
    return m;
  }, [topics, completed, layout]);

  const activeTopic = active ? byId[active] : undefined;
  const W = layout.width;
  const H = layout.height;

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-[1500px] px-3 sm:px-5">
      {/* ---------- Toolbar ---------- */}
      <div className="no-print mb-3 flex flex-wrap items-center gap-2" role="toolbar" aria-label="Map controls">
        <div className="flex overflow-hidden rounded border border-line" role="group" aria-label="View">
          <button type="button" className="btn rounded-none border-0" aria-pressed={view === "map"} onClick={() => setView("map")}>
            Map
          </button>
          <button type="button" className="btn rounded-none border-0" aria-pressed={view === "list"} onClick={() => setView("list")}>
            List
          </button>
        </div>
        <button type="button" className="btn" aria-pressed={lessonsOnly} onClick={() => setLessonsOnly((v) => !v)}>
          Lessons ready
        </button>
        {view === "map" && (
          <div className="flex items-center gap-1" role="group" aria-label="Zoom">
            <button type="button" className="btn" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.15).toFixed(2)))}>
              −
            </button>
            <span className="w-12 text-center font-mono text-xs text-dim" aria-live="polite">
              {Math.round(zoom * 100)}%
            </span>
            <button type="button" className="btn" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}>
              +
            </button>
          </div>
        )}
        {nextUp && (
          <Link href={`/topic/${nextUp.id}`} className="btn btn-primary ml-auto" data-testid="next-up">
            Next up: {nextUp.title} →
          </Link>
        )}
      </div>

      <div className="no-print mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter by branch of mathematics">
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
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 bg-amber/80"
                    style={{ height: 4, width: `${pct}%` }}
                  />
                  <span className="block truncate font-display text-[0.72rem] font-semibold leading-tight text-chalk">{era.name}</span>
                  <span className="block truncate font-mono text-[0.62rem] text-faint">{formatYear(era.start)}</span>
                  <span className="block truncate font-mono text-[0.62rem] text-dim">
                    {doneN}/{inEra.length} lessons
                  </span>
                </button>
              );
            })}
            {/* viewport window */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 rounded border-2 border-cyan/80 bg-cyan/10"
              style={{ left: `${(scroll.left / (scroll.width || 1)) * 100}%`, width: `${(scroll.client / (scroll.width || 1)) * 100}%` }}
            />
          </div>
          <p className="mt-1 font-mono text-[0.68rem] text-faint" role="status">
            Viewing {currentBand.name}: {formatYear(currentBand.start)} to {formatYear(currentBand.end)}. Eras are stretched to fit their discoveries,
            so time is not to scale.
          </p>
        </nav>
      )}

      {view === "map" && (
        <div className="no-print mb-3">
          <div className="card min-h-[104px] p-3.5" aria-live="polite" data-testid="preview">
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
                Hover, tap or focus a topic to preview it. Use the arrow keys to move along time (left and right) or between branches (up and
                down), and press Enter to open a topic. Amber lines show what you have already connected.
              </p>
            )}
          </div>
        </div>
      )}

      {/* ---------- MAP ---------- */}
      {view === "map" && (
        <section aria-label="Dependency map of mathematics, in chronological order" className="card overflow-hidden">
          <div className="flex">
            <div
              className="sticky left-0 z-10 w-[84px] shrink-0 border-r border-line bg-ink/95 sm:w-[112px]"
              style={{ height: H * zoom }}
              aria-hidden="true"
            >
              {STRAND_META.map((s, i) => (
                <div
                  key={s.key}
                  className="absolute left-0 flex w-full items-center gap-1.5 px-2"
                  style={{ top: (LAYOUT.top + i * LAYOUT.laneH) * zoom, height: LAYOUT.laneH * zoom, opacity: hidden.has(s.key) ? 0.3 : 1 }}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.color }} />
                  <span className="font-mono text-[0.62rem] uppercase leading-tight tracking-wider text-dim sm:text-[0.68rem]">{s.short}</span>
                </div>
              ))}
            </div>
            <div ref={scrollRef} className="map-scroll relative grow" onScroll={syncScroll} data-testid="map-scroll">
              <svg
                width={W * zoom}
                height={H * zoom}
                viewBox={`0 0 ${W} ${H}`}
                role="group"
                aria-label="Topics. Use the arrow keys to move between topics and Enter to open one."
                onKeyDown={onKey}
                className={related ? "map-dim" : undefined}
                data-testid="map-svg"
              >
                {/* era bands */}
                {layout.bands.map((b, i) => (
                  <g key={b.key} aria-hidden="true">
                    <rect x={b.x0} y={0} width={b.x1 - b.x0} height={H} fill={i % 2 ? "rgba(36,58,107,0.10)" : "rgba(0,0,0,0)"} />
                    <line x1={b.x0} x2={b.x0} y1={0} y2={H} stroke="#243a6b" strokeDasharray="4 5" />
                    <text x={b.x0 + 12} y={24} fill="#e9eefc" fontSize={15} fontFamily="var(--font-display)" fontWeight={600}>
                      {b.name}
                    </text>
                    <text x={b.x0 + 12} y={42} fill="#8497c6" fontSize={11} fontFamily="var(--font-mono)">
                      {formatYear(b.start)} → {formatYear(b.end)}
                    </text>
                  </g>
                ))}
                {/* ruler baseline + frontier of your knowledge */}
                <g aria-hidden="true">
                  <line x1={0} x2={W} y1={58} y2={58} stroke="#31508f" strokeWidth={2} />
                  {layout.bands.flatMap((b) =>
                    [0, 0.25, 0.5, 0.75].map((f) => (
                      <line key={`${b.key}${f}`} x1={b.x0 + f * (b.x1 - b.x0)} x2={b.x0 + f * (b.x1 - b.x0)} y1={f === 0 ? 50 : 54} y2={62} stroke="#31508f" />
                    )),
                  )}
                  <line x1={0} x2={frontierX} y1={58} y2={58} stroke="#ffc857" strokeWidth={3} data-testid="frontier" />
                </g>
                {/* lanes */}
                {layout.lanes.map((l) => (
                  <line
                    key={l.key}
                    aria-hidden="true"
                    x1={0}
                    x2={W}
                    y1={l.y}
                    y2={l.y}
                    stroke={STRAND_BY_KEY[l.key].color}
                    strokeOpacity={hidden.has(l.key) ? 0.03 : 0.1}
                    strokeDasharray="2 6"
                  />
                ))}
                {/* edges */}
                <g aria-hidden="true">
                  {topics.flatMap((t) =>
                    t.prerequisites.map((p) => {
                      const a = layout.nodes[p];
                      const b = layout.nodes[t.id];
                      if (!a || !b || !visible(t) || !visible(byId[p])) return null;
                      const hot = active === t.id || active === p;
                      const cls = completed[p] && completed[t.id] ? "done" : completed[p] && t.status === "available" ? "ready" : "";
                      return <path key={`${p}>${t.id}`} d={edgePath(a, b)} className={`edge ${cls} ${hot ? "hot" : ""}`} />;
                    }),
                  )}
                </g>
                {/* nodes */}
                <g>
                  {topics.map((t) => {
                    if (!visible(t)) return null;
                    const pos = layout.nodes[t.id];
                    const st = stateOf(t);
                    const color = STRAND_BY_KEY[t.strand].color;
                    const r = t.status === "available" ? 11 : 7;
                    const lines = t.status === "available" ? wrapLabel(t.title) : [];
                    const label = `${t.title}, ${formatYear(t.year)}. ${
                      st === "done" ? "Completed." : st === "ready" ? "Lesson ready." : st === "locked" ? "Lesson ready, prerequisites not complete." : "Planned, lesson not written yet."
                    }`;
                    return (
                      <Link
                        key={t.id}
                        href={`/topic/${t.id}`}
                        data-node={t.id}
                        data-state={st}
                        aria-label={label}
                        tabIndex={focusId === t.id ? 0 : -1}
                        className={`map-node ${related?.has(t.id) ? "related" : ""}`}
                        onMouseEnter={() => setActive(t.id)}
                        onMouseLeave={() => setActive(null)}
                        onFocus={() => {
                          setFocusId(t.id);
                          setActive(t.id);
                        }}
                        onBlur={() => setActive(null)}
                        style={{ transformBox: "fill-box", transformOrigin: "center" }}
                      >
                        {/* generous hit area */}
                        <circle cx={pos.x} cy={pos.y} r={Math.max(r + 8, 16)} fill="transparent" />
                        <circle className="focus-ring" cx={pos.x} cy={pos.y} r={r + 6} />
                        {st === "ready" && <circle cx={pos.x} cy={pos.y} r={r + 4} fill="none" stroke="#ffc857" strokeOpacity={0.5} strokeWidth={1.5} />}
                        <circle
                          className="ring"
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
                        {lines.map((ln, i) => (
                          <text
                            key={i}
                            x={pos.x}
                            y={pos.y + 25 + i * 12}
                            textAnchor="middle"
                            fontSize={10.5}
                            fill={st === "done" ? "#ffc857" : "#e9eefc"}
                            fontFamily="var(--font-mono)"
                            style={{ paintOrder: "stroke", stroke: "#070d1c", strokeWidth: 3 }}
                          >
                            {ln}
                          </text>
                        ))}
                        {t.status === "available" && (
                          <text
                            x={pos.x}
                            y={pos.y - 17}
                            textAnchor="middle"
                            fontSize={9.5}
                            fill="#8497c6"
                            fontFamily="var(--font-mono)"
                            style={{ paintOrder: "stroke", stroke: "#070d1c", strokeWidth: 3 }}
                          >
                            {formatYear(t.year)}
                          </text>
                        )}
                      </Link>
                    );
                  })}
                </g>
              </svg>
            </div>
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

      {/* ---------- LIST ---------- */}
      {view === "list" && (
        <div className="space-y-8" data-testid="topic-list">
          {ERAS.map((era) => {
            const items = topics.filter((t) => t.era === era.key && visible(t)).sort((a, b) => a.year - b.year);
            if (!items.length) return null;
            return (
              <section key={era.key} aria-labelledby={`era-${era.key}`}>
                <div className="mb-2 flex flex-wrap items-baseline gap-x-4">
                  <h2 id={`era-${era.key}`} className="font-display text-2xl font-semibold">
                    {era.name}
                  </h2>
                  <span className="font-mono text-xs text-faint">
                    {formatYear(era.start)} → {formatYear(era.end)}
                  </span>
                </div>
                <p className="mb-3 max-w-3xl text-dim">{era.blurb}</p>
                <ol className="card divide-y divide-line/60">
                  {items.map((t) => {
                    const st = stateOf(t);
                    return (
                      <li key={t.id}>
                        <Link href={`/topic/${t.id}`} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-2.5 hover:bg-panel2">
                          <span
                            aria-hidden="true"
                            className="grid h-5 w-5 place-items-center rounded-full border-2 text-[0.65rem] text-ink"
                            style={{
                              borderColor: STRAND_BY_KEY[t.strand].color,
                              background: st === "done" ? STRAND_BY_KEY[t.strand].color : "transparent",
                              borderStyle: st === "planned" ? "dashed" : "solid",
                            }}
                          >
                            {st === "done" ? "✓" : ""}
                          </span>
                          <span>
                            <span className="font-display font-semibold">{t.title}</span>
                            <span className="ml-2 font-mono text-[0.72rem] text-faint">
                              {formatYear(t.year)} · {STRAND_BY_KEY[t.strand].short}
                            </span>
                            <span className="block text-sm text-dim">{t.summary}</span>
                          </span>
                          <span className="font-mono text-[0.7rem] text-dim">
                            {st === "planned" ? "planned" : st === "done" ? "complete" : st === "ready" ? "ready" : "lesson"}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}
        </div>
      )}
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
