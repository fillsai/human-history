import Link from "next/link";
import { AVAILABLE, TOPICS } from "@/content";
import { toMeta } from "@/lib/meta";
import { Journey } from "@/components/Journey";

export default function Home() {
  const metas = TOPICS.map(toMeta);
  return (
    <>
      <section className="mx-auto max-w-[1500px] px-5 pb-6 pt-10 sm:pt-14">
        <p className="label">The chronology of mathematics</p>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
          Learn mathematics <span className="text-amber">in the order</span> it was discovered.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-dim">
          From notches on a bone to the Poincaré conjecture. Every topic sits on one number line of time, linked to the ideas it needs. Finish a lesson and
          the map fills in. Follow history one step at a time, explore the whole map, or jump straight to a branch.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href="/topic/tally-counting" className="btn btn-primary" data-testid="start">
            Start at the beginning →
          </Link>
          <span className="font-mono text-xs text-faint">
            {AVAILABLE.length} lessons ready · {TOPICS.length - AVAILABLE.length} planned · {TOPICS.length} topics on the map
          </span>
        </div>
      </section>
      <Journey topics={metas} />
      <section className="mx-auto mt-14 grid max-w-[1500px] gap-4 px-5 md:grid-cols-3" aria-label="How Mathema works">
        {[
          ["Chronology first", "The horizontal axis is time. You meet an idea when humanity did, so every definition arrives with the problem that caused it."],
          ["Dependencies you can see", "Lines connect each topic to the ideas it builds on. Complete a lesson and its lines and node turn to ink."],
          ["Practice every topic", "Each lesson ships with worked problems, hints and a one-page cheat sheet. Everything is saved only on your device."],
        ].map(([h, p]) => (
          <div key={h} className="card p-5">
            <h2 className="font-display text-xl font-semibold">{h}</h2>
            <p className="mt-2 text-dim">{p}</p>
          </div>
        ))}
      </section>
    </>
  );
}
