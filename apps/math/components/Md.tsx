"use client";

import { useMemo } from "react";
import { renderInline, renderMd } from "@/lib/md";

/** Renders trusted authored markdown + KaTeX. Block by default; `inline` for options and hints. */
export function Md({ src, inline = false, className }: { src: string; inline?: boolean; className?: string }) {
  const html = useMemo(() => (inline ? renderInline(src) : renderMd(src)), [src, inline]);
  if (inline) return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
