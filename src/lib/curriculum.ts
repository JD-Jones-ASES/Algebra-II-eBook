export type IdeaKind = "term" | "property" | "caution" | "note";

export type Idea = {
  kind: IdeaKind;
  title: string;
  text: string;
  tex?: string;
};

export type Checkpoint = {
  prompt: string;
  promptTex?: string;
  accept: string | string[];
  hint?: string;
  kind?: "exact" | "interval" | "set" | "text";
};

export type LabId =
  | "number-line"
  | "linear"
  | "quadratic"
  | "complex"
  | "function"
  | "polynomial"
  | "rational"
  | "explog"
  | "transform"
  | "conic"
  | "piecewise";

export type Section = {
  id: string;
  ch: number;
  n: number;
  title: string;
  why: string;
  ideas: Idea[];
  lab: LabId;
  labPrompt: string;
  pack: string;
  checkpoints: Checkpoint[];
  bookCue: string;
};

export type Chapter = {
  n: number;
  title: string;
  slug: string;
  blurb: string;
  color: string;
  sections: Section[];
};

export const chapters: Chapter[] = [
  {
    n: 1,
    title: "Sets and Numbers",
    slug: "01",
    color: "#3a5a8c",
    blurb:
      "Name the numbers you already use, write collections precisely, and review the equation and inequality moves the rest of the book leans on.",
    sections: [
      {
        id: "1-1",
        ch: 1,
        n: 1,
        title: "Set Notation and the Real Numbers",
        why: "Algebra talks about collections. Interval notation is the language of domains, solution sets, and later inequalities. Get the containment chain ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ in your bones and the rest of the course has a place to stand.",
        bookCue: "Open §1-1. Cover the classification table, then try it here before you look.",
        lab: "number-line",
        labPrompt: "Shade unions and intersections. Open vs closed endpoints matter.",
        pack: "classify-reals",
        ideas: [
          { kind: "term", title: "Set", text: "A well-defined collection. a ∈ A means a belongs; a ∉ A means it does not." },
          { kind: "term", title: "Number hierarchy", text: "Naturals sit inside integers, integers inside rationals, rationals inside reals. Irrationals are the reals that are not rational.", tex: "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}" },
          { kind: "property", title: "Interval notation", text: "Parentheses exclude an endpoint; brackets include it. Infinity is never closed." },
          { kind: "property", title: "Union and intersection", text: "A ∪ B is everything in either set. A ∩ B is only the overlap." },
        ],
        checkpoints: [
          { prompt: "Write −2 ≤ x < 5 in interval notation.", accept: ["[-2,5)", "[-2, 5)"], kind: "interval" },
          { prompt: "Let A = [-1, 4) and B = (2, 7]. What is A ∩ B?", accept: ["(2,4)", "(2, 4)"], kind: "interval" },
        ],
      },
      {
        id: "1-2",
        ch: 1,
        n: 2,
        title: "Solving Equations in One Variable",
        why: "Every later technique — factoring, completing the square, logs — is this same game: do the same thing to both sides until the unknown is alone. Identities and contradictions tell you when every number works, or none do.",
        bookCue: "Open §1-2. Work the fraction-clearing examples with pencil, then check a twin here.",
        lab: "linear",
        labPrompt: "A linear equation is a balance. Watch both sides as you isolate x.",
        pack: "linear-eq",
        ideas: [
          { kind: "term", title: "Linear equation", text: "An equation that can be written ax + b = 0 with a ≠ 0. Exactly one solution." },
          { kind: "property", title: "Clear fractions", text: "Multiply through by the LCD so every denominator disappears, then solve as usual." },
          { kind: "term", title: "Identity / contradiction", text: "0 = 0 (or a true statement) means every real is a solution. 0 = 1 means none are." },
        ],
        checkpoints: [
          { prompt: "Solve 3x − 7 = 8.", accept: ["5"], kind: "exact" },
          { prompt: "Solve (x/2) + 3 = 7.", accept: ["8"], kind: "exact" },
        ],
      },
      {
        id: "1-3",
        ch: 1,
        n: 3,
        title: "Solving Inequalities in One Variable",
        why: "The algebra matches equations until you multiply or divide by a negative — then the inequality flips. Compound inequalities are two statements sharing one variable; the number line makes the ‘and’ vs ‘or’ visible.",
        bookCue: "Open §1-3. Graph each compound inequality in the book, then rebuild one on the lab.",
        lab: "number-line",
        labPrompt: "Graph a compound inequality. ‘And’ is overlap; ‘or’ is everything covered.",
        pack: "inequalities",
        ideas: [
          { kind: "caution", title: "Flip the sign", text: "Multiplying or dividing both sides by a negative reverses the inequality." },
          { kind: "property", title: "Compound and / or", text: "a < x < b is an intersection. x < a or x > b is a union, often written with ∪." },
        ],
        checkpoints: [
          { prompt: "Solve −2x > 6. Give the interval.", accept: ["(-infty,-3)", "(-∞,-3)", "x<-3"], kind: "interval" },
          { prompt: "Write −1 ≤ x < 4 as an interval.", accept: ["[-1,4)", "[-1, 4)"], kind: "interval" },
        ],
      },
      {
        id: "1-4",
        ch: 1,
        n: 4,
        title: "Absolute Value Equations and Inequalities",
        why: "Absolute value is distance from zero. That single picture turns |A| = k into two equations, |A| = |B| into A = B or A = −B, and the inequalities into ‘inside a band’ or ‘outside a band’.",
        bookCue: "Open §1-4. The distance picture is the whole section — keep it next to the lab.",
        lab: "number-line",
        labPrompt: "Mark the two points at distance k from a center. That is |x − c| = k.",
        pack: "abs-value",
        ideas: [
          { kind: "term", title: "Absolute value", text: "|x| is the distance from x to 0. Always ≥ 0.", tex: "|x| = \\begin{cases} x & x\\ge 0 \\\\ -x & x<0 \\end{cases}" },
          { kind: "property", title: "|A| = k (k > 0)", text: "A = k or A = −k. If k = 0, one solution; if k < 0, none." },
          { kind: "property", title: "|A| < k", text: "The inside: −k < A < k. |A| > k is the outside: A < −k or A > k." },
          { kind: "caution", title: "Extraneous solutions", text: "If you isolate an absolute value by squaring or by rewriting, check in the original equation." },
        ],
        checkpoints: [
          { prompt: "Solve |x − 3| = 5. List both solutions, smaller first.", accept: ["-2,8", "-2, 8"], kind: "text" },
          { prompt: "Solve |x| ≤ 2 as an interval.", accept: ["[-2,2]", "[-2, 2]"], kind: "interval" },
        ],
      },
      {
        id: "1-5",
        ch: 1,
        n: 5,
        title: "Powers and Roots",
        why: "Exponent laws are the arithmetic of later polynomials, rationals, and exponentials. Scientific notation is those laws applied to powers of ten. Rationalizing a denominator is multiplying by a well-chosen 1.",
        bookCue: "Open §1-5. Recite the exponent rules before you look; then check the book’s list.",
        lab: "function",
        labPrompt: "Compare y = x² and y = √x. Domain of the root is [0, ∞).",
        pack: "powers-roots",
        ideas: [
          { kind: "property", title: "Exponent rules", text: "$a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $a^m/a^n = a^{m-n}$, $a^0 = 1$, $a^{-n} = 1/a^n$ ($a \\neq 0$)." },
          { kind: "term", title: "Principal square root", text: "√a for a ≥ 0 is the non-negative number whose square is a." },
          { kind: "term", title: "Rationalize", text: "Multiply numerator and denominator by a conjugate or root so no radical remains below." },
        ],
        checkpoints: [
          { prompt: "Simplify 2^3 · 2^4.", accept: ["128", "2^7"], kind: "exact" },
          { prompt: "Rationalize $1/\\sqrt{2}$.", accept: ["sqrt(2)/2", "\\sqrt{2}/2", "√2/2"], kind: "text", hint: "A fraction with a radical, such as $\\sqrt{2}/2$." },
        ],
      },
    ],
  },
  {
    n: 2,
    title: "Linear Functions",
    slug: "02",
    color: "#2f6f4f",
    blurb:
      "A function is a reliable machine: one input, one output. Lines are the first family — slope, intercepts, models, and two-at-a-time systems.",
    sections: [
      {
        id: "2-1",
        ch: 2,
        n: 1,
        title: "Function Basics",
        why: "The rest of the book is function families. The vertical-line test, domain from a formula, piecewise definitions, and one-to-one (needed later for inverses) all start here.",
        bookCue: "Open §2-1. Use the vertical-line test on every graph in the section.",
        lab: "function",
        labPrompt: "Plot a relation. If any vertical line hits twice, it is not a function.",
        pack: "functions",
        ideas: [
          { kind: "term", title: "Function", text: "A relation in which each input has exactly one output." },
          { kind: "term", title: "Vertical line test", text: "A graph is a function iff no vertical line meets it more than once." },
          { kind: "term", title: "One-to-one", text: "Different inputs give different outputs. Horizontal-line test on the graph." },
        ],
        checkpoints: [
          { prompt: "If f(x) = 2x − 5, what is f(4)?", accept: ["3"], kind: "exact" },
          { prompt: "Domain of f(x) = 1/(x−2), in interval notation (union).", accept: ["(-infty,2)u(2,infty)", "(-infty,2)U(2,infty)", "x≠2"], kind: "interval" },
        ],
      },
      {
        id: "2-2",
        ch: 2,
        n: 2,
        title: "Slopes of Lines",
        why: "Slope is the constant rate of change. Parallel lines share it; perpendicular lines have slopes that multiply to −1. Collinear points are three points with the same pairwise slope.",
        bookCue: "Open §2-2. Compute each slope two ways — rise/run and the formula — and match.",
        lab: "linear",
        labPrompt: "Drag the slope. Parallel means equal m; perpendicular means m₁m₂ = −1.",
        pack: "slope-line",
        ideas: [
          { kind: "term", title: "Slope", text: "m = (y₂ − y₁)/(x₂ − x₁). Rise over run. Vertical lines have undefined slope.", tex: "m=\\dfrac{y_2-y_1}{x_2-x_1}" },
          { kind: "property", title: "Parallel / perpendicular", text: "Parallel: same slope. Perpendicular: m₂ = −1/m₁ (neither vertical)." },
        ],
        checkpoints: [
          { prompt: "Slope through (1, 2) and (4, 8).", accept: ["2"], kind: "exact" },
          { prompt: "A line perpendicular to y = 2x + 1 has slope…", accept: ["-1/2", "-0.5"], kind: "exact" },
        ],
      },
      {
        id: "2-3",
        ch: 2,
        n: 3,
        title: "Linear Functions",
        why: "Point-slope, slope-intercept, and standard form are the same line in different clothes. Graphing by intercepts is the fastest sketch when both intercepts are clean.",
        bookCue: "Open §2-3. Convert one book example through all three forms.",
        lab: "linear",
        labPrompt: "Match slope-intercept to the graph. Change b and watch the intercept slide.",
        pack: "slope-line",
        ideas: [
          { kind: "term", title: "Slope-intercept", text: "y = mx + b. m is slope; b is the y-intercept." },
          { kind: "term", title: "Point-slope", text: "y − y₁ = m(x − x₁). Best when you have a point and a slope." },
          { kind: "term", title: "Standard form", text: "Ax + By = C, usually A, B, C integers, A ≥ 0." },
        ],
        checkpoints: [
          { prompt: "y-intercept of y = −3x + 7.", accept: ["7"], kind: "exact" },
          { prompt: "Equation of the line through (0, 4) with slope −1. Use y=mx+b.", accept: ["y=-x+4", "y = -x + 4"], kind: "text" },
        ],
      },
      {
        id: "2-4",
        ch: 2,
        n: 4,
        title: "Modeling with Linear Functions",
        why: "Slope is a rate with units; the intercept is a starting amount. Direct variation is the special case y = kx through the origin.",
        bookCue: "Open §2-4. For each word problem, name what m and b mean in a sentence.",
        lab: "linear",
        labPrompt: "Fit a line to a story: intercept = start, slope = rate.",
        pack: "slope-line",
        ideas: [
          { kind: "term", title: "Direct variation", text: "y = kx. The graph is a line through the origin; k = y/x." },
          { kind: "note", title: "Interpret", text: "Always answer ‘what does the slope mean?’ in the units of the problem." },
        ],
        checkpoints: [
          { prompt: "If y varies directly as x and y = 12 when x = 3, what is k?", accept: ["4"], kind: "exact" },
          { prompt: "Then y when x = 7?", accept: ["28"], kind: "exact" },
        ],
      },
      {
        id: "2-5",
        ch: 2,
        n: 5,
        title: "Systems of Linear Equations",
        why: "Two lines: one point, none, or infinitely many. Substitution and elimination are the same logic — replace an unknown with an equal expression — written two ways.",
        bookCue: "Open §2-5. Classify each system before you solve it.",
        lab: "linear",
        labPrompt: "Two lines. Independent, inconsistent, or dependent — read it off the graph, then algebra.",
        pack: "systems",
        ideas: [
          { kind: "term", title: "System", text: "Two or more equations considered together. A solution satisfies every equation." },
          { kind: "property", title: "Three cases", text: "One solution (intersecting), none (parallel distinct), infinitely many (same line)." },
        ],
        checkpoints: [
          { prompt: "Solve $x+y=5$, $x-y=1$. $x=$", accept: ["3"], kind: "exact" },
          { prompt: "Same system: enter y.", accept: ["2"], kind: "exact" },
        ],
      },
    ],
  },
  {
    n: 3,
    title: "Quadratic Equations and Functions",
    slug: "03",
    color: "#b5651d",
    blurb:
      "Extend the number system to ℂ, then solve every quadratic — roots, factoring, completing the square, the formula — and read the parabola as a function.",
    sections: [
      {
        id: "3-1",
        ch: 3,
        n: 1,
        title: "The Complex Number System",
        why: "x² = −1 has no real solution. Adjoin i with i² = −1 and you get a field: add, subtract, multiply, divide. The conjugate is the tool that divides and that later proves the quadratic formula always works.",
        bookCue: "Open §3-1. Plot each example on the complex plane as you read.",
        lab: "complex",
        labPrompt: "a + bi is the point (a, b). |z| is the distance from the origin.",
        pack: "complex",
        ideas: [
          { kind: "term", title: "Imaginary unit", text: "i² = −1. Powers of i cycle every four: i, −1, −i, 1." },
          { kind: "term", title: "Complex number", text: "z = a + bi with a, b real. a is the real part; b the imaginary part." },
          { kind: "term", title: "Conjugate / modulus", text: "conjugate(a+bi) = a−bi. |z| = √(a²+b²). z · conjugate(z) = |z|²." },
        ],
        checkpoints: [
          { prompt: "i² =", accept: ["-1"], kind: "exact" },
          { prompt: "$(2+3i)+(1-5i)=$", accept: ["3-2i", "3 + -2i"], kind: "text", hint: "Form $a+bi$." },
        ],
      },
      {
        id: "3-2",
        ch: 3,
        n: 2,
        title: "Solving Equations by Taking Roots",
        why: "If x² = c, then x = ±√c (and into the complexes when c < 0). Isolate a square or higher even power, then take roots. Geometry problems (Pythagoras, area) often land here.",
        bookCue: "Open §3-2. Remember both signs when the index is even.",
        lab: "quadratic",
        labPrompt: "x² = c is a horizontal line cutting a parabola — two, one, or no real points.",
        pack: "take-roots",
        ideas: [
          { kind: "property", title: "Square-root property", text: "If x² = c, then x = ±√c. If (ax+b)² = c, same idea after a shift." },
          { kind: "caution", title: "Even roots", text: "Even-index real roots need a non-negative radicand. Odd roots are fine for negatives." },
        ],
        checkpoints: [
          { prompt: "Solve x² = 49. Positive solution.", accept: ["7"], kind: "exact" },
          { prompt: "Solve (x−2)² = 9. Smaller solution.", accept: ["-1"], kind: "exact" },
        ],
      },
      {
        id: "3-3",
        ch: 3,
        n: 3,
        title: "Factoring Expressions",
        why: "Factoring is rewriting a sum as a product. GCF first, then trinomials, then special products. Later, the zero-product property turns those factors into solutions.",
        bookCue: "Open §3-3. Always pull the GCF before you hunt a pair of numbers.",
        lab: "quadratic",
        labPrompt: "A factored quadratic (x−r)(x−s) has x-intercepts r and s.",
        pack: "factor-quad",
        ideas: [
          { kind: "property", title: "GCF first", text: "Factor out the greatest common factor of every term before anything else." },
          { kind: "property", title: "Special products", text: "Difference of squares, perfect-square trinomials. Recognize them on sight." },
        ],
        checkpoints: [
          { prompt: "Factor $x^2+5x+6$.", accept: ["(x+2)(x+3)", "(x+3)(x+2)"], kind: "text" },
          { prompt: "Factor x² − 16.", accept: ["(x-4)(x+4)", "(x+4)(x-4)"], kind: "text" },
        ],
      },
      {
        id: "3-4",
        ch: 3,
        n: 4,
        title: "Solving Equations by Factoring",
        why: "If a product is zero, a factor is zero. Move everything to one side, factor, set each factor to zero. Higher-degree equations are the same idea with more factors.",
        bookCue: "Open §3-4. Standard form first — never factor across an equals sign.",
        lab: "quadratic",
        labPrompt: "Zeros of the graph are solutions of y = 0.",
        pack: "factor-quad",
        ideas: [
          { kind: "property", title: "Zero-product property", text: "If AB = 0, then A = 0 or B = 0 (or both)." },
          { kind: "caution", title: "One side zero", text: "You can only use the zero-product property when one side is 0." },
        ],
        checkpoints: [
          { prompt: "Solve x² − 5x + 6 = 0. Smaller root.", accept: ["2"], kind: "exact" },
          { prompt: "Larger root of the same equation.", accept: ["3"], kind: "exact" },
        ],
      },
      {
        id: "3-5",
        ch: 3,
        n: 5,
        title: "Completing the Square",
        why: "Completing the square turns ax²+bx+c into a perfect square plus a constant — the bridge to vertex form and the derivation of the quadratic formula. The discriminant then classifies the roots without solving.",
        bookCue: "Open §3-5. Derive the quadratic formula once with the book closed, then check.",
        lab: "quadratic",
        labPrompt: "Slide b and watch the square complete. The discriminant is b²−4ac.",
        pack: "complete-square",
        ideas: [
          { kind: "property", title: "Complete the square", text: "x² + bx becomes (x + b/2)² − (b/2)²." },
          { kind: "term", title: "Discriminant", text: "Δ = b² − 4ac. Positive: two real. Zero: one real. Negative: two complex conjugates.", tex: "\\Delta=b^2-4ac" },
          { kind: "property", title: "Quadratic formula", text: "x = (−b ± √Δ) / (2a).", tex: "x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}" },
        ],
        checkpoints: [
          { prompt: "Discriminant of x² − 4x + 1.", accept: ["12"], kind: "exact" },
          { prompt: "Solve x² = 2x + 3 using the formula. Smaller root.", accept: ["-1"], kind: "exact" },
        ],
      },
      {
        id: "3-6",
        ch: 3,
        n: 6,
        title: "Quadratic Functions and Vertex Form",
        why: "y = a(x−h)² + k is a parabola with vertex (h, k). Completing the square (or h = −b/(2a)) converts standard form. The sign of a is the open direction; |a| is the stretch.",
        bookCue: "Open §3-6. Convert each standard-form example to vertex form by hand.",
        lab: "quadratic",
        labPrompt: "Standard, vertex, and factored form are the same curve. Match the vertex.",
        pack: "vertex",
        ideas: [
          { kind: "term", title: "Vertex form", text: "f(x) = a(x−h)² + k. Vertex (h, k); axis x = h." },
          { kind: "property", title: "Vertex shortcut", text: "h = −b/(2a), then k = f(h)." },
        ],
        checkpoints: [
          { prompt: "Vertex x-coordinate of f(x) = x² − 6x + 5.", accept: ["3"], kind: "exact" },
          { prompt: "Vertex y-coordinate of the same function.", accept: ["-4"], kind: "exact" },
        ],
      },
      {
        id: "3-7",
        ch: 3,
        n: 7,
        title: "Applications of Quadratic Functions",
        why: "Max/min of a parabola is the vertex. Projectiles, revenue, and geometry problems are the same function with different units. Draw the story, then name a, h, and k.",
        bookCue: "Open §3-7. For each application, write one sentence: what is the vertex in context?",
        lab: "quadratic",
        labPrompt: "A projectile is a downward parabola. The vertex is the high point.",
        pack: "vertex",
        ideas: [
          { kind: "term", title: "Projectile model", text: "s(t) = −(1/2)gt² + v₀t + s₀. Vertex time is −b/(2a)." },
          { kind: "note", title: "Optimization", text: "On a closed interval, check the vertex and the endpoints." },
        ],
        checkpoints: [
          { prompt: "h(t) = −16t² + 64t. Time of max height (seconds).", accept: ["2"], kind: "exact" },
          { prompt: "That maximum height.", accept: ["64"], kind: "exact" },
        ],
      },
    ],
  },
  {
    n: 4,
    title: "More on Functions",
    slug: "04",
    color: "#7a4f9c",
    blurb:
      "Absolute value, power, and square-root families; arithmetic and composition; sequences as functions on ℕ.",
    sections: [
      {
        id: "4-1",
        ch: 4,
        n: 1,
        title: "Absolute Value Functions",
        why: "y = |x| is a V. Transformations move the vertex and flip or stretch the arms. Piecewise, it is y = x for x ≥ 0 and y = −x for x < 0.",
        bookCue: "Open §4-1. Match each transformation sentence to a graph.",
        lab: "transform",
        labPrompt: "Start from |x|. Shift the vertex, then stretch.",
        pack: "abs-fn",
        ideas: [
          { kind: "term", title: "Absolute value function", text: "f(x) = |x|. Vertex at the origin; axis of symmetry the y-axis." },
          { kind: "property", title: "Vertex of |x−h|+k", text: "The V sits at (h, k)." },
        ],
        checkpoints: [
          { prompt: "Vertex of $y=|x+2|-3$.", accept: ["(-2,-3)", "(-2, -3)"], kind: "text", hint: "Form $(h,k)$." },
          { prompt: "f(x) = |x|. f(−5) =", accept: ["5"], kind: "exact" },
        ],
      },
      {
        id: "4-2",
        ch: 4,
        n: 2,
        title: "Power Functions",
        why: "y = x^n. Even n: both ends up (or both down if the coefficient is negative). Odd n: opposite ends. End behavior is the first thing you read on a polynomial graph later.",
        bookCue: "Open §4-2. Sketch y = x, x², x³, x⁴ on one pair of axes.",
        lab: "function",
        labPrompt: "Toggle even vs odd powers. Watch the ends.",
        pack: "power-fn",
        ideas: [
          { kind: "term", title: "Power function", text: "f(x) = ax^n for a constant n. Here n is a positive integer." },
          { kind: "property", title: "End behavior", text: "Even degree: same-side ends. Odd degree: opposite-side ends. Leading coefficient sets up vs down." },
        ],
        checkpoints: [
          { prompt: "As $x\\to\\infty$, $x^3\\to$?", accept: ["inf", "infty", "∞"], kind: "text", hint: "inf or -inf." },
          { prompt: "As x → −∞, x⁴ → ?", accept: ["inf", "infty", "∞"], kind: "text" },
        ],
      },
      {
        id: "4-3",
        ch: 4,
        n: 3,
        title: "Square Root Functions",
        why: "y = √x starts at the origin and grows slowly to the right. Inside the radical must be ≥ 0 — that is the domain after transformations. Horizontal shifts move that starting point.",
        bookCue: "Open §4-3. Write the domain of every transformed example before you graph.",
        lab: "function",
        labPrompt: "y = √(x−h) + k starts at (h, k) and only exists for x ≥ h.",
        pack: "sqrt-fn",
        ideas: [
          { kind: "term", title: "Square root function", text: "f(x) = √x, domain [0, ∞), range [0, ∞)." },
          { kind: "property", title: "Domain after a shift", text: "√(x−h) requires x ≥ h." },
        ],
        checkpoints: [
          { prompt: "Domain of √(x−4), interval notation.", accept: ["[4,infty)", "[4, ∞)"], kind: "interval" },
          { prompt: "√(x−4) + 1 at x = 8.", accept: ["3"], kind: "exact" },
        ],
      },
      {
        id: "4-4",
        ch: 4,
        n: 4,
        title: "Function Arithmetic and Composition",
        why: "Add, subtract, multiply, divide functions pointwise. Composition (g ∘ f)(x) = g(f(x)) feeds one machine into another. Domain of a quotient excludes zeros of the denominator; domain of a composition is wherever the inner output is legal for the outer.",
        bookCue: "Open §4-4. Compute (g ∘ f) and (f ∘ g) — they are rarely equal.",
        lab: "function",
        labPrompt: "Composition is not multiplication. Track an input through f, then g.",
        pack: "composition",
        ideas: [
          { kind: "term", title: "Arithmetic of functions", text: "(f+g)(x) = f(x)+g(x), and likewise for −, ·, and ÷ (g(x) ≠ 0)." },
          { kind: "term", title: "Composition", text: "(g ∘ f)(x) = g(f(x)). Work inside-out." },
        ],
        checkpoints: [
          { prompt: "f(x)=x+1, g(x)=2x. (g∘f)(3) =", accept: ["8"], kind: "exact" },
          { prompt: "(f∘g)(3) =", accept: ["7"], kind: "exact" },
        ],
      },
      {
        id: "4-5",
        ch: 4,
        n: 5,
        title: "Sequences",
        why: "A sequence is a function whose domain is the positive integers. Arithmetic: add d each time. Geometric: multiply by r each time. Closed forms let you jump to a_n without listing.",
        bookCue: "Open §4-5. Write both recursive and closed forms for each example.",
        lab: "function",
        labPrompt: "An arithmetic sequence is a linear function sampled at n = 1, 2, 3, …",
        pack: "sequences",
        ideas: [
          { kind: "term", title: "Arithmetic sequence", text: "a_n = a₁ + (n−1)d. Common difference d." },
          { kind: "term", title: "Geometric sequence", text: "a_n = a₁ r^{n−1}. Common ratio r." },
        ],
        checkpoints: [
          { prompt: "3, 7, 11, 15, … What is a_10?", accept: ["39"], kind: "exact" },
          { prompt: "2, 6, 18, 54, … What is a_5?", accept: ["162"], kind: "exact" },
        ],
      },
    ],
  },
  {
    n: 5,
    title: "Polynomials",
    slug: "05",
    color: "#2f6f4f",
    blurb:
      "Beyond quadratics: operations, two rounds of factoring, division, the Factor and Rational Root theorems, graphs, and sign-chart inequalities.",
    sections: [
      {
        id: "5-1",
        ch: 5,
        n: 1,
        title: "Polynomial Basics",
        why: "A polynomial is a sum of terms a_k x^k with non-negative integer powers. Degree, leading coefficient, standard form, like terms, and evaluation are the vocabulary for everything that follows.",
        bookCue: "Open §5-1. Put every example into standard form and name its degree.",
        lab: "polynomial",
        labPrompt: "Change the degree and leading coefficient. End behavior is those two facts.",
        pack: "poly-ops",
        ideas: [
          { kind: "term", title: "Polynomial", text: "a_n x^n + ⋯ + a₁x + a₀ with a_n ≠ 0. Degree n; leading coefficient a_n." },
          { kind: "term", title: "Standard form", text: "Descending powers. Combine like terms first." },
        ],
        checkpoints: [
          { prompt: "Degree of 4x³ − x + 7.", accept: ["3"], kind: "exact" },
          { prompt: "p(x) = x² − 3x + 2. p(4) =", accept: ["6"], kind: "exact" },
        ],
      },
      {
        id: "5-2",
        ch: 5,
        n: 2,
        title: "Multiplying Polynomials",
        why: "Distribute, or FOIL for two binomials. Special products (square of a binomial, difference of squares) save time and invert later when you factor.",
        bookCue: "Open §5-2. Expand each special product both ways — distribute and the shortcut.",
        lab: "polynomial",
        labPrompt: "A product of linear factors is a polynomial whose zeros you already know.",
        pack: "poly-ops",
        ideas: [
          { kind: "property", title: "FOIL / distribute", text: "Every term of the first factor meets every term of the second." },
          { kind: "property", title: "(a+b)²", text: "a² + 2ab + b². Not a² + b²." },
        ],
        checkpoints: [
          { prompt: "Expand (x+3)(x+4). Coefficient of x.", accept: ["7"], kind: "exact" },
          { prompt: "Constant term of (x+3)(x+4).", accept: ["12"], kind: "exact" },
        ],
      },
      {
        id: "5-3",
        ch: 5,
        n: 3,
        title: "Factoring I",
        why: "GCF, sum/difference of cubes, quadratic-form substitutions, multiplicity, and both flavors of trinomial. A strategy beats a pile of tricks: GCF, count terms, look for a pattern.",
        bookCue: "Open §5-3. Use the section’s strategy list as a checklist on every exercise.",
        lab: "polynomial",
        labPrompt: "A repeated factor (x−r)² touches and turns at r.",
        pack: "factor-poly",
        ideas: [
          { kind: "term", title: "Multiplicity", text: "The power of (x−r) in a factorization. Odd: the graph crosses. Even: it touches." },
          { kind: "property", title: "Sum / difference of cubes", text: "a³ ± b³ = (a ± b)(a² ∓ ab + b²)." },
        ],
        checkpoints: [
          { prompt: "Factor x³ − 8. Linear factor is (x−?).", accept: ["2"], kind: "exact" },
          { prompt: "GCF of 6x³ + 9x².", accept: ["3x^2", "3x²"], kind: "text" },
        ],
      },
      {
        id: "5-4",
        ch: 5,
        n: 4,
        title: "Polynomial Division",
        why: "Long division works like integers. Synthetic division is the same algorithm when the divisor is x − c. The Remainder Theorem says p(c) is that remainder — a fast evaluation and a test for factors.",
        bookCue: "Open §5-4. Do one long division and the matching synthetic side by side.",
        lab: "polynomial",
        labPrompt: "If p(c) = 0, then (x−c) divides p. The graph confirms a zero at c.",
        pack: "poly-div",
        ideas: [
          { kind: "term", title: "Synthetic division", text: "A compressed algorithm for dividing by x − c." },
          { kind: "property", title: "Remainder theorem", text: "p(x) = (x−c)q(x) + p(c). In particular, p(c) = 0 iff (x−c) is a factor." },
        ],
        checkpoints: [
          { prompt: "Remainder when x² − 3x + 2 is divided by x−1. (That is p(1).)", accept: ["0"], kind: "exact" },
          { prompt: "p(x) = x³ − 1. p(1) =", accept: ["0"], kind: "exact" },
        ],
      },
      {
        id: "5-5",
        ch: 5,
        n: 5,
        title: "Factoring II",
        why: "The Factor Theorem and the Rational Root Theorem turn factoring from a hunt into a finite checklist: try p/q candidates, divide, repeat. Difference of squares and cubes return as finishing moves.",
        bookCue: "Open §5-5. List the rational-root candidates before you test any.",
        lab: "polynomial",
        labPrompt: "Possible rational roots are ±(factors of constant)/(factors of leading).",
        pack: "rational-root",
        ideas: [
          { kind: "property", title: "Factor theorem", text: "(x−c) is a factor of p iff p(c) = 0." },
          { kind: "property", title: "Rational root theorem", text: "Any rational root p/q in lowest terms has p dividing the constant term and q dividing the leading coefficient." },
        ],
        checkpoints: [
          { prompt: "Possible rational roots of x³ − 4x + 3 include ±1 and ±3. Is x=1 a root? 1 or 0.", accept: ["1"], kind: "exact" },
          { prompt: "p(x)=x³−4x+3. p(−1) =", accept: ["6"], kind: "exact" },
        ],
      },
      {
        id: "5-6",
        ch: 5,
        n: 6,
        title: "Polynomial Functions and Graphs",
        why: "Zeros, multiplicity, and end behavior are enough to sketch. Odd multiplicity crosses; even touches. Leading term decides the far left and far right.",
        bookCue: "Open §5-6. Sketch each example from zeros and end behavior before you look at the figure.",
        lab: "polynomial",
        labPrompt: "Place zeros, set multiplicities, read the ends from the leading term.",
        pack: "poly-graph",
        ideas: [
          { kind: "term", title: "Zero / x-intercept", text: "p(r) = 0 iff the graph meets the x-axis at r (over the reals)." },
          { kind: "property", title: "Sketch order", text: "End behavior, zeros with multiplicity, a test point in each interval, smooth curve." },
        ],
        checkpoints: [
          { prompt: "$p(x)=(x+2)^2(x-1)$. Cross or touch at $x=-2$?", accept: ["touch"], kind: "text" },
          { prompt: "At x=1?", accept: ["cross"], kind: "text" },
        ],
      },
      {
        id: "5-7",
        ch: 5,
        n: 7,
        title: "Polynomial Inequalities",
        why: "A sign chart: factor, mark zeros (and where the expression is undefined, later), test a point in each interval, read the inequality. Applications are ‘when is this quantity positive?’",
        bookCue: "Open §5-7. Build the sign chart before you write the interval answer.",
        lab: "polynomial",
        labPrompt: "The graph is above the axis where p(x) > 0. Read the inequality off the picture.",
        pack: "poly-ineq",
        ideas: [
          { kind: "property", title: "Sign chart", text: "Critical points split the line. Signs are constant on each open interval." },
          { kind: "caution", title: "Closed vs open", text: "Include zeros when the inequality is ≥ or ≤, unless a factor cancels and leaves a hole." },
        ],
        checkpoints: [
          { prompt: "Solve $(x-1)(x+2)>0$. Write the union of intervals with U.", accept: ["(-infty,-2)U(1,infty)", "(-infty,-2)u(1,infty)"], kind: "interval" },
          { prompt: "Solve $(x-1)(x+2)\\le 0$. Interval.", accept: ["[-2,1]", "[-2, 1]"], kind: "interval" },
        ],
      },
    ],
  },
  {
    n: 6,
    title: "Rational Expressions and Functions",
    slug: "06",
    color: "#a23b2d",
    blurb:
      "Quotients of polynomials: simplify, combine, multiply, divide; then graph with asymptotes and holes; then equations and inequalities.",
    sections: [
      {
        id: "6-1",
        ch: 6,
        n: 1,
        title: "Simplifying Rational Expressions",
        why: "A rational expression is a polynomial over a polynomial. Domain exclusions are the zeros of the original denominator — cancel after you have named them. Cancel factors, never terms.",
        bookCue: "Open §6-1. Write the domain of each example before you cancel.",
        lab: "rational",
        labPrompt: "A cancelled factor can leave a hole. The simplified formula is not the whole story.",
        pack: "rational-simp",
        ideas: [
          { kind: "term", title: "Rational expression", text: "P(x)/Q(x) with Q not the zero polynomial." },
          { kind: "term", title: "Domain restriction", text: "Exclude every x that makes the original denominator zero." },
          { kind: "caution", title: "Cancel factors", text: "You may cancel a common factor, not a summand. (x+2)/2 is not x." },
        ],
        checkpoints: [
          { prompt: "Domain restriction of (x+1)/(x−3). The excluded value.", accept: ["3"], kind: "exact" },
          { prompt: "Simplify (x²−1)/(x−1) for x≠1. The linear result (mx+b).", accept: ["x+1"], kind: "text" },
        ],
      },
      {
        id: "6-2",
        ch: 6,
        n: 2,
        title: "Adding and Subtracting Rational Expressions",
        why: "Same denominator: add numerators. Different: LCD of the factored denominators, build each fraction, then add. Subtracting is adding the opposite — distribute the minus across the whole numerator.",
        bookCue: "Open §6-2. Factor every denominator before you hunt an LCD.",
        lab: "rational",
        labPrompt: "The LCD is a graph of shared vertical features — common factors, not a product of leftovers.",
        pack: "rational-add",
        ideas: [
          { kind: "term", title: "LCD", text: "The least common multiple of the denominators, built from the highest power of each irreducible factor." },
          { kind: "caution", title: "The minus sign", text: "a/b − (c+d)/e needs a minus on both c and d." },
        ],
        checkpoints: [
          { prompt: "$\\dfrac{1}{x}+\\dfrac{1}{x}=$", accept: ["2/x"], kind: "text" },
          { prompt: "$\\dfrac{1}{2}+\\dfrac{1}{6}$, simplified.", accept: ["2/3"], kind: "exact" },
        ],
      },
      {
        id: "6-3",
        ch: 6,
        n: 3,
        title: "Multiplying and Dividing Rational Expressions",
        why: "Multiply numerators, multiply denominators, cancel common factors. Division is multiply by the reciprocal. Factor first so cancellations are obvious.",
        bookCue: "Open §6-3. Factor every piece before you cancel across a product.",
        lab: "rational",
        labPrompt: "Multiplication does not add asymptotes the way addition can — it multiplies zeros and poles.",
        pack: "rational-mul",
        ideas: [
          { kind: "property", title: "Multiply", text: "(P/Q)·(R/S) = (PR)/(QS), then cancel." },
          { kind: "property", title: "Divide", text: "(P/Q) ÷ (R/S) = (P/Q)·(S/R), R ≠ 0." },
        ],
        checkpoints: [
          { prompt: "(2/3)·(9/4), simplified.", accept: ["3/2", "1.5"], kind: "exact" },
          { prompt: "(x/2) ÷ (x/4) for x≠0.", accept: ["2"], kind: "exact" },
        ],
      },
      {
        id: "6-4",
        ch: 6,
        n: 4,
        title: "Graphing Rational Functions: Part 1",
        why: "Intercepts and a first sketch. y-intercept is f(0) when it exists. x-intercepts are zeros of the numerator that are not also zeros of the denominator.",
        bookCue: "Open §6-4. List intercepts before you think about asymptotes.",
        lab: "rational",
        labPrompt: "Plot intercepts first. The curve has to get from one feature to the next.",
        pack: "rational-graph",
        ideas: [
          { kind: "term", title: "Vertical asymptote", text: "A line x = c the graph approaches when the denominator is zero and the factor does not cancel." },
          { kind: "term", title: "Horizontal asymptote", text: "A line y = L that the graph approaches as x → ±∞. Compare degrees." },
        ],
        checkpoints: [
          { prompt: "f(x) = (x−1)/(x−2). x-intercept.", accept: ["1"], kind: "exact" },
          { prompt: "y-intercept of the same f (as a fraction).", accept: ["1/2", "0.5"], kind: "exact" },
        ],
      },
      {
        id: "6-5",
        ch: 6,
        n: 5,
        title: "Graphing Rational Functions: Part 2",
        why: "Holes from cancelled factors. Horizontal vs oblique (slant) asymptotes from the degree comparison or from polynomial division. Sign analysis between the vertical features finishes the sketch.",
        bookCue: "Open §6-5. For each example, decide hole vs vertical asymptote before you divide.",
        lab: "rational",
        labPrompt: "Cancel a common factor: the vertical line becomes a hole. Raise the numerator degree: a slant appears.",
        pack: "rational-graph",
        ideas: [
          { kind: "term", title: "Hole", text: "A cancelled common factor (x−c) leaves a removable discontinuity at x = c." },
          { kind: "term", title: "Oblique asymptote", text: "When deg(num) = deg(den)+1, divide; the quotient (ignoring remainder) is a slant line." },
        ],
        checkpoints: [
          { prompt: "f(x)=(x²−1)/(x−1). Hole at x =", accept: ["1"], kind: "exact" },
          { prompt: "Horizontal asymptote of (2x+1)/(x−3). The y-value.", accept: ["2"], kind: "exact" },
        ],
      },
      {
        id: "6-6",
        ch: 6,
        n: 6,
        title: "Rational Equations and Applications",
        why: "Clear the LCD, solve the polynomial equation, then throw out any candidate that was excluded from the domain. Work, rate, and mixture problems are rational equations in costume.",
        bookCue: "Open §6-6. Check every algebraic solution in the original equation.",
        lab: "rational",
        labPrompt: "An extraneous root often sits on a vertical asymptote — the LCD that you multiplied by.",
        pack: "rational-eq",
        ideas: [
          { kind: "term", title: "Rational equation", text: "An equation containing a rational expression. Solutions must lie in the domain." },
          { kind: "caution", title: "Extraneous", text: "Multiplying by an expression that can be zero invents solutions. Check." },
        ],
        checkpoints: [
          { prompt: "Solve 1/x = 1/2. x =", accept: ["2"], kind: "exact" },
          { prompt: "Solve 1/(x−1) = 2. x =", accept: ["3/2", "1.5"], kind: "exact" },
        ],
      },
      {
        id: "6-7",
        ch: 6,
        n: 7,
        title: "Rational Inequalities",
        why: "Sign chart again, but now critical points include zeros of the denominator. Never multiply both sides by a variable expression whose sign you do not know — move to one side and use a single fraction.",
        bookCue: "Open §6-7. One fraction, one sign chart, then read.",
        lab: "rational",
        labPrompt: "The graph is positive where it sits above the x-axis, and undefined on its vertical asymptotes.",
        pack: "rational-ineq",
        ideas: [
          { kind: "property", title: "One side zero", text: "Bring everything to one side, combine, factor numerator and denominator, then chart signs." },
          { kind: "caution", title: "Open at poles", text: "Vertical asymptotes are never included in the solution set." },
        ],
        checkpoints: [
          { prompt: "Solve $1/x > 0$. Interval.", accept: ["(0,infty)", "(0, ∞)"], kind: "interval" },
          { prompt: "Solve $1/(x-2)<0$. Interval.", accept: ["(-infty,2)", "(-∞,2)"], kind: "interval" },
        ],
      },
    ],
  },
  {
    n: 7,
    title: "Exponential and Logarithmic Functions",
    slug: "07",
    color: "#3a5a8c",
    blurb:
      "Inverses first, then b^x and log_b, the laws, the equations, the graphs, and growth, decay, and scales.",
    sections: [
      {
        id: "7-1",
        ch: 7,
        n: 1,
        title: "Inverse Functions",
        why: "A one-to-one function has an inverse that swaps inputs and outputs. Algebraically: swap x and y, solve for y. Graphically: reflect across y = x. Logs exist because exponentials are one-to-one.",
        bookCue: "Open §7-1. Verify f(f⁻¹(x)) = x on every example.",
        lab: "explog",
        labPrompt: "Reflect a graph across y = x. Domain and range swap.",
        pack: "inverse",
        ideas: [
          { kind: "term", title: "Inverse function", text: "f⁻¹ satisfies f(f⁻¹(x)) = x and f⁻¹(f(x)) = x on the appropriate domains." },
          { kind: "property", title: "Find it", text: "Replace f(x) by y, swap x and y, solve for y, rename y as f⁻¹(x)." },
        ],
        checkpoints: [
          { prompt: "f(x)=2x+1. f⁻¹(7) =", accept: ["3"], kind: "exact" },
          { prompt: "f(x)=x³. f⁻¹(8) =", accept: ["2"], kind: "exact" },
        ],
      },
      {
        id: "7-2",
        ch: 7,
        n: 2,
        title: "Exponential Functions",
        why: "f(x) = b^x (b > 0, b ≠ 1) has domain ℝ, range (0, ∞), and y-intercept 1. The natural base e is the base that makes calculus later clean; compound interest is already an exponential.",
        bookCue: "Open §7-2. Compare b > 1 (growth) with 0 < b < 1 (decay) on one pair of axes.",
        lab: "explog",
        labPrompt: "Change the base. Growth vs decay is whether b is bigger than 1.",
        pack: "exp-eval",
        ideas: [
          { kind: "term", title: "Exponential function", text: "f(x) = b^x, b > 0, b ≠ 1. Horizontal asymptote y = 0." },
          { kind: "term", title: "Natural base e", text: "e ≈ 2.71828…. Continuous compounding uses e^{rt}." },
        ],
        checkpoints: [
          { prompt: "2^5 =", accept: ["32"], kind: "exact" },
          { prompt: "y-intercept of y = 3^x.", accept: ["1"], kind: "exact" },
        ],
      },
      {
        id: "7-3",
        ch: 7,
        n: 3,
        title: "Logarithms",
        why: "log_b a is the exponent you put on b to get a. Common log is base 10; natural log is base e. The laws are the exponent laws, rewritten. Change of base lets a calculator do any log.",
        bookCue: "Open §7-3. Translate every log statement into an exponential and back.",
        lab: "explog",
        labPrompt: "y = log_b x is the reflection of y = b^x across y = x.",
        pack: "log-eval",
        ideas: [
          { kind: "term", title: "Logarithm", text: "log_b a = c means b^c = a (a > 0, b > 0, b ≠ 1)." },
          { kind: "property", title: "Log laws", text: "log(xy)=log x+log y, log(x/y)=log x−log y, log(x^k)=k log x." },
          { kind: "property", title: "Change of base", text: "log_b a = log_k a / log_k b for any legal k." },
        ],
        checkpoints: [
          { prompt: "log_2 8 =", accept: ["3"], kind: "exact" },
          { prompt: "log_10 1000 =", accept: ["3"], kind: "exact" },
        ],
      },
      {
        id: "7-4",
        ch: 7,
        n: 4,
        title: "Exponential Equations",
        why: "Same base: set exponents equal. Different bases: take a log of both sides and use log(b^x) = x log b. Always check the domain — exponentials are never a problem, but later logs will be.",
        bookCue: "Open §7-4. Try same-base first; logs are the backup, not the first move.",
        lab: "explog",
        labPrompt: "b^x = c is the intersection of an exponential with a horizontal line.",
        pack: "exp-eq",
        ideas: [
          { kind: "property", title: "Same base", text: "If b^u = b^v then u = v (b > 0, b ≠ 1)." },
          { kind: "property", title: "Take logs", text: "b^x = c ⇒ x = log_b c = ln c / ln b." },
        ],
        checkpoints: [
          { prompt: "Solve 2^x = 32. x =", accept: ["5"], kind: "exact" },
          { prompt: "Solve 9^x = 3. x =", accept: ["1/2", "0.5"], kind: "exact" },
        ],
      },
      {
        id: "7-5",
        ch: 7,
        n: 5,
        title: "Logarithmic Equations",
        why: "Condense with the log laws, then exponentiate. Or change to exponential form immediately. Check: every log argument must stay positive, and bases stay legal.",
        bookCue: "Open §7-5. Domain first, then algebra, then check.",
        lab: "explog",
        labPrompt: "A log equation is only alive where every argument is positive.",
        pack: "log-eq",
        ideas: [
          { kind: "property", title: "Exponential form", text: "log_b a = c ⇔ b^c = a." },
          { kind: "caution", title: "Check arguments", text: "Reject any candidate that makes a log argument ≤ 0." },
        ],
        checkpoints: [
          { prompt: "Solve log_2 x = 3. x =", accept: ["8"], kind: "exact" },
          { prompt: "Solve ln x = 0. x =", accept: ["1"], kind: "exact" },
        ],
      },
      {
        id: "7-6",
        ch: 7,
        n: 6,
        title: "Logarithmic Functions",
        why: "y = log_b x has domain (0, ∞), vertical asymptote x = 0, x-intercept 1. Transformations move the asymptote and the intercept the same way they move any graph.",
        bookCue: "Open §7-6. Sketch y = log₂ x and its three basic transformations.",
        lab: "explog",
        labPrompt: "Shift log_b(x−h): the vertical asymptote moves to x = h.",
        pack: "log-fn",
        ideas: [
          { kind: "term", title: "Logarithmic function", text: "f(x) = log_b x, inverse of b^x. Domain (0, ∞), range ℝ." },
          { kind: "property", title: "Asymptote", text: "x = 0 for the parent; x = h after a horizontal shift of h." },
        ],
        checkpoints: [
          { prompt: "x-intercept of y = log_3 x.", accept: ["1"], kind: "exact" },
          { prompt: "Domain of log(x−5), interval.", accept: ["(5,infty)", "(5, ∞)"], kind: "interval" },
        ],
      },
      {
        id: "7-7",
        ch: 7,
        n: 7,
        title: "Growth, Decay, and Applications",
        why: "$A = A_0 e^{kt}$ (or $A_0 b^t$). Half-life and doubling time are the same equation solved for t. Richter, decibels, and pH are logs because the underlying quantities span many orders of magnitude.",
        bookCue: "Open §7-7. Identify A₀, the base or k, and what t measures in each story.",
        lab: "explog",
        labPrompt: "Half-life is the t that cuts the graph to half its start. Doubling time is the t that doubles it.",
        pack: "growth",
        ideas: [
          { kind: "property", title: "Continuous model", text: "$A = A_0 e^{kt}$. $k > 0$ growth; $k < 0$ decay." },
          { kind: "property", title: "Half-life", text: "$A_0/2 = A_0 e^{kt} \\Rightarrow t = \\ln(1/2)/k = -\\ln 2 / k$." },
        ],
        checkpoints: [
          { prompt: "A = 100 · $2^t$. A when t = 3.", accept: ["800"], kind: "exact" },
          { prompt: "Doubling time if $A = A_0 \\cdot 2^{t/7}$. The time.", accept: ["7"], kind: "exact" },
        ],
      },
    ],
  },
  {
    n: 8,
    title: "Graphical Transformations and Other Functions",
    slug: "08",
    color: "#7a4f9c",
    blurb:
      "One toolkit — shifts, reflections, stretches — applied to every family, then cube roots, piecewise graphs, and a few exotic shapes.",
    sections: [
      {
        id: "8-1",
        ch: 8,
        n: 1,
        title: "Transformations I: Shifts and Reflections",
        why: "f(x)+k up, f(x)−k down, f(x−h) right, f(x+h) left. −f(x) flips over the x-axis; f(−x) over the y-axis. The inside change is the one students get backwards — do a table of values once.",
        bookCue: "Open §8-1. For each graph, write the transformation in words before the formula.",
        lab: "transform",
        labPrompt: "Inside vs outside. Horizontal moves feel reversed. Check with a point.",
        pack: "transforms",
        ideas: [
          { kind: "term", title: "Parent function", text: "The simplest member of a family: x, x², |x|, √x, 1/x, b^x, log_b x, …" },
          { kind: "property", title: "Shifts", text: "Outside: vertical. Inside: horizontal, opposite the sign." },
        ],
        checkpoints: [
          { prompt: "y = (x−3)² is the parabola shifted how many units right?", accept: ["3"], kind: "exact" },
          { prompt: "$y=-|x|$ is a reflection over which axis?", accept: ["x"], kind: "text", hint: "x or y." },
        ],
      },
      {
        id: "8-2",
        ch: 8,
        n: 2,
        title: "Transformations II: Stretches, Compressions, and Combined",
        why: "a·f(x) stretches vertically if |a|>1. f(bx) compresses horizontally if |b|>1. Order matters when you combine: a reliable convention is horizontal (inside) first, then reflections and stretches, then vertical shifts — or always test a point.",
        bookCue: "Open §8-2. Apply the section’s order-of-operations to one combined example.",
        lab: "transform",
        labPrompt: "Stack a stretch on a shift. Check one point through the whole chain.",
        pack: "transforms",
        ideas: [
          { kind: "property", title: "Vertical stretch", text: "y = a f(x), |a|>1 stretches; 0<|a|<1 compresses." },
          { kind: "property", title: "Horizontal stretch", text: "y = f(bx), |b|>1 compresses toward the y-axis; 0<|b|<1 stretches." },
        ],
        checkpoints: [
          { prompt: "Compared to y=x², y=3x² is a vertical stretch by what factor?", accept: ["3"], kind: "exact" },
          { prompt: "y = f(2x) compresses horizontally by what factor?", accept: ["2"], kind: "exact" },
        ],
      },
      {
        id: "8-3",
        ch: 8,
        n: 3,
        title: "Cube Root and Other Radical Functions",
        why: "∛x is odd: domain ℝ, sits through the origin, gentle S. Even-index radicals need a non-negative inside; odd-index do not. Transformations work exactly as in 8-1 and 8-2.",
        bookCue: "Open §8-3. Contrast √x and ∛x on domain, range, and symmetry.",
        lab: "transform",
        labPrompt: "Cube root vs square root: one is born on the whole line.",
        pack: "cube-root",
        ideas: [
          { kind: "term", title: "Cube root function", text: "$f(x) = \\sqrt[3]{x}$. Domain and range $\\mathbb{R}$. Odd: $f(-x)=-f(x)$. Inflection at the origin." },
          { kind: "property", title: "Even vs odd index", text: "Even index: radicand $\\ge 0$. Odd index: any real radicand." },
        ],
        checkpoints: [
          { prompt: "$\\sqrt[3]{-8} =$", accept: ["-2"], kind: "exact" },
          { prompt: "Domain of $\\sqrt[3]{x+1}$, interval.", accept: ["r", "(-infty,infty)", "(-∞,∞)"], kind: "interval" },
          { prompt: "Inflection point of $h(x)=\\sqrt[3]{x-4}-2$.", accept: ["(4,-2)", "(4, -2)"], kind: "text", hint: "Form $(h,k)$." },
        ],
      },
      {
        id: "8-4",
        ch: 8,
        n: 4,
        title: "More Exotic Functions",
        why: "A piecewise function is several formulas wearing one name — tax brackets, phone plans, and $|x|$ are written this way. Graph each piece only on its interval: solid dot if the endpoint is included, open if not. Continuity at a breakpoint means the two pieces agree there. Floor and ceiling are constant between integers; a bell curve is a shape to recognize, not a formula to memorize.",
        bookCue: "Open §8-4. Graph each piecewise example by graphing each piece on its interval only. Then try the same graph in the lab.",
        lab: "piecewise",
        labPrompt: "Pick a family. Probe $x$ and watch which piece owns it. A jump is two different $y$-values at the same $x$; a solid dot is the value the function actually takes.",
        pack: "piecewise",
        ideas: [
          { kind: "term", title: "Piecewise function", text: "Different formulas on non-overlapping pieces of the domain. To evaluate $f(a)$, use only the piece whose interval contains $a$.", tex: "f(x)=\\begin{cases}f_1(x)&x\\in I_1\\\\f_2(x)&x\\in I_2\\\\ \\vdots & \\\\ f_n(x)&x\\in I_n\\end{cases}" },
          { kind: "property", title: "Graphing rule", text: "Draw each piece only on its interval. Solid dot ($\\bullet$) if the endpoint is included ($\\le$ or $\\ge$); open dot ($\\circ$) if it is excluded ($<$ or $>$)." },
          { kind: "property", title: "Continuity at a breakpoint", text: "At $x=c$ the left piece, the right piece, and $f(c)$ must all give the same number. If the one-sided values differ, the graph jumps." },
          { kind: "term", title: "Absolute value as piecewise", text: "$|x|$ is already two pieces. To rewrite $|ax+b|$, split at the root of $ax+b=0$.", tex: "|x|=\\begin{cases}x&x\\ge 0\\\\-x&x<0\\end{cases}" },
          { kind: "term", title: "Floor and ceiling", text: "$\\lfloor x\\rfloor$ (floor) is the greatest integer still $\\le x$ — on the number line, the integer at $x$ or immediately to its left. $\\lceil x\\rceil$ (ceiling) is the least integer still $\\ge x$ — at $x$ or immediately to its right. On an integer they agree." },
          { kind: "note", title: "How to evaluate", text: "For a positive non-integer, floor drops the decimal and ceiling goes up: $\\lfloor 2.3\\rfloor=2$, $\\lceil 2.3\\rceil=3$. For a negative, ‘greatest integer $\\le$’ still means leftward, so $\\lfloor -2.8\\rfloor=-3$ (not $-2$), and $\\lceil -2.8\\rceil=-2$. Integers do not move: $\\lfloor -6\\rfloor=\\lceil -6\\rceil=-6$." },
          { kind: "note", title: "What they count", text: "Floor counts complete groups: $\\lfloor 30/12\\rfloor=2$ whole years in 30 months. Ceiling rounds any leftover up: 20 muffins, 6 to a box needs $\\lceil 20/6\\rceil=4$ boxes." },
          { kind: "note", title: "Bell curve", text: "The Gaussian $ae^{-(x-h)^2/(2\\sigma^2)}$ peaks at $x=h$ with height $a$ and never quite reaches $y=0$. Recognize the shape; use technology for coordinates." },
        ],
        checkpoints: [
          {
            prompt: "$$f(x)=\\begin{cases}x^2-1&x<0\\\\ 3&x=0\\\\ 2x+1&x>0\\end{cases}$$ $f(-3)=$",
            accept: ["8"],
            kind: "exact",
            hint: "$-3<0$, so use $x^2-1$.",
          },
          {
            prompt: "Same $f$. $f(0)=$",
            accept: ["3"],
            kind: "exact",
            hint: "The middle piece owns $x=0$.",
          },
          {
            prompt: "Same $f$. $f(4)=$",
            accept: ["9"],
            kind: "exact",
            hint: "$4>0$, so use $2x+1$.",
          },
          {
            prompt: "$$g(x)=\\begin{cases}-x+4&x\\le 1\\\\ x^2&x>1\\end{cases}$$ Continuous at $x=1$?",
            accept: ["no"],
            kind: "text",
            hint: "Yes or no. Left piece at $1$ is $3$; right piece at $1$ is $1$.",
          },
          { prompt: "$\\lfloor 2.3\\rfloor=$", accept: ["2"], kind: "exact", hint: "Greatest integer $\\le 2.3$." },
          { prompt: "$\\lfloor -2.8\\rfloor=$", accept: ["-3"], kind: "exact", hint: "$-3<-2.8<-2$. The greatest integer still $\\le -2.8$ is $-3$, not $-2$." },
          { prompt: "$\\lceil 2.3\\rceil=$", accept: ["3"], kind: "exact", hint: "Least integer $\\ge 2.3$." },
          { prompt: "$\\lceil -2.8\\rceil=$", accept: ["-2"], kind: "exact", hint: "Least integer that is still $\\ge -2.8$." },
          { prompt: "20 muffins, 6 per box. How many boxes? $\\lceil 20/6\\rceil=$", accept: ["4"], kind: "exact", hint: "Any leftover muffin still needs a box." },
        ],
      },
    ],
  },
  {
    n: 9,
    title: "Conic Sections",
    slug: "09",
    color: "#b5651d",
    blurb:
      "Circle, parabola, ellipse, hyperbola — each from a geometric definition, then from an equation, then from a completed square.",
    sections: [
      {
        id: "9-1",
        ch: 9,
        n: 1,
        title: "Circles",
        why: "A circle is all points at a fixed distance r from a center (h, k). Completing the square turns the general equation into (x−h)²+(y−k)²=r².",
        bookCue: "Open §9-1. Complete the square on every general-form example.",
        lab: "conic",
        labPrompt: "Center and radius. Drag r; the algebra is the geometric definition.",
        pack: "circles",
        ideas: [
          { kind: "term", title: "Circle", text: "$(x-h)^2 + (y-k)^2 = r^2$. Center $(h, k)$, radius $r > 0$." },
          { kind: "property", title: "Complete the square", text: "Group $x$ terms and $y$ terms; complete each; move the constant." },
        ],
        checkpoints: [
          { prompt: "Radius of $(x-1)^2+(y+2)^2=25$.", accept: ["5"], kind: "exact" },
          { prompt: "Center $x$-coordinate of the same circle.", accept: ["1"], kind: "exact" },
        ],
      },
      {
        id: "9-2",
        ch: 9,
        n: 2,
        title: "Parabolas",
        why: "As a conic, a parabola is points equidistant from a focus and a directrix. Vertical: (x−h)² = 4p(y−k). Horizontal: (y−k)² = 4p(x−h). The same completing-the-square move as Chapter 3, now allowed to open sideways.",
        bookCue: "Open §9-2. Mark focus and directrix on every standard-form graph.",
        lab: "conic",
        labPrompt: "Focus and directrix stay the same distance from the vertex. That distance is |p|.",
        pack: "parabolas-conic",
        ideas: [
          { kind: "term", title: "Parabola (conic)", text: "Set of points equidistant from a focus and a directrix." },
          { kind: "property", title: "$4p$", text: "In $(x-h)^2 = 4p(y-k)$, the focus is $p$ units from the vertex along the axis." },
        ],
        checkpoints: [
          { prompt: "Vertex of $(x-2)^2=8(y+1)$.", accept: ["(2,-1)", "(2, -1)"], kind: "text", hint: "Form $(h,k)$." },
          { prompt: "$4p = 8$, so $p =$", accept: ["2"], kind: "exact" },
        ],
      },
      {
        id: "9-3",
        ch: 9,
        n: 3,
        title: "Ellipses",
        why: "Sum of distances to two foci is constant. Standard form (x−h)²/a² + (y−k)²/b² = 1. The larger denominator sits under the major axis. Eccentricity e = c/a measures how stretched; planetary orbits are ellipses with the sun at a focus.",
        bookCue: "Open §9-3. Find a, b, c, and the foci before you sketch.",
        lab: "conic",
        labPrompt: "a is half the major axis. c² = a² − b². Foci sit on the major axis.",
        pack: "ellipses",
        ideas: [
          { kind: "term", title: "Ellipse", text: "Points where $d(F_1)+d(F_2)$ is constant (and greater than the distance between foci)." },
          { kind: "term", title: "Eccentricity", text: "$e = c/a$, $0 \\le e < 1$. Circles have $e = 0$." },
        ],
        checkpoints: [
          { prompt: "$\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$. $a =$", accept: ["5"], kind: "exact" },
          { prompt: "Same ellipse. $b =$", accept: ["3"], kind: "exact" },
        ],
      },
      {
        id: "9-4",
        ch: 9,
        n: 4,
        title: "Hyperbolas",
        why: "Difference of distances to two foci is constant. (x−h)²/a² − (y−k)²/b² = 1 opens left-right; the other order opens up-down. The central rectangle gives the asymptotes. Linear–quadratic systems are a line cutting a conic.",
        bookCue: "Open §9-4. Draw the central rectangle and the asymptotes before the branches.",
        lab: "conic",
        labPrompt: "Asymptotes through the center, slopes ±b/a (or ±a/b). The branches hug them.",
        pack: "hyperbolas",
        ideas: [
          { kind: "term", title: "Hyperbola", text: "Points where $|d(F_1)-d(F_2)|$ is constant." },
          { kind: "property", title: "Asymptotes", text: "For $\\dfrac{(x-h)^2}{a^2}-\\dfrac{(y-k)^2}{b^2}=1$, the lines are $y-k=\\pm\\dfrac{b}{a}(x-h)$. Draw the central rectangle first; the diagonals are the asymptotes." },
        ],
        checkpoints: [
          {
            prompt: "$\\dfrac{x^2}{9}-\\dfrac{y^2}{4}=1$. $a=$",
            accept: ["3"],
            kind: "exact",
            hint: "$a^2$ is the denominator under $x^2$.",
          },
          {
            prompt: "Positive slope of an asymptote of $\\dfrac{x^2}{9}-\\dfrac{y^2}{4}=1$.",
            accept: ["2/3"],
            kind: "exact",
            hint: "$a=3$, $b=2$. Asymptotes are $y=\\pm\\dfrac{b}{a}x$.",
          },
          {
            prompt: "Same hyperbola. Right-hand vertex, $x$-coordinate.",
            accept: ["3"],
            kind: "exact",
          },
        ],
      },
    ],
  },
];

export function allSections(): Section[] {
  return chapters.flatMap((c) => c.sections);
}

export function getChapter(n: number): Chapter | undefined {
  return chapters.find((c) => c.n === n);
}

export function getSection(id: string): { chapter: Chapter; section: Section } | undefined {
  for (const chapter of chapters) {
    const section = chapter.sections.find((s) => s.id === id);
    if (section) return { chapter, section };
  }
  return undefined;
}

export function neighbors(id: string): { prev?: Section; next?: Section } {
  const list = allSections();
  const i = list.findIndex((s) => s.id === id);
  return { prev: list[i - 1], next: list[i + 1] };
}

export const SECTION_COUNT = allSections().length;
