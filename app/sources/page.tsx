import type { Metadata } from "next";
import { PageShell } from "@/components/chronicle/page-shell";
import { chronological, ERA_BY_KEY } from "@/lib/chronicle";

export const metadata: Metadata = { title: "Sources · A Timeline of Humanity" };

export default function SourcesPage() {
  return (
    <PageShell kicker="Evidence" title="Sources & credits">
      <p className="max-w-2xl text-lg text-white/70">
        Every moment links to at least one source. Photographs come from Wikimedia Commons and
        carry their own licences; artwork marked “generated” was made for this project.
      </p>
      <div className="mt-14 space-y-10">
        {chronological.map((e) => (
          <section key={e.id} id={e.id} className="grid gap-5 border-t border-white/10 pt-8 md:grid-cols-[180px_1fr]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={e.image.src}
              alt={e.image.alt}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em]" style={{ color: ERA_BY_KEY[e.era].accent }}>
                {ERA_BY_KEY[e.era].label}
              </p>
              <h2 className="mt-1 font-serif text-2xl">{e.title}</h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                {e.sources.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#f4d9a8] underline-offset-2 hover:underline"
                    >
                      {s.title}
                    </a>{" "}
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">
                      {s.kind}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-white/45">
                Image:{" "}
                {e.image.sourceUrl ? (
                  <a href={e.image.sourceUrl} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
                    {e.image.credit}
                  </a>
                ) : (
                  e.image.credit
                )}
              </p>
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
