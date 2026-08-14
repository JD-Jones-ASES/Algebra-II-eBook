/** Exact-ish grading helpers for Algebra II companion drills. */

export function gcd(a: number, b: number): number {
  a = Math.abs(Math.trunc(a));
  b = Math.abs(Math.trunc(b));
  while (b) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a || 1;
}

export function reduce(n: number, d: number): { n: number; d: number } {
  if (d === 0) throw new Error("zero denominator");
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

export type Frac = { n: number; d: number };

export function frac(n: number, d = 1): Frac {
  return reduce(n, d);
}

export function addF(a: Frac, b: Frac): Frac {
  return reduce(a.n * b.d + b.n * a.d, a.d * b.d);
}

export function subF(a: Frac, b: Frac): Frac {
  return reduce(a.n * b.d - b.n * a.d, a.d * b.d);
}

export function mulF(a: Frac, b: Frac): Frac {
  return reduce(a.n * b.n, a.d * b.d);
}

export function divF(a: Frac, b: Frac): Frac {
  return reduce(a.n * b.d, a.d * b.n);
}

export function eqF(a: Frac, b: Frac): boolean {
  return a.n === b.n && a.d === b.d;
}

export function fmtF(a: Frac): string {
  if (a.d === 1) return String(a.n);
  return `${a.n}/${a.d}`;
}

export function parseNumber(raw: string): Frac | null {
  const s = raw.trim().replace(/\s+/g, "").replace(/^\+/, "");
  if (!s) return null;
  const mixed = s.match(/^(-?\d+) (\d+)\/(\d+)$/);
  if (mixed) {
    const whole = Number(mixed[1]);
    const n = Number(mixed[2]);
    const d = Number(mixed[3]);
    if (!d) return null;
    const sign = whole < 0 ? -1 : 1;
    return reduce(sign * (Math.abs(whole) * d + n), d);
  }
  const fracMatch = s.match(/^(-?\d+)\/(-?\d+)$/);
  if (fracMatch) {
    const n = Number(fracMatch[1]);
    const d = Number(fracMatch[2]);
    if (!d) return null;
    return reduce(n, d);
  }
  if (/^-?\d+$/.test(s)) return reduce(Number(s), 1);
  if (/^-?\d*\.\d+$/.test(s)) {
    const dec = s;
    const neg = dec.startsWith("-");
    const body = neg ? dec.slice(1) : dec;
    const [w, fracPart] = body.split(".");
    const d = 10 ** fracPart.length;
    const n = Number(w) * d + Number(fracPart);
    return reduce(neg ? -n : n, d);
  }
  return null;
}

export function normalizePlain(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/\\left|\\right/g, "")
    .replace(/\\,/g, "")
    .replace(/∞|infinity/g, "infty")
    .replace(/\\infty/g, "infty");
}

/** Accept interval strings like [-3, 5), (-infty, 2], R, empty. */
export function normalizeInterval(s: string): string {
  let t = normalizePlain(s)
    .replace(/mathbb\{r\}|mathbf\{r\}|\\mathbb\{r\}/g, "r")
    .replace(/\\cup/g, "u")
    .replace(/∪/g, "u")
    .replace(/∩/g, "n")
    .replace(/\\cap/g, "n")
    .replace(/emptyset|∅|\\emptyset|\{\}/g, "empty")
    .replace(/\(-\s*infty\s*,\s*infty\)/g, "r");
  if (t === "r" || t === "(-infty,infty)") return "r";
  return t;
}

export function gradeInterval(input: string, expected: string | string[]): boolean {
  const got = normalizeInterval(input);
  const wants = Array.isArray(expected) ? expected : [expected];
  return wants.some((w) => normalizeInterval(w) === got);
}

export function gradeExact(input: string, expected: string | string[]): boolean {
  const wants = Array.isArray(expected) ? expected : [expected];
  const parsedIn = parseNumber(input);
  for (const w of wants) {
    if (parsedIn) {
      const parsedW = parseNumber(w);
      if (parsedW && eqF(parsedIn, parsedW)) return true;
    }
    if (normalizePlain(input) === normalizePlain(w)) return true;
  }
  return false;
}

export function gradeSet(input: string, expected: string[]): boolean {
  const got = input
    .split(/[,;]+/)
    .map((s) => normalizePlain(s))
    .filter(Boolean)
    .sort();
  const want = expected.map((s) => normalizePlain(s)).sort();
  if (got.length !== want.length) return false;
  return got.every((g, i) => g === want[i]);
}

export function gradeComplex(input: string, re: number, im: number): boolean {
  const s = input.trim().replace(/\s+/g, "").replace(/j/g, "i");
  const m = s.match(/^([+-]?\d+(?:\.\d+)?)?([+-]\d+(?:\.\d+)?)?i$/);
  if (m) {
    const a = m[1] === undefined || m[1] === "" || m[1] === "+" ? 0 : Number(m[1]);
    const b = m[2] === undefined ? (s.endsWith("i") && !m[1] ? 1 : 0) : Number(m[2]);
    return almost(a, re) && almost(b, im);
  }
  if (/^[+-]?\d+(?:\.\d+)?$/.test(s) && im === 0) return almost(Number(s), re);
  if (/^[+-]?\d+(?:\.\d+)?i$/.test(s) && re === 0) {
    const b = Number(s.replace("i", "") || "1");
    return almost(b, im);
  }
  return normalizePlain(input) === normalizePlain(fmtComplex(re, im));
}

export function fmtComplex(re: number, im: number): string {
  if (im === 0) return String(re);
  if (re === 0) return im === 1 ? "i" : im === -1 ? "-i" : `${im}i`;
  const sign = im < 0 ? "-" : "+";
  const mag = Math.abs(im) === 1 ? "i" : `${Math.abs(im)}i`;
  return `${re}${sign}${mag}`;
}

export function almost(a: number, b: number, eps = 1e-8): boolean {
  return Math.abs(a - b) <= eps;
}

export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function irand(rng: Rng, lo: number, hi: number): number {
  return lo + Math.floor(rng() * (hi - lo + 1));
}

export function pick<T>(rng: Rng, xs: T[]): T {
  return xs[Math.floor(rng() * xs.length)]!;
}

export function nonzero(rng: Rng, lo: number, hi: number): number {
  let n = 0;
  while (n === 0) n = irand(rng, lo, hi);
  return n;
}
