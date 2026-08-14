import katex from "katex";

const KATEX_OPTS = {
  throwOnError: false,
  output: "html" as const,
  strict: "ignore" as const,
};

export function tex(src: string, display = false): string {
  return katex.renderToString(src, { ...KATEX_OPTS, displayMode: display });
}

export function texDisplay(src: string): string {
  return tex(src, true);
}

/** Standard piecewise cases: `[expr, condition]` rows. */
export function casesTex(rows: [string, string][]): string {
  return `\\begin{cases}${rows.map(([expr, cond]) => `${expr} & ${cond}`).join(" \\\\ ")}\\end{cases}`;
}

/** Display-math piecewise prompt: the cases block, then a one-line question. */
export function piecewisePrompt(name: string, rows: [string, string][], question: string): string {
  return `$$${name}=${casesTex(rows)}$$\n${question}`;
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Tidy a detected fragment so KaTeX treats log/ln as operators. */
export function tidyTex(src: string): string {
  return src
    .replace(/−/g, "-")
    .replace(/\blog\b/g, "\\log")
    .replace(/\bln\b/g, "\\ln");
}

const SCRIPT = String.raw`(?:\^(?:\{[^}]+\}|[A-Za-z0-9+\-\\]+)|_(?:\{[^}]+\}|[A-Za-z0-9+\-\\]+))`;
const BASE = String.raw`(?:\\[a-zA-Z]+|[A-Za-z][A-Za-z0-9]*|[0-9]+[A-Za-z]*|[0-9]+)`;
const PAREN = String.raw`\([^()]{1,48}\)`;
const AUTO_TEX = new RegExp(
  String.raw`(?<![\w\\])((?:${PAREN}|${BASE})${SCRIPT}+)`,
  "g",
);

/** Render leftover TeX fragments such as e^{kt}, b^x, a_n, (a^m)^n. */
export function autoTex(plain: string): string {
  if (!plain) return "";
  const out: string[] = [];
  let last = 0;
  AUTO_TEX.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = AUTO_TEX.exec(plain))) {
    out.push(escapeHtml(plain.slice(last, m.index)));
    out.push(tex(tidyTex(m[1]!), false));
    last = m.index + m[0].length;
  }
  out.push(escapeHtml(plain.slice(last)));
  return out.join("");
}

/**
 * Render companion prose: $$display$$, $inline$, then auto-TeX leftovers.
 * Plain text is HTML-escaped.
 */
/** Strip math delimiters for titles, meta descriptions, and search. */
export function plainText(src: string): string {
  return src.replace(/\$\$?/g, "").replace(/\s+/g, " ").trim();
}

export function renderProse(src: string): string {
  if (!src) return "";
  const parts: string[] = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    parts.push(autoTex(src.slice(last, m.index)));
    if (m[1] != null) parts.push(tex(m[1], true));
    else parts.push(tex(m[2]!, false));
    last = m.index + m[0].length;
  }
  parts.push(autoTex(src.slice(last)));
  return parts.join("");
}
