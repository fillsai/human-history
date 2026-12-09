export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
      <h1 className="font-serif text-4xl text-[#f3efe8]">About this timeline</h1>
      <div className="mt-6 space-y-4 text-[#d4cbbd]">
        <p>
          Years use the astronomical system: year 0 is 1&nbsp;BCE, so the axis is invertible and
          there is no missing year 0. “Years ago” counts from 2026 on this site.
        </p>
        <p>
          The overview is piecewise linear, not logarithmic. Six spans share the width so both deep
          time and the last five centuries stay readable. Eight-pixel breaks between spans are
          visual only — they do not represent time.
        </p>
        <p>
          Evolution dates follow the Smithsonian Human Origins Program and ASU Becoming Human where
          possible, often as ranges when sources disagree. Fossil evidence clusters in Africa; that
          reflects where specimens are found, not a quota for geographic coverage.
        </p>
        <p>
          Clicking the overview sets the moment under your pointer — not the nearest event. The
          panel lists events whose spans contain that year, or the nearest events when none do.
        </p>
      </div>
    </article>
  );
}