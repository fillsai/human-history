import Link from "next/link";
import type { Explain } from "@/lib/schema";
import { renderInline } from "@/lib/md";

export interface UnlockLink {
  id: string;
  title: string;
}

const Block = ({ title, text }: { title: string; text: string }) => (
  <div className="mt-4">
    <h3>{title}</h3>
    <p className="text-dim" dangerouslySetInnerHTML={{ __html: renderInline(text) }} />
  </div>
);

/** The plain-language explainer: shown on every topic page, above the lesson, and on planned topics. */
export function Explainer({ explain, unlocks }: { explain: Explain; unlocks: UnlockLink[] }) {
  return (
    <section className="explainer" aria-labelledby="explainer-h" data-testid="explainer">
      <h2 id="explainer-h" className="font-display text-2xl font-bold">
        In simple words
      </h2>
      <p className="mt-2 text-[1.08rem] leading-relaxed text-chalk" data-testid="explainer-simple" dangerouslySetInnerHTML={{ __html: renderInline(explain.inSimpleWords) }} />
      <Block title="Think of it like this" text={explain.analogy} />
      <Block title="Why people needed it" text={explain.whyItMattered} />
      <Block title="Easy to get wrong" text={explain.commonConfusion} />
      <Block title="Try it in 30 seconds" text={explain.tryIt} />
      {unlocks.length > 0 && (
        <div className="mt-4">
          <h3>What it opens up</h3>
          <ul className="mt-1 flex flex-wrap gap-2" data-testid="explainer-unlocks">
            {unlocks.map((u) => (
              <li key={u.id}>
                <Link href={`/topic/${u.id}`} className="chip">
                  {u.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
