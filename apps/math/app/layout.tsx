import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Source_Serif_4 } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { CommandPalette } from "@/components/CommandPalette";
import { SiteHeader } from "@/components/SiteHeader";
import { AVAILABLE, TOPICS } from "@/content";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], weight: ["400", "600", "700"] });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], style: ["normal", "italic"] });
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: { default: "Mathema: the chronology of mathematics", template: "%s · Mathema" },
  description:
    "Learn mathematics in the order humanity discovered it. A number line of time, a dependency map that fills in as you learn, lessons, practice and cheat sheets from counting to modern mathematics.",
};

export const viewport: Viewport = { themeColor: "#070d1c", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable} antialiased`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader availableIds={AVAILABLE.map((t) => t.id)} total={TOPICS.length} />
        <CommandPalette />
        <main id="main">{children}</main>
        <footer className="no-print mx-auto mt-24 max-w-6xl border-t border-dashed border-line px-5 py-8 text-sm text-faint">
          <p className="label">Mathema · the chronology of mathematics</p>
          <p className="mt-2 max-w-xl">
            Progress is stored only in this browser. Dates are approximate; credit for ancient results is traditional and
            often shared.
          </p>
          <p className="mt-2 max-w-xl">Textbook library: hosted PDFs open with a passcode, every book links to its official source.</p>
        </footer>
      </body>
    </html>
  );
}
