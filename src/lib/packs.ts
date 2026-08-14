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
      prompt: `Solve ${a}x + ${b} = ${c}.`,
      promptTex: `${a}x ${b < 0 ? "" : "+"} ${b} = ${c}`,
      accept: [String(x)],
      kind: "exact",
      hint: "Subtract the constant, then divide by the coefficient.",
      explain: `x = (${c} − ${b}) / ${a} = ${x}.`,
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
      prompt: `Solve |x − (${c})| = ${k}. Smaller solution.`,
      promptTex: `|x-(${c})|=${k}`,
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
        prompt: `${b}^${e} =`,
        accept: [String(b ** e)],
        kind: "exact",
      };
    }
    const root = irand(rng, 2, 8);
    return {
      prompt: `√${root * root} =`,
      accept: [String(root)],
      kind: "exact",
      hint: "Principal (non-negative) square root.",
    };
  },
};

const functions: Pack = {
  id: "functions",
  title: "Function values",
  blurb: "Evaluate f(x) = mx + b and simple piecewise prompts.",
  band: "Ch 2",
  generate(rng) {
    const m = nonzero(rng, -5, 5);
    const b = irand(rng, -6, 6);
    const x = irand(rng, -4, 6);
    return {
      prompt: `f(x) = ${m}x + ${b}. f(${x}) =`,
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
      prompt: `Vertex x-coordinate of y = |${inside}| ${k < 0 ? "−" : "+"} ${Math.abs(k)}.`,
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
      prompt: `f(x)=${a}x+${b}, g(x)=${c}x+${d}. (g∘f)(${x}) =`,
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
        prompt: `Arithmetic: a₁=${a1}, d=${d}. a_${n} =`,
        accept: [String(a1 + (n - 1) * d)],
        kind: "exact",
      };
    }
    const a1 = pick(rng, [1, 2, 3, 4, 5]);
    const r = pick(rng, [2, 3, -2]);
    const n = irand(rng, 3, 6);
    return {
      prompt: `Geometric: a₁=${a1}, r=${r}. a_${n} =`,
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
  blurb: "Clear a simple LCD. One rational solution.",
  band: "Ch 6",
  generate(rng) {
    const x = nonzero(rng, 2, 8);
    return {
      prompt: `Solve 1/x = 1/${x}. x =`,
      accept: [String(x)],
      kind: "exact",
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
  blurb: "Exact powers and log definition.",
  band: "Ch 7",
  generate(rng) {
    const b = pick(rng, [2, 3, 5, 10]);
    const e = irand(rng, 1, 4);
    const val = b ** e;
    if (rng() < 0.5) {
      return {
        prompt: `${b}^${e} =`,
        accept: [String(val)],
        kind: "exact",
      };
    }
    return {
      prompt: `log_${b}(${val}) =`,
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
        prompt: `y = (${inside})² is shifted how many units ${dir}?`,
        accept: [String(h)],
        kind: "exact",
      };
    }
    const a = pick(rng, [2, 3, 4, 5]);
    return {
      prompt: `y = ${a} f(x) is a vertical stretch by what factor?`,
      accept: [String(a)],
      kind: "exact",
    };
  },
};

const conics: Pack = {
  id: "conics",
  title: "Conics",
  blurb: "Read r, a, or a center coordinate from standard form.",
  band: "Ch 9",
  generate(rng) {
    const mode = pick(rng, ["circle", "ellipse", "hyper"] as const);
    if (mode === "circle") {
      const r = irand(rng, 2, 9);
      const h = irand(rng, -4, 4);
      const k = irand(rng, -4, 4);
      return {
        prompt: `Radius of (x−${h})² + (y−${k})² = ${r * r}.`,
        accept: [String(r)],
        kind: "exact",
      };
    }
    const a = irand(rng, 3, 8);
    const b = irand(rng, 2, a - 1);
    if (mode === "ellipse") {
      return {
        prompt: `x²/${a * a} + y²/${b * b} = 1. a =`,
        accept: [String(a)],
        kind: "exact",
        hint: "a is the larger denominator’s square root for a horizontal major axis.",
      };
    }
    return {
      prompt: `x²/${a * a} − y²/${b * b} = 1. Positive asymptote slope.`,
      accept: [fmtF(frac(b, a))],
      kind: "exact",
    };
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
  rationalSimp,
  rationalGraph,
  rationalEq,
  inverse,
  explog,
  transforms,
  conics,
];

export function getPack(id: string): Pack | undefined {
  return packs.find((p) => p.id === id);
}

export { addF, subF, mulF, divF };
