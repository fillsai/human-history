/**
 * Small expression language for symbolic answers: + - * / ^, implicit multiplication (5g, 2(x+1), ab),
 * parentheses, unary minus, constants pi and e, and functions sqrt, abs, sin, cos, tan, ln, exp.
 * Used for grading (numeric equivalence) and for a live KaTeX preview.
 */

export type Node =
  | { t: "num"; v: number }
  | { t: "var"; name: string }
  | { t: "const"; name: "pi" | "e" }
  | { t: "neg"; a: Node }
  | { t: "bin"; op: "+" | "-" | "*" | "/" | "^"; a: Node; b: Node }
  | { t: "fn"; name: string; a: Node };

export class ParseError extends Error {}

const FUNCS = ["sqrt", "abs", "sin", "cos", "tan", "ln", "exp"] as const;

type Tok = { k: "num"; v: number } | { k: "id"; v: string } | { k: "op"; v: string };

function normalize(src: string): string {
  return src
    .replace(/[−–—]/g, "-")
    .replace(/[×·⋅]/g, "*")
    .replace(/÷/g, "/")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/π/g, "pi")
    .replace(/√/g, "sqrt")
    .replace(/\*\*/g, "^")
    .trim();
}

function tokenize(src: string, vars: Set<string>): Tok[] {
  const s = normalize(src);
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(c)) {
      const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
      if (!m) throw new ParseError("bad number");
      out.push({ k: "num", v: parseFloat(m[1]) });
      i += m[1].length;
      continue;
    }
    if (/[a-zA-Z]/.test(c)) {
      const rest = s.slice(i);
      const word = ["pi", ...FUNCS].find((w) => rest.startsWith(w) && !vars.has(w));
      if (word) {
        out.push({ k: "id", v: word });
        i += word.length;
      } else {
        out.push({ k: "id", v: c });
        i++;
      }
      continue;
    }
    if ("+-*/^()".includes(c)) {
      out.push({ k: "op", v: c });
      i++;
      continue;
    }
    throw new ParseError(`unexpected "${c}"`);
  }
  // Insert implicit multiplication.
  const withMul: Tok[] = [];
  for (let j = 0; j < out.length; j++) {
    const prev = withMul[withMul.length - 1];
    const cur = out[j];
    if (prev) {
      const prevEnds = prev.k === "num" || (prev.k === "id" && !(FUNCS as readonly string[]).includes(prev.v)) || (prev.k === "op" && prev.v === ")");
      const curStarts = cur.k === "num" || cur.k === "id" || (cur.k === "op" && cur.v === "(");
      if (prevEnds && curStarts) withMul.push({ k: "op", v: "*" });
    }
    withMul.push(cur);
  }
  return withMul;
}

export function parseExpr(src: string, variables: string[] = []): Node {
  if (!src.trim()) throw new ParseError("empty");
  const vars = new Set(variables);
  const toks = tokenize(src, vars);
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => peek()?.k === "op" && (peek() as { v: string }).v === v;

  function expr(): Node {
    let left = term();
    while (isOp("+") || isOp("-")) {
      const op = (toks[p++] as { v: "+" | "-" }).v;
      left = { t: "bin", op, a: left, b: term() };
    }
    return left;
  }
  function term(): Node {
    let left = unary();
    while (isOp("*") || isOp("/")) {
      const op = (toks[p++] as { v: "*" | "/" }).v;
      left = { t: "bin", op, a: left, b: unary() };
    }
    return left;
  }
  function unary(): Node {
    if (isOp("-")) {
      p++;
      return { t: "neg", a: unary() };
    }
    if (isOp("+")) {
      p++;
      return unary();
    }
    return power();
  }
  function power(): Node {
    const base = atom();
    if (isOp("^")) {
      p++;
      return { t: "bin", op: "^", a: base, b: unary() };
    }
    return base;
  }
  function atom(): Node {
    const t = toks[p++];
    if (!t) throw new ParseError("unexpected end");
    if (t.k === "num") return { t: "num", v: t.v };
    if (t.k === "op" && t.v === "(") {
      const e = expr();
      if (!isOp(")")) throw new ParseError("missing )");
      p++;
      return e;
    }
    if (t.k === "id") {
      if (t.v === "pi" && !vars.has("pi")) return { t: "const", name: "pi" };
      if ((FUNCS as readonly string[]).includes(t.v)) {
        const arg = isOp("(") ? atom() : power();
        return { t: "fn", name: t.v, a: arg };
      }
      if (t.v === "e" && !vars.has("e")) return { t: "const", name: "e" };
      return { t: "var", name: t.v };
    }
    throw new ParseError(`unexpected "${t.v}"`);
  }

  const tree = expr();
  if (p < toks.length) throw new ParseError("unexpected trailing input");
  return tree;
}

export function evaluate(n: Node, env: Record<string, number>): number {
  switch (n.t) {
    case "num":
      return n.v;
    case "var":
      if (!(n.name in env)) return NaN;
      return env[n.name];
    case "const":
      return n.name === "pi" ? Math.PI : Math.E;
    case "neg":
      return -evaluate(n.a, env);
    case "fn": {
      const x = evaluate(n.a, env);
      switch (n.name) {
        case "sqrt":
          return Math.sqrt(x);
        case "abs":
          return Math.abs(x);
        case "sin":
          return Math.sin(x);
        case "cos":
          return Math.cos(x);
        case "tan":
          return Math.tan(x);
        case "ln":
          return Math.log(x);
        default:
          return Math.exp(x);
      }
    }
    case "bin": {
      const a = evaluate(n.a, env);
      const b = evaluate(n.b, env);
      switch (n.op) {
        case "+":
          return a + b;
        case "-":
          return a - b;
        case "*":
          return a * b;
        case "/":
          return a / b;
        default:
          return Math.pow(a, b);
      }
    }
  }
}

export function variablesOf(n: Node, acc = new Set<string>()): Set<string> {
  if (n.t === "var") acc.add(n.name);
  else if (n.t === "neg" || n.t === "fn") variablesOf(n.a, acc);
  else if (n.t === "bin") {
    variablesOf(n.a, acc);
    variablesOf(n.b, acc);
  }
  return acc;
}

const PREC: Record<string, number> = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 4 };

/** LaTeX for the live preview under the input box. */
export function toTex(n: Node, parent = 0): string {
  switch (n.t) {
    case "num":
      return String(n.v);
    case "var":
      return n.name;
    case "const":
      return n.name === "pi" ? "\\pi " : "e";
    case "neg": {
      const s = `-${toTex(n.a, 3)}`;
      return parent > 1 ? `\\left(${s}\\right)` : s;
    }
    case "fn":
      return n.name === "sqrt" ? `\\sqrt{${toTex(n.a)}}` : `\\operatorname{${n.name}}\\left(${toTex(n.a)}\\right)`;
    case "bin": {
      const me = PREC[n.op];
      let s: string;
      if (n.op === "/") s = `\\frac{${toTex(n.a)}}{${toTex(n.b)}}`;
      else if (n.op === "^") s = `${toTex(n.a, 5)}^{${toTex(n.b)}}`;
      else if (n.op === "*") {
        const l = toTex(n.a, me);
        const r = toTex(n.b, me + 1);
        const needsDot = n.b.t === "num";
        s = needsDot ? `${l}\\cdot ${r}` : `${l}${r}`;
      } else s = `${toTex(n.a, me)} ${n.op} ${toTex(n.b, me + 1)}`;
      const wrap = n.op === "/" ? false : parent > me && !(n.op === "^" && parent === 0);
      return wrap ? `\\left(${s}\\right)` : s;
    }
  }
}
