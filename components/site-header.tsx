import Link from "next/link";

const links = [
  { href: "/", label: "Timeline" },
  { href: "/sources", label: "Sources" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-white/10 bg-[#0b0a09]/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="font-serif text-lg tracking-tight text-[#f3efe8]">
          A Timeline of Humanity
        </Link>
        <nav className="flex gap-4 text-sm text-[#c9b59a]">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#f3efe8]">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}