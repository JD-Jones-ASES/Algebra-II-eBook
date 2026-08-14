import {
  type Rng,
  irand,
  pick,
  nonzero,
  frac,
  addF,
  subF,
  mulF,
  divF,
  fmtF,
  fmtComplex,
  gradeExact,
  gradeInterval,
  normalizePlain,
} from "./math";
import { piecewisePrompt } from "./katex";

function coeff(n: number, v = "x"): string {
  if (n === 1) return v;
  if (n === -1) return `-${v}`;
  return `${n}${v}`;
}

function affine(m: number, b: number, v = "x"): string {
  const t = coeff(m, v);
  if (b === 0) return t;
  return b > 0 ? `${t}+${b}` : `${t}${b}`;
}

export type GradeKind = "exact" | "interval" | "set" | "text";

export type Item = {
  prompt: string;
  promptTex?: string;
  accept: string | string[];
  kind: GradeKind;
  hint?: string;
  explain?: string;
};

export type Pack = {
  id: string;
  title: string;
  blurb: string;
  band: string;
  generate: (rng: Rng) => Item;
};

function gradeText(input: string, expected: string | string[]): boolean {
  const wants = Array.isArray(expected) ? expected : [expected];
  const got = normalizePlain(input);
  return wants.some((w) => normalizePlain(w) === got);
}

export function gradeItem(input: string, item: Item): boolean {
  if (item.kind === "interval") return gradeInterval(input, item.accept);
  if (item.kind === "exact") return gradeExact(input, item.accept);
  return gradeText(input, item.accept);
}

const classifyReals: Pack = {
  id: "classify-reals",
  title: "Classify reals",
  blurb: "Name every set a number belongs to — ℕ, ℤ, ℚ, irrational, ℝ.",
  band: "Ch 1",
  generate(rng) {
    const kind = pick(rng, ["int-neg", "nat", "zero", "frac", "irr"] as const);
    if (kind === "nat") {
      const n = irand(rng, 1, 12);
      return {
        prompt: `Which is the smallest set containing ${n}? Enter N, Z, Q, or R.`,
        accept: ["N", "n"],
        kind: "text",
        hint: "Positive counting numbers live in ℕ.",
        explain: `${n} ∈ ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.`,
      };
    }
    if (kind === "int-neg") {
      const n = -irand(rng, 1, 9);
      return {
        prompt: `Smallest set containing ${n}? N, Z, Q, or R.`,
        accept: ["Z", "z"],
        kind: "text",
        explain: `${n} is an integer, not a natural.`,
      };
    }
    if (kind === "zero") {
      return {
        prompt: "Smallest set containing 0? N, Z, Q, or R.",
        accept: ["Z", "z"],
        kind: "text",
        hint: "This book takes ℕ = {1, 2, 3, …}.",
      };
    }
    if (kind === "frac") {
      const n = nonzero(rng, 1, 7);
      const d = pick(rng, [2, 3, 4, 5, 6]);
      return {
        prompt: `Smallest set containing ${n}/${d}? N, Z, Q, or R.`,
        accept: ["Q", "q"],
        kind: "text",
      };
    }
    const name = pick(rng, ["√2", "√3", "π", "√5"]);
    return {
      prompt: `Smallest set containing ${name}? Enter irrational or R.`,
      accept: ["irrational", "irr"],
      kind: "text",
    };
  },
};

const linearEq: Pack = {
  id: "linear-eq",
  title: "Linear equations",
  blurb: "Solve ax + b = c over the rationals.",
  band: "Ch 1",
  generate(rng) {
    const a = nonzero(rng, -6, 6);
    const x = irand(rng, -8, 8);
    const b = irand(rng, -8, 8);
    const c = a * x + b;
    return {
      prompt: `Solve $${affine(a, b)}=${c}$.`,
      accept: [String(x)],
      kind: "exact",
      hint: "Subtract the constant, then divide by the coefficient.",
      explain: `$x=(${c}-${b})/${a}=${x}$.`,
    };
  },
};

const inequalities: Pack = {
  id: "inequalities",
  title: "Linear inequalities",
  blurb: "Solve and write an interval. Flip when you divide by a negative.",
  band: "Ch 1",
  generate(rng) {
    const a = pick(rng, [-4, -3, -2, 2, 3, 4]);
    const xBound = irand(rng, -5, 5);
    const b = irand(rng, -6, 6);
    const rhs = a * xBound + b;
    const flip = a < 0;
    const open = rng() < 0.5;
    const left = `${a}x + ${b}`;
    const rel = open ? (rng() < 0.5 ? "<" : ">") : rng() < 0.5 ? "≤" : "≥";
    // We construct so the critical value is xBound, then interpret the relation after dividing by a.
    let interval: string;
    const after = flip
      ? rel === "<"
        ? ">"
        : rel === ">"
          ? "<"
          : rel === "≤"
            ? "≥"
            : "≤"
      : rel;
    if (after === "<") interval = `(-infty,${xBound})`;
    else if (after === ">") interval = `(${xBound},infty)`;
    else if (after === "≤") interval = `(-infty,${xBound}]`;
    else interval = `[${xBound},infty)`;
    return {
      prompt: `Solve ${left} ${rel} ${rhs}. Interval notation.`,
      accept: [interval],
      kind: "interval",
      hint: a < 0 ? "Dividing by a negative flips the inequality." : "Divide; the inequality keeps its direction.",
    };
  },
};

const absValue: Pack = {
  id: "abs-value",
  title: "Absolute value",
  blurb: "|x − c| = k splits into two points. Enter the smaller solution.",
  band: "Ch 1",
  generate(rng) {
    const c = irand(rng, -5, 5);
    const k = irand(rng, 1, 6);
    const small = c - k;
    return {
      prompt: `Solve $|x-(${c})|=${k}$. Smaller solution.`,
      accept: [String(small)],
      kind: "exact",
      hint: "x = c + k or x = c − k.",
      explain: `x = ${c} ± ${k}, so ${c - k} and ${c + k}.`,
    };
  },
};

const powersRoots: Pack = {
  id: "powers-roots",
  title: "Powers and roots",
  blurb: "Integer powers and exact roots.",
  band: "Ch 1",
  generate(rng) {
    if (rng() < 0.5) {
      const b = pick(rng, [2, 3, 4, 5]);
      const e = irand(rng, 2, 4);
      return {
        prompt: `$${b}^{${e}}=$`,
        accept: [String(b ** e)],
        kind: "exact",
      };
    }
    const root = irand(rng, 2, 8);
    return {
      prompt: `$\\sqrt{${root * root}}=$`,
      accept: [String(root)],
      kind: "exact",
      hint: "Principal (non-negative) square root.",
    };
  },
};

const functions: Pack = {
  id: "functions",
  title: "Function values",
  blurb: "Evaluate $f(x)=mx+b$, or name a domain restriction.",
  band: "Ch 2",
  generate(rng) {
    if (rng() < 0.35) {
      const c = irand(rng, -5, 5);
      return {
        prompt: `Domain of $f(x)=1/(x${c >= 0 ? `-${c}` : `+${-c}`})$ excludes what $x$?`,
        accept: [String(c)],
        kind: "exact",
        hint: "The denominator cannot be zero.",
      };
    }
    const m = nonzero(rng, -5, 5);
    const b = irand(rng, -6, 6);
    const x = irand(rng, -4, 6);
    return {
      prompt: `$f(x)=${affine(m, b)}$. $f(${x})=$`,
      accept: [String(m * x + b)],
      kind: "exact",
    };
  },
};

const slopeLine: Pack = {
  id: "slope-line",
  title: "Slope and lines",
  blurb: "Slope between two points, or a perpendicular slope.",
  band: "Ch 2",
  generate(rng) {
    if (rng() < 0.55) {
      const x1 = irand(rng, -4, 4);
      const y1 = irand(rng, -4, 4);
      const dx = nonzero(rng, -4, 4);
      const dy = irand(rng, -5, 5);
      const m = frac(dy, dx);
      return {
        prompt: `Slope through (${x1}, ${y1}) and (${x1 + dx}, ${y1 + dy}).`,
        accept: [fmtF(m), String(dy / dx)],
        kind: "exact",
      };
    }
    const m = frac(nonzero(rng, -5, 5), pick(rng, [1, 2, 3, 4]));
    const perp = frac(-m.d, m.n);
    return {
      prompt: `Slope perpendicular to ${fmtF(m)}.`,
      accept: [fmtF(perp)],
      kind: "exact",
      hint: "Negative reciprocal.",
    };
  },
};

const systems: Pack = {
  id: "systems",
  title: "Linear systems",
  blurb: "2×2 systems with a unique integer solution. Enter x.",
  band: "Ch 2",
  generate(rng) {
    const x = irand(rng, -5, 5);
    const y = irand(rng, -5, 5);
    const a1 = nonzero(rng, -3, 3);
    const b1 = nonzero(rng, -3, 3);
    const a2 = nonzero(rng, -3, 3);
    let b2 = nonzero(rng, -3, 3);
    if (a1 * b2 === a2 * b1) b2 += 1;
    const c1 = a1 * x + b1 * y;
    const c2 = a2 * x + b2 * y;
    return {
      prompt: `${a1}x + ${b1}y = ${c1},  ${a2}x + ${b2}y = ${c2}. Enter x.`,
      accept: [String(x)],
      kind: "exact",
      hint: "Elimination or substitution. The companion only asks for x.",
      explain: `(x, y) = (${x}, ${y}).`,
    };
  },
};

const complexPack: Pack = {
  id: "complex",
  title: "Complex arithmetic",
  blurb: "Add or multiply a+bi. Enter a+bi with no spaces (use 3-2i).",
  band: "Ch 3",
  generate(rng) {
    const a = irand(rng, -5, 5);
    const b = irand(rng, -5, 5);
    const c = irand(rng, -4, 4);
    const d = irand(rng, -4, 4);
    if (rng() < 0.5) {
      return {
        prompt: `(${fmtComplex(a, b)}) + (${fmtComplex(c, d)}). Enter a+bi.`,
        accept: [fmtComplex(a + c, b + d)],
        kind: "text",
      };
    }
    const re = a * c - b * d;
    const im = a * d + b * c;
    return {
      prompt: `(${fmtComplex(a, b)})(${fmtComplex(c, d)}). Enter a+bi.`,
      accept: [fmtComplex(re, im)],
      kind: "text",
      hint: "i² = −1.",
    };
  },
};

const takeRoots: Pack = {
  id: "take-roots",
  title: "Taking roots",
  blurb: "x² = c and (x−h)² = k. Enter the positive or specified root.",
  band: "Ch 3",
  generate(rng) {
    if (rng() < 0.5) {
      const r = irand(rng, 2, 12);
      return {
        prompt: `Solve x² = ${r * r}. Positive solution.`,
        accept: [String(r)],
        kind: "exact",
      };
    }
    const h = irand(rng, -4, 4);
    const k = irand(rng, 1, 6);
    return {
      prompt: `Solve (x − ${h})² = ${k * k}. Larger solution.`,
      accept: [String(h + k)],
      kind: "exact",
    };
  },
};

const factorQuad: Pack = {
  id: "factor-quad",
  title: "Factor quadratics",
  blurb: "Monic trinomials. Enter the smaller root of x² + bx + c = 0.",
  band: "Ch 3",
  generate(rng) {
    const r = irand(rng, -6, 6);
    let s = irand(rng, -6, 6);
    if (s === r) s += 1;
    const b = -(r + s);
    const c = r * s;
    const small = Math.min(r, s);
    return {
      prompt: `x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = 0. Smaller root.`,
      promptTex: `x^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)}x ${c < 0 ? "-" : "+"} ${Math.abs(c)}=0`,
      accept: [String(small)],
      kind: "exact",
      hint: "Find two numbers that multiply to c and add to b.",
      explain: `Factors (x − ${r})(x − ${s}).`,
    };
  },
};

const completeSquare: Pack = {
  id: "complete-square",
  title: "Completing the square / Δ",
  blurb: "Discriminant of a monic quadratic, or the number you add to complete the square.",
  band: "Ch 3",
  generate(rng) {
    if (rng() < 0.5) {
      const b = pick(rng, [-8, -6, -4, -2, 2, 4, 6, 8]);
      const add = frac(b * b, 4);
      return {
        prompt: `What do you add to x² + ${b}x to complete the square?`,
        accept: [fmtF(add)],
        kind: "exact",
        hint: "(b/2)².",
      };
    }
    const a = 1;
    const b = irand(rng, -7, 7);
    const c = irand(rng, -6, 6);
    return {
      prompt: `Discriminant of x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)}.`,
      accept: [String(b * b - 4 * a * c)],
      kind: "exact",
    };
  },
};

const vertex: Pack = {
  id: "vertex",
  title: "Vertex",
  blurb: "h = −b/(2a) for a monic quadratic. Enter h.",
  band: "Ch 3",
  generate(rng) {
    const a = pick(rng, [1, 1, 1, 2, -1]);
    const h = irand(rng, -5, 5);
    const k = irand(rng, -6, 6);
    // f = a(x-h)^2 + k = a x^2 - 2ah x + (ah^2+k)
    const b = -2 * a * h;
    return {
      prompt: `Vertex x-coordinate of f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + …`,
      accept: [String(h)],
      kind: "exact",
      hint: "h = −b/(2a).",
      explain: `h = −(${b})/(2·${a}) = ${h}. (k was ${k}.)`,
    };
  },
};

const absFn: Pack = {
  id: "abs-fn",
  title: "Absolute-value graphs",
  blurb: "Vertex of y = |x − h| + k. Enter h.",
  band: "Ch 4",
  generate(rng) {
    const h = irand(rng, -6, 6);
    const k = irand(rng, -5, 5);
    const inside = h >= 0 ? `x − ${h}` : `x + ${-h}`;
    return {
      prompt: `Vertex $x$-coordinate of $y=|${inside}|${k < 0 ? "-" : "+"}${Math.abs(k)}$.`,
      accept: [String(h)],
      kind: "exact",
    };
  },
};

const composition: Pack = {
  id: "composition",
  title: "Composition",
  blurb: "(g ∘ f)(x) for linear f and g.",
  band: "Ch 4",
  generate(rng) {
    const a = nonzero(rng, -4, 4);
    const b = irand(rng, -4, 4);
    const c = nonzero(rng, -4, 4);
    const d = irand(rng, -4, 4);
    const x = irand(rng, -3, 5);
    const inner = a * x + b;
    const outer = c * inner + d;
    return {
        prompt: `$f(x)=${affine(a, b)}$, $g(x)=${affine(c, d)}$. $(g\\circ f)(${x})=$`,
      accept: [String(outer)],
      kind: "exact",
      hint: "f first, then g.",
    };
  },
};

const sequences: Pack = {
  id: "sequences",
  title: "Sequences",
  blurb: "nth term of an arithmetic or geometric sequence.",
  band: "Ch 4",
  generate(rng) {
    if (rng() < 0.5) {
      const a1 = irand(rng, -5, 8);
      const d = nonzero(rng, -4, 5);
      const n = irand(rng, 4, 10);
      return {
        prompt: `Arithmetic: $a_1=${a1}$, $d=${d}$. $a_{${n}}=$`,
        accept: [String(a1 + (n - 1) * d)],
        kind: "exact",
      };
    }
    const a1 = pick(rng, [1, 2, 3, 4, 5]);
    const r = pick(rng, [2, 3, -2]);
    const n = irand(rng, 3, 6);
    return {
      prompt: `Geometric: $a_1=${a1}$, $r=${r}$. $a_{${n}}=$`,
      accept: [String(a1 * r ** (n - 1))],
      kind: "exact",
    };
  },
};

const polyOps: Pack = {
  id: "poly-ops",
  title: "Polynomials",
  blurb: "Degree, evaluation, or a coefficient after a product.",
  band: "Ch 5",
  generate(rng) {
    const mode = pick(rng, ["eval", "deg", "foil"] as const);
    if (mode === "eval") {
      const a = irand(rng, -3, 3);
      const b = irand(rng, -4, 4);
      const c = irand(rng, -5, 5);
      const x = irand(rng, -3, 4);
      return {
        prompt: `p(x)=${a}x²+${b}x+${c}. p(${x})=`,
        accept: [String(a * x * x + b * x + c)],
        kind: "exact",
      };
    }
    if (mode === "deg") {
      const n = irand(rng, 2, 6);
      return {
        prompt: `Degree of 5x^${n} − x + 2.`,
        accept: [String(n)],
        kind: "exact",
      };
    }
    const p = irand(rng, 1, 6);
    const q = irand(rng, 1, 6);
    return {
      prompt: `Constant term of (x+${p})(x+${q}).`,
      accept: [String(p * q)],
      kind: "exact",
    };
  },
};

const polyDiv: Pack = {
  id: "poly-div",
  title: "Remainder theorem",
  blurb: "p(c) is the remainder when p is divided by x−c.",
  band: "Ch 5",
  generate(rng) {
    const a = irand(rng, 1, 3);
    const b = irand(rng, -4, 4);
    const c0 = irand(rng, -4, 4);
    const c = irand(rng, -3, 3);
    const val = a * c * c + b * c + c0;
    return {
      prompt: `Remainder: (${a}x²+${b}x+${c0}) ÷ (x−${c}).`,
      accept: [String(val)],
      kind: "exact",
      hint: "That remainder is p(c).",
    };
  },
};

const rationalSimp: Pack = {
  id: "rational-simp",
  title: "Rational expressions",
  blurb: "A cancelled linear factor, or a simple LCD sum.",
  band: "Ch 6",
  generate(rng) {
    if (rng() < 0.5) {
      const r = irand(rng, -5, 5);
      const s = r + nonzero(rng, 1, 4);
      return {
        prompt: `Simplify (x−${r})(x−${s})/(x−${r}) for x≠${r}. Enter x-?`,
        accept: [`x-${s}`, `x − ${s}`],
        kind: "text",
      };
    }
    const a = frac(1, pick(rng, [2, 3, 4, 6]));
    const b = frac(1, pick(rng, [2, 3, 4, 6]));
    const sum = addF(a, b);
    return {
      prompt: `${fmtF(a)} + ${fmtF(b)} =`,
      accept: [fmtF(sum)],
      kind: "exact",
    };
  },
};

const rationalGraph: Pack = {
  id: "rational-graph",
  title: "Asymptotes and intercepts",
  blurb: "Vertical asymptote or horizontal asymptote of a simple rational.",
  band: "Ch 6",
  generate(rng) {
    const p = irand(rng, -4, 4);
    let q = irand(rng, -4, 4);
    if (q === p) q += 1;
    if (rng() < 0.5) {
      return {
        prompt: `Vertical asymptote of (x−${p})/(x−${q}). The x-value.`,
        accept: [String(q)],
        kind: "exact",
      };
    }
    const a = nonzero(rng, 1, 5);
    const b = nonzero(rng, 1, 5);
    return {
      prompt: `Horizontal asymptote of (${a}x+1)/(${b}x−3). The y-value.`,
      accept: [fmtF(frac(a, b))],
      kind: "exact",
      hint: "Equal degrees: ratio of leading coefficients.",
    };
  },
};

const rationalEq: Pack = {
  id: "rational-eq",
  title: "Rational equations",
  blurb: "Clear an LCD, then throw out any extraneous root.",
  band: "Ch 6",
  generate(rng) {
    const d = irand(rng, 2, 6);
    const x = 2 * d;
    return {
      prompt: `Solve $\\dfrac{2}{x}=\\dfrac{1}{x-${d}}$. $x=$`,
      accept: [String(x)],
      kind: "exact",
      hint: "Cross-multiply, then check that $x$ is not a pole.",
      explain: `$2(x-${d})=x\\Rightarrow x=${x}$. Domain excludes $0$ and $${d}$.`,
    };
  },
};

const inverse: Pack = {
  id: "inverse",
  title: "Inverses",
  blurb: "f(x)=mx+b. Find f⁻¹ at a point.",
  band: "Ch 7",
  generate(rng) {
    const m = nonzero(rng, -5, 5);
    const b = irand(rng, -6, 6);
    const x = irand(rng, -4, 6);
    const y = m * x + b;
    return {
      prompt: `f(x)=${m}x+${b}. f⁻¹(${y}) =`,
      accept: [String(x)],
      kind: "exact",
      hint: "Swap: x = my + b, solve for y — or undo the operations.",
    };
  },
};

const explog: Pack = {
  id: "explog",
  title: "Exponentials and logs",
  blurb: "Mixed review: exact powers and the log definition.",
  band: "Ch 7",
  generate(rng) {
    const b = pick(rng, [2, 3, 5, 10]);
    const e = irand(rng, 1, 4);
    const val = b ** e;
    if (rng() < 0.5) {
      return {
        prompt: `$${b}^{${e}}=$`,
        accept: [String(val)],
        kind: "exact",
      };
    }
    return {
      prompt: `$\\log_{${b}} ${val}=$`,
      accept: [String(e)],
      kind: "exact",
      hint: "The exponent that produces the argument.",
    };
  },
};

const transforms: Pack = {
  id: "transforms",
  title: "Transformations",
  blurb: "Read a shift or a stretch factor from a formula.",
  band: "Ch 8",
  generate(rng) {
    if (rng() < 0.5) {
      const h = irand(rng, 1, 6);
      const dir = rng() < 0.5 ? "right" : "left";
      const inside = dir === "right" ? `x−${h}` : `x+${h}`;
      return {
        prompt: `$y=(${inside})^2$ is shifted how many units ${dir}?`,
        accept: [String(h)],
        kind: "exact",
      };
    }
    const a = pick(rng, [2, 3, 4, 5]);
    return {
      prompt: `$y=${a}f(x)$ is a vertical stretch by what factor?`,
      accept: [String(a)],
      kind: "exact",
    };
  },
};

const powerFn: Pack = {
  id: "power-fn",
  title: "Power functions",
  blurb: "End behavior of $y=x^n$.",
  band: "Ch 4",
  generate(rng) {
    const n = irand(rng, 1, 6);
    const left = n % 2 === 0;
    if (rng() < 0.5) {
      return {
        prompt: `As $x\\to\\infty$, $x^{${n}}\\to$? Enter inf or -inf.`,
        accept: ["inf", "infty", "∞"],
        kind: "text",
      };
    }
    return {
      prompt: `As $x\\to-\\infty$, $x^{${n}}\\to$? Enter inf or -inf.`,
      accept: left ? ["inf", "infty", "∞"] : ["-inf", "-infty", "-∞"],
      kind: "text",
      hint: n % 2 === 0 ? "Even power: both ends go the same way." : "Odd power: opposite ends.",
    };
  },
};

const sqrtFn: Pack = {
  id: "sqrt-fn",
  title: "Square-root functions",
  blurb: "Domain after a horizontal shift, or a value.",
  band: "Ch 4",
  generate(rng) {
    const h = irand(rng, -4, 6);
    const k = irand(rng, -3, 4);
    if (rng() < 0.55) {
      const inside = h >= 0 ? `x-${h}` : `x+${-h}`;
      return {
        prompt: `Domain of $\\sqrt{${inside}}$, interval notation.`,
        accept: [`[${h},infty)`, `[${h}, ∞)`],
        kind: "interval",
        hint: "The inside of a square root is at least 0.",
      };
    }
    const t = pick(rng, [0, 1, 4, 9]);
    const x = t + h;
    return {
      prompt: `$f(x)=\\sqrt{x${h >= 0 ? `-${h}` : `+${-h}`}}${k === 0 ? "" : k > 0 ? `+${k}` : `${k}`}$. $f(${x})=$`,
      accept: [String(Math.sqrt(t) + k)],
      kind: "exact",
    };
  },
};

const cubeRoot: Pack = {
  id: "cube-root",
  title: "Cube roots",
  blurb: "Evaluate $\\sqrt[3]{n}$, or read an inflection point.",
  band: "Ch 8",
  generate(rng) {
    if (rng() < 0.55) {
      const r = nonzero(rng, -5, 5);
      return {
        prompt: `$\\sqrt[3]{${r * r * r}}=$`,
        accept: [String(r)],
        kind: "exact",
      };
    }
    const h = irand(rng, -5, 5);
    const k = irand(rng, -4, 4);
    const inside = h >= 0 ? `x-${h}` : `x+${-h}`;
    const shift = k === 0 ? "" : k > 0 ? `+${k}` : `${k}`;
    return {
      prompt: `Inflection point of $h(x)=\\sqrt[3]{${inside}}${shift}$. Enter the $x$-coordinate.`,
      accept: [String(h)],
      kind: "exact",
      hint: "The S-curve is centered at the horizontal shift.",
    };
  },
};

const piecewise: Pack = {
  id: "piecewise",
  title: "Piecewise functions",
  blurb: "Evaluate a cases definition, or floor / ceiling.",
  band: "Ch 8",
  generate(rng) {
    const mode = pick(rng, ["eval", "floor", "ceil", "cont"] as const);
    if (mode === "floor") {
      const n = irand(rng, -4, 6);
      const fracPart = pick(rng, [0.2, 0.4, 0.7, 0.9]);
      const x = n + fracPart;
      return {
        prompt: `$\\lfloor ${x}\\rfloor=$`,
        accept: [String(n)],
        kind: "exact",
        hint: "Greatest integer $\\le x$.",
      };
    }
    if (mode === "ceil") {
      const n = irand(rng, -4, 5);
      const fracPart = pick(rng, [0.2, 0.4, 0.7]);
      const x = n + fracPart;
      return {
        prompt: `$\\lceil ${x}\\rceil=$`,
        accept: [String(n + 1)],
        kind: "exact",
        hint: "Least integer $\\ge x$.",
      };
    }
    if (mode === "cont") {
      const c = irand(rng, -2, 4);
      const m1 = nonzero(rng, -3, 3);
      const b1 = irand(rng, -4, 4);
      const left = m1 * c + b1;
      const agree = rng() < 0.5;
      const right = agree ? left : left + nonzero(rng, 1, 4);
      return {
        prompt: piecewisePrompt(
          "f(x)",
          [
            [affine(m1, b1), `x<${c}`],
            [String(right), `x\\ge ${c}`],
          ],
          `Continuous at $x=${c}$? Enter yes or no.`,
        ),
        accept: agree ? ["yes", "y"] : ["no", "n"],
        kind: "text",
        hint: "Compare the left piece at the breakpoint with the right piece.",
        explain: `Left value ${left}; right value ${right}.`,
      };
    }
    const a = irand(rng, -3, 3);
    const b = irand(rng, -4, 4);
    const mid = irand(rng, -2, 5);
    const m = nonzero(rng, 1, 3);
    const d = irand(rng, -3, 3);
    const x = pick(rng, [-4, -2, 0, 3, 5]);
    let y: number;
    let piece: string;
    if (x < 0) {
      y = x * x + a;
      piece = "x^2";
    } else if (x === 0) {
      y = mid;
      piece = "middle";
    } else {
      y = m * x + d;
      piece = "linear";
    }
    return {
      prompt: piecewisePrompt(
        "f(x)",
        [
          [`x^2${a === 0 ? "" : a > 0 ? `+${a}` : `${a}`}`, "x<0"],
          [String(mid), "x=0"],
          [affine(m, d), "x>0"],
        ],
        `$f(${x})=$`,
      ),
      accept: [String(y)],
      kind: "exact",
      hint: `Use the ${piece} piece.`,
    };
  },
};

const factorPoly: Pack = {
  id: "factor-poly",
  title: "Factoring polynomials",
  blurb: "GCF, difference of cubes, or a linear factor.",
  band: "Ch 5",
  generate(rng) {
    if (rng() < 0.4) {
      const r = pick(rng, [2, 3, 4, 5]);
      return {
        prompt: `Factor $x^3-${r ** 3}$. The linear factor is $(x-?)$.`,
        accept: [String(r)],
        kind: "exact",
        hint: "$a^3-b^3=(a-b)(a^2+ab+b^2)$.",
      };
    }
    if (rng() < 0.5) {
      const g = pick(rng, [2, 3, 4, 5, 6]);
      const n = irand(rng, 2, 4);
      return {
        prompt: `GCF of $${g}x^{${n}}+${g * 2}x^{${n - 1}}$. Enter as ${g}x^k.`,
        accept: [`${g}x^${n - 1}`, `${g}x^{${n - 1}}`],
        kind: "text",
      };
    }
    const r = irand(rng, -5, 4);
    const s = r + nonzero(rng, 1, 4);
    const sum = r + s;
    const prod = r * s;
    const mid = sum === 0 ? "" : sum > 0 ? `-${sum}x` : `+${-sum}x`;
    const last = prod === 0 ? "" : prod > 0 ? `+${prod}` : `${prod}`;
    return {
      prompt: `Smaller root of $x^2${mid}${last}=0$.`,
      accept: [String(Math.min(r, s))],
      kind: "exact",
    };
  },
};

const rationalRoot: Pack = {
  id: "rational-root",
  title: "Rational roots",
  blurb: "Test a $p/q$ candidate with the factor theorem.",
  band: "Ch 5",
  generate(rng) {
    const r = pick(rng, [-3, -2, -1, 1, 2, 3]);
    const s = pick(rng, [-2, -1, 1, 2, 4].filter((x) => x !== r));
    const t = pick(rng, [-1, 1, 2, 3].filter((x) => x !== r && x !== s));
    // p(x)=(x-r)(x-s)(x-t)=x^3-(r+s+t)x^2+...
    const sum = r + s + t;
    const p2 = r * s + r * t + s * t;
    const p0 = -r * s * t;
    const a = -sum;
    const b = p2;
    const c = p0;
    const poly = `x^3${a === 0 ? "" : a > 0 ? `+${a}x^2` : `${a}x^2`}${b === 0 ? "" : b > 0 ? `+${b}x` : `${b}x`}${c === 0 ? "" : c > 0 ? `+${c}` : `${c}`}`;
    if (rng() < 0.5) {
      return {
        prompt: `$p(x)=${poly}$. Is $x=${r}$ a root? Enter 1 or 0.`,
        accept: ["1"],
        kind: "exact",
        hint: "The factor theorem: $p(r)=0$ iff $(x-r)$ divides $p$.",
      };
    }
    const fake = pick(rng, [5, 6, 7, -5]);
    return {
      prompt: `$p(x)=${poly}$. $p(${fake})=$`,
      accept: [String((fake - r) * (fake - s) * (fake - t))],
      kind: "exact",
    };
  },
};

const polyGraph: Pack = {
  id: "poly-graph",
  title: "Polynomial graphs",
  blurb: "Cross vs touch, from multiplicity.",
  band: "Ch 5",
  generate(rng) {
    const r = irand(rng, -4, 3);
    const s = r + nonzero(rng, 1, 4);
    const even = rng() < 0.5;
    const m = even ? 2 : 1;
    return {
      prompt: `$p(x)=(x${r >= 0 ? `-${r}` : `+${-r}`})^{${m}}(x${s >= 0 ? `-${s}` : `+${-s}`})$. At $x=${r}$, does the graph cross or touch?`,
      accept: [even ? "touch" : "cross"],
      kind: "text",
      hint: "Even multiplicity touches; odd crosses.",
    };
  },
};

const polyIneq: Pack = {
  id: "poly-ineq",
  title: "Polynomial inequalities",
  blurb: "Sign chart for a factored quadratic.",
  band: "Ch 5",
  generate(rng) {
    const r = irand(rng, -4, 1);
    const s = r + irand(rng, 2, 5);
    const strict = rng() < 0.5;
    // (x-r)(x-s) > 0 is outside; < 0 is between
    const outside = rng() < 0.5;
    const rel = outside ? (strict ? ">" : "\\ge") : strict ? "<" : "\\le";
    let interval: string;
    if (outside && strict) interval = `(-infty,${r})U(${s},infty)`;
    else if (outside && !strict) interval = `(-infty,${r}]U[${s},infty)`;
    else if (strict) interval = `(${r},${s})`;
    else interval = `[${r},${s}]`;
    return {
      prompt: `Solve $(x${r >= 0 ? `-${r}` : `+${-r}`})(x${s >= 0 ? `-${s}` : `+${-s}`}) ${rel} 0$. Interval (use U for union).`,
      accept: [interval, interval.replace("U", "u")],
      kind: "interval",
      hint: "Critical points split the line. Test a point in each interval.",
    };
  },
};

const rationalAdd: Pack = {
  id: "rational-add",
  title: "Adding rationals",
  blurb: "Same-denominator sum, or a numerical LCD.",
  band: "Ch 6",
  generate(rng) {
    if (rng() < 0.5) {
      const a = irand(rng, 1, 5);
      const b = irand(rng, 1, 5);
      return {
        prompt: `$\\dfrac{${a}}{x}+\\dfrac{${b}}{x}$. Numerator of the single fraction (over $x$).`,
        accept: [String(a + b)],
        kind: "exact",
      };
    }
    const a = frac(1, pick(rng, [2, 3, 4, 6]));
    const b = frac(1, pick(rng, [2, 3, 4, 6]));
    const sum = addF(a, b);
    return {
      prompt: `$\\dfrac{${a.n}}{${a.d}}+\\dfrac{${b.n}}{${b.d}}=$`,
      accept: [fmtF(sum)],
      kind: "exact",
    };
  },
};

const rationalMul: Pack = {
  id: "rational-mul",
  title: "Multiplying rationals",
  blurb: "Cancel, then multiply. Or divide by multiplying by the reciprocal.",
  band: "Ch 6",
  generate(rng) {
    if (rng() < 0.5) {
      const a = pick(rng, [2, 3, 4, 5]);
      const b = pick(rng, [2, 3, 4, 6]);
      const c = pick(rng, [2, 3, 4, 6]);
      const d = pick(rng, [2, 3, 4, 5]);
      const prod = mulF(frac(a, b), frac(c, d));
      return {
        prompt: `$\\dfrac{${a}}{${b}}\\cdot\\dfrac{${c}}{${d}}=$`,
        accept: [fmtF(prod)],
        kind: "exact",
      };
    }
    const k = pick(rng, [2, 3, 4, 5]);
    return {
      prompt: `$\\dfrac{x}{${k}}\\div\\dfrac{x}{${2 * k}}$ for $x\\ne 0$.`,
      accept: ["2"],
      kind: "exact",
      hint: "Multiply by the reciprocal.",
    };
  },
};

const rationalIneq: Pack = {
  id: "rational-ineq",
  title: "Rational inequalities",
  blurb: "Sign chart including poles. Poles stay open.",
  band: "Ch 6",
  generate(rng) {
    const c = irand(rng, -3, 4);
    const strict = rng() < 0.6;
    // 1/(x-c) > 0 is (c, infty); < 0 is (-infty, c)
    const pos = rng() < 0.5;
    const rel = pos ? (strict ? ">" : "\\ge") : strict ? "<" : "\\le";
    // ≥ 0 still excludes the pole
    let interval: string;
    if (pos) interval = `(${c},infty)`;
    else interval = `(-infty,${c})`;
    return {
      prompt: `Solve $\\dfrac{1}{x${c >= 0 ? `-${c}` : `+${-c}`}} ${rel} 0$. Interval.`,
      accept: [interval, interval.replace("infty", "∞")],
      kind: "interval",
      hint: "The pole is never included. Sign is constant on each side.",
    };
  },
};

const expEval: Pack = {
  id: "exp-eval",
  title: "Exponential values",
  blurb: "Exact powers and the $y$-intercept of $b^x$.",
  band: "Ch 7",
  generate(rng) {
    if (rng() < 0.35) {
      const b = pick(rng, [2, 3, 5, 10]);
      return {
        prompt: `$y$-intercept of $y=${b}^x$.`,
        accept: ["1"],
        kind: "exact",
        hint: "Every $b^x$ passes through $(0,1)$.",
      };
    }
    const b = pick(rng, [2, 3, 5, 10]);
    const e = irand(rng, 1, 5);
    return {
      prompt: `$${b}^{${e}}=$`,
      accept: [String(b ** e)],
      kind: "exact",
    };
  },
};

const logEval: Pack = {
  id: "log-eval",
  title: "Logarithms",
  blurb: "The definition: $\\log_b a$ is the exponent.",
  band: "Ch 7",
  generate(rng) {
    const b = pick(rng, [2, 3, 5, 10]);
    const e = irand(rng, 1, 4);
    return {
      prompt: `$\\log_{${b}} ${b ** e}=$`,
      accept: [String(e)],
      kind: "exact",
      hint: "$\\log_b a=c$ means $b^c=a$.",
    };
  },
};

const expEq: Pack = {
  id: "exp-eq",
  title: "Exponential equations",
  blurb: "Same base, or a rewrite such as $9^x=3$.",
  band: "Ch 7",
  generate(rng) {
    if (rng() < 0.5) {
      const b = pick(rng, [2, 3, 5]);
      const e = irand(rng, 1, 5);
      return {
        prompt: `Solve $${b}^x=${b ** e}$. $x=$`,
        accept: [String(e)],
        kind: "exact",
      };
    }
    const e = pick(rng, [2, 3]);
    const k = irand(rng, 1, 3);
    // (b^e)^x = b^k  ⇒ e x = k
    const b = pick(rng, [2, 3]);
    return {
      prompt: `Solve $${b ** e}^x=${b ** k}$. $x=$`,
      accept: [fmtF(frac(k, e))],
      kind: "exact",
      hint: "Write both sides as a power of $" + b + "$.",
    };
  },
};

const logEq: Pack = {
  id: "log-eq",
  title: "Logarithmic equations",
  blurb: "Change to exponential form. Check the argument.",
  band: "Ch 7",
  generate(rng) {
    const b = pick(rng, [2, 3, 5, 10]);
    const e = irand(rng, 0, 4);
    return {
      prompt: `Solve $\\log_{${b}} x=${e}$. $x=$`,
      accept: [String(b ** e)],
      kind: "exact",
      hint: "$\\log_b x=e\\iff x=b^e$.",
    };
  },
};

const logFn: Pack = {
  id: "log-fn",
  title: "Logarithmic functions",
  blurb: "Intercept or domain after a shift.",
  band: "Ch 7",
  generate(rng) {
    if (rng() < 0.5) {
      const b = pick(rng, [2, 3, 5, 10]);
      return {
        prompt: `$x$-intercept of $y=\\log_{${b}} x$.`,
        accept: ["1"],
        kind: "exact",
      };
    }
    const h = irand(rng, 1, 8);
    return {
      prompt: `Domain of $\\log(x-${h})$, interval.`,
      accept: [`(${h},infty)`, `(${h}, ∞)`],
      kind: "interval",
    };
  },
};

const growth: Pack = {
  id: "growth",
  title: "Growth and decay",
  blurb: "Evaluate $A_0 b^{t}$ or read a doubling time.",
  band: "Ch 7",
  generate(rng) {
    if (rng() < 0.5) {
      const a0 = pick(rng, [20, 50, 100, 200]);
      const t = irand(rng, 1, 4);
      return {
        prompt: `$A=${a0}\\cdot 2^{t}$. $A$ when $t=${t}$.`,
        accept: [String(a0 * 2 ** t)],
        kind: "exact",
      };
    }
    const d = pick(rng, [3, 4, 5, 6, 7, 8]);
    return {
      prompt: `Doubling time if $A=A_0\\cdot 2^{t/${d}}$. The time.`,
      accept: [String(d)],
      kind: "exact",
      hint: "The exponent is $1$ when $t$ equals the denominator.",
    };
  },
};

const circles: Pack = {
  id: "circles",
  title: "Circles",
  blurb: "Center or radius from $(x-h)^2+(y-k)^2=r^2$.",
  band: "Ch 9",
  generate(rng) {
    const r = irand(rng, 2, 9);
    const h = irand(rng, -4, 4);
    const k = irand(rng, -4, 4);
    const hx = h === 0 ? "x" : h > 0 ? `x-${h}` : `x+${-h}`;
    const ky = k === 0 ? "y" : k > 0 ? `y-${k}` : `y+${-k}`;
    if (rng() < 0.5) {
      return {
        prompt: `Radius of $(${hx})^2+(${ky})^2=${r * r}$.`,
        accept: [String(r)],
        kind: "exact",
      };
    }
    return {
      prompt: `Center $x$-coordinate of $(${hx})^2+(${ky})^2=${r * r}$.`,
      accept: [String(h)],
      kind: "exact",
      hint: "$(x-h)$ means the center's $x$ is $h$.",
    };
  },
};

const parabolasConic: Pack = {
  id: "parabolas-conic",
  title: "Parabolas (conic)",
  blurb: "Vertex or $p$ from $(x-h)^2=4p(y-k)$.",
  band: "Ch 9",
  generate(rng) {
    const h = irand(rng, -4, 4);
    const k = irand(rng, -4, 4);
    const p = nonzero(rng, 1, 4);
    const hx = h === 0 ? "x" : h > 0 ? `x-${h}` : `x+${-h}`;
    const yk = k === 0 ? "y" : k > 0 ? `y-${k}` : `y+${-k}`;
    if (rng() < 0.5) {
      return {
        prompt: `Vertex $x$-coordinate of $(${hx})^2=${4 * p}(${yk})$.`,
        accept: [String(h)],
        kind: "exact",
      };
    }
    return {
      prompt: `$(${hx})^2=${4 * p}(${yk})$. $p=$`,
      accept: [String(p)],
      kind: "exact",
      hint: "The coefficient of the linear factor is $4p$.",
    };
  },
};

const ellipses: Pack = {
  id: "ellipses",
  title: "Ellipses",
  blurb: "Read $a$ or $b$ from $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$.",
  band: "Ch 9",
  generate(rng) {
    const a = irand(rng, 3, 8);
    const b = irand(rng, 2, a - 1);
    if (rng() < 0.5) {
      return {
        prompt: `$\\dfrac{x^2}{${a * a}}+\\dfrac{y^2}{${b * b}}=1$. $a=$`,
        accept: [String(a)],
        kind: "exact",
        hint: "For a horizontal major axis, $a$ is the larger denominator's square root.",
      };
    }
    return {
      prompt: `$\\dfrac{x^2}{${a * a}}+\\dfrac{y^2}{${b * b}}=1$. $b=$`,
      accept: [String(b)],
      kind: "exact",
    };
  },
};

const hyperbolas: Pack = {
  id: "hyperbolas",
  title: "Hyperbolas",
  blurb: "From $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$: $a$, a vertex, or the asymptote slope $b/a$.",
  band: "Ch 9",
  generate(rng) {
    const pair = pick(rng, [
      [3, 2],
      [4, 3],
      [5, 3],
      [5, 4],
      [6, 2],
      [6, 4],
    ] as const);
    const a = pair[0];
    const b = pair[1];
    const eq = `\\dfrac{x^2}{${a * a}}-\\dfrac{y^2}{${b * b}}=1`;
    const mode = pick(rng, ["a", "b", "slope", "vertex"] as const);
    if (mode === "a") {
      return {
        prompt: `$${eq}$. $a=$`,
        accept: [String(a)],
        kind: "exact",
        hint: "$a^2$ sits under $x^2$ when the hyperbola opens left-right.",
      };
    }
    if (mode === "b") {
      return {
        prompt: `$${eq}$. $b=$`,
        accept: [String(b)],
        kind: "exact",
      };
    }
    if (mode === "vertex") {
      return {
        prompt: `$${eq}$. Right-hand vertex, $x$-coordinate.`,
        accept: [String(a)],
        kind: "exact",
        hint: "Vertices are $(\\pm a,0)$.",
      };
    }
    const slope = frac(b, a);
    return {
      prompt: `$${eq}$. Positive slope of an asymptote (that is $b/a$).`,
      accept: [fmtF(slope)],
      kind: "exact",
      hint: "Asymptotes of $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ are $y=\\pm\\frac{b}{a}x$.",
      explain: `$a=${a}$, $b=${b}$, so $b/a=${fmtF(slope)}$.`,
    };
  },
};

const conics: Pack = {
  id: "conics",
  title: "Conics (mixed)",
  blurb: "Read $r$, $a$, or an asymptote slope from standard form.",
  band: "Ch 9",
  generate(rng) {
    return pick(rng, [circles, ellipses, hyperbolas]).generate(rng);
  },
};

export const packs: Pack[] = [
  classifyReals,
  linearEq,
  inequalities,
  absValue,
  powersRoots,
  functions,
  slopeLine,
  systems,
  complexPack,
  takeRoots,
  factorQuad,
  completeSquare,
  vertex,
  absFn,
  composition,
  sequences,
  polyOps,
  polyDiv,
  factorPoly,
  rationalRoot,
  polyGraph,
  polyIneq,
  rationalSimp,
  rationalAdd,
  rationalMul,
  rationalGraph,
  rationalEq,
  rationalIneq,
  inverse,
  explog,
  expEval,
  logEval,
  expEq,
  logEq,
  logFn,
  growth,
  transforms,
  powerFn,
  sqrtFn,
  cubeRoot,
  piecewise,
  conics,
  circles,
  parabolasConic,
  ellipses,
  hyperbolas,
];

export function getPack(id: string): Pack | undefined {
  return packs.find((p) => p.id === id);
}

export { addF, subF, mulF, divF };
