import katex from "katex";

/**
 * Tiny, dependency-free markdown + KaTeX renderer for lesson content.
 * Supports: ## / ### headings, paragraphs, - lists, 1. lists, > quotes (with **Label.** callouts),
 * pipe tables, ":::detailed ... :::" blocks (hidden in Simple mode), "question ||| answer" quick-check items,
 * a "> **In simple words.**" summary box, $inline$ and $$display$$ math, **bold**, *italic*, [text](url), and raw <svg>/<figure> blocks.
 * Content is authored in this repo (trusted), so raw SVG blocks are passed through unchanged.
 */

export function renderMath(tex: string, display: boolean): string {
  return katex.renderToString(tex, {
    displayMode: display,
    throwOnError: true,
    strict: "ignore",
    output: "htmlAndMathml",
    trust: false,
  });
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const MATH_TOKEN = "\u0000M";

/** Inline formatting. Math is lifted out first so its contents are never touched. */
export function renderInline(src: string): string {
  const stash: string[] = [];
  let s = src.replace(/\\\$/g, "\u0001"); // literal dollar
  s = s.replace(/\$([^$]+?)\$/g, (_, tex: string) => {
    stash.push(renderMath(tex.trim(), false));
    return `${MATH_TOKEN}${stash.length - 1}\u0000`;
  });
  s = escapeHtml(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
  s = s.replace(new RegExp(`${MATH_TOKEN}(\\d+)\\u0000`, "g"), (_, i: string) => stash[Number(i)]);
  return s.replace(/\u0001/g, "$");
}

function renderTable(rows: string[]): string {
  const cells = (r: string) =>
    r
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim());
  const head = cells(rows[0]);
  const body = rows.slice(2).map(cells);
  const th = head
    .map((c) => {
      if (!c.trim()) return '<th scope="col"><span class="sr-only">Row</span></th>';
      // A header that is only math has no text for assistive technology: give it a readable name.
      const mathOnly = /^\$[^$]+\$$/.test(c.trim());
      const label = mathOnly ? c.replace(/\$/g, "").replace(/\\([a-zA-Z]+)/g, "$1 ").replace(/[{}\\]/g, "").trim() : "";
      return `<th scope="col">${label ? `<span class="sr-only">${escapeHtml(label)} </span>` : ""}${renderInline(c)}</th>`;
    })
    .join("");
  const tb = body.map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`).join("");
  return `<div class="md-table"><table><thead><tr>${th}</tr></thead><tbody>${tb}</tbody></table></div>`;
}

export function renderMd(src: string): string {
  const lines = src.replace(/\r\n/g, "\n").trim().split("\n");
  const out: string[] = [];
  let i = 0;
  const isBlank = (l: string) => l.trim() === "";
  const isSpecial = (l: string) =>
    /^(#{2,3} |- |\d+\. |> |\||:::)/.test(l) || l.startsWith("$$") || l.startsWith("<svg") || l.startsWith("<figure");

  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) {
      i++;
      continue;
    }
    // display math
    if (line.startsWith("$$")) {
      let buf = line.slice(2);
      if (buf.includes("$$")) {
        out.push(`<div class="md-display" tabindex="0">${renderMath(buf.slice(0, buf.indexOf("$$")).trim(), true)}</div>`);
        i++;
        continue;
      }
      i++;
      while (i < lines.length && !lines[i].includes("$$")) buf += "\n" + lines[i++];
      buf += "\n" + (lines[i] ?? "").split("$$")[0];
      i++;
      out.push(`<div class="md-display" tabindex="0">${renderMath(buf.trim(), true)}</div>`);
      continue;
    }
    // raw svg / figure
    if (line.startsWith("<svg") || line.startsWith("<figure")) {
      const close = line.startsWith("<svg") ? "</svg>" : "</figure>";
      const buf: string[] = [];
      while (i < lines.length) {
        buf.push(lines[i]);
        if (lines[i].includes(close)) break;
        i++;
      }
      i++;
      out.push(buf.join("\n"));
      continue;
    }
    const h = /^(#{2,3}) (.*)$/.exec(line);
    if (h) {
      const level = h[1].length;
      const text = h[2];
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      out.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      out.push(renderTable(rows));
      continue;
    }
    if (line.trim() === ":::detailed") {
      const buf: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") buf.push(lines[i++]);
      i++;
      out.push(`<div class="detailed-only" data-detailed="true">${renderMd(buf.join("\n"))}</div>`);
      continue;
    }
    if (line.startsWith("> ")) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) buf.push(lines[i++].slice(2));
      const simple = /^\*\*In simple words\.?\*\*/.test(buf[0] ?? "");
      out.push(`<blockquote${simple ? ' class="simple-box" data-simple-box="true"' : ""}>${renderMd(buf.join("\n"))}</blockquote>`);
      continue;
    }
    if (/^- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i])) items.push(lines[i++].slice(2));
      out.push(`<ul>${items.map((t) => `<li>${renderInline(t)}</li>`).join("")}</ul>`);
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ""));
      // "question ||| answer" items become a question with a reveal-able answer (Quick check).
      const li = (t: string) => {
        const [q, ...rest] = t.split(" ||| ");
        if (rest.length === 0) return `<li>${renderInline(t)}</li>`;
        return `<li>${renderInline(q)}<details class="check-answer"><summary>Show answer</summary><p>${renderInline(rest.join(" ||| "))}</p></details></li>`;
      };
      out.push(`<ol>${items.map(li).join("")}</ol>`);
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && !isBlank(lines[i]) && !(para.length > 0 && isSpecial(lines[i]))) para.push(lines[i++]);
    out.push(`<p>${renderInline(para.join(" "))}</p>`);
  }
  return out.join("\n");
}

/** Extract headings for a table of contents. */
export function headingsOf(src: string): { id: string; text: string }[] {
  return src
    .split("\n")
    .map((l) => /^## (.*)$/.exec(l))
    .filter((m): m is RegExpExecArray => !!m)
    .map((m) => ({ text: m[1], id: m[1].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }));
}
