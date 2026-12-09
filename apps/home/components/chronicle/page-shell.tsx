import Link from "next/link";

export function PageShell({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-svh bg-[#05060a] text-white">
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-4 md:px-8">
        <Link
          href="/"
          className="rounded-full border border-white/10 bg-black/50 px-4 py-2 font-serif text-sm backdrop-blur-xl"
        >
          ← Humanity<span className="text-[#e9a24f]">.</span>
        </Link>
        <nav className="flex gap-1 rounded-full border border-white/10 bg-black/50 p-1 text-sm text-white/80 backdrop-blur-xl">
          <Link href="/sources" className="rounded-full px-3 py-1.5 hover:bg-white/10">
            Sources
          </Link>
          <Link href="/about" className="rounded-full px-3 py-1.5 hover:bg-white/10">
            About
          </Link>
        </nav>
      </header>
      <article className="mx-auto max-w-4xl px-5 pb-32 pt-16 md:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-[#e9a24f]">{kicker}</p>
        <h1 className="mt-4 font-serif text-5xl font-light leading-[1.02] tracking-[-0.03em] md:text-7xl">
          {title}
        </h1>
        <div className="mt-12">{children}</div>
      </article>
    </div>
  );
}
