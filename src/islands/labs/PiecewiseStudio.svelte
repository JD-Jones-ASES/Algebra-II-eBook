<script lang="ts">
  import katex from "katex";
  import { setup, readTheme, axes, strokeFn, drawDot } from "../../lib/plot";
  import { casesTex } from "../../lib/katex";

  type Preset = "eval" | "jump" | "glue" | "abs" | "floor" | "ceil" | "phone" | "bell";

  type Piece = {
    fn: (x: number) => number;
    lo: number;
    hi: number;
    closedLo: boolean;
    closedHi: boolean;
    tex: string;
    cond: string;
  };

  let canvas: HTMLCanvasElement;
  let preset = $state<Preset>("eval");
  let probe = $state(-3);

  const INF = 20;

  function piecesFor(kind: Preset): Piece[] {
    if (kind === "eval") {
      return [
        { fn: (x) => x * x - 1, lo: -INF, hi: 0, closedLo: false, closedHi: false, tex: "x^2-1", cond: "x<0" },
        { fn: () => 3, lo: 0, hi: 0, closedLo: true, closedHi: true, tex: "3", cond: "x=0" },
        { fn: (x) => 2 * x + 1, lo: 0, hi: INF, closedLo: false, closedHi: false, tex: "2x+1", cond: "x>0" },
      ];
    }
    if (kind === "jump") {
      return [
        { fn: (x) => -x + 4, lo: -INF, hi: 1, closedLo: false, closedHi: true, tex: "-x+4", cond: "x\\le 1" },
        { fn: (x) => x * x, lo: 1, hi: INF, closedLo: false, closedHi: false, tex: "x^2", cond: "x>1" },
      ];
    }
    if (kind === "glue") {
      return [
        { fn: (x) => 2 * x + 1, lo: -INF, hi: 3, closedLo: false, closedHi: true, tex: "2x+1", cond: "x\\le 3" },
        { fn: (x) => x + 4, lo: 3, hi: INF, closedLo: false, closedHi: false, tex: "x+4", cond: "x>3" },
      ];
    }
    if (kind === "abs") {
      return [
        { fn: (x) => -x, lo: -INF, hi: 0, closedLo: false, closedHi: false, tex: "-x", cond: "x<0" },
        { fn: (x) => x, lo: 0, hi: INF, closedLo: true, closedHi: false, tex: "x", cond: "x\\ge 0" },
      ];
    }
    if (kind === "floor") {
      const out: Piece[] = [];
      for (let n = -6; n <= 5; n++) {
        out.push({
          fn: () => n,
          lo: n,
          hi: n + 1,
          closedLo: true,
          closedHi: false,
          tex: String(n),
          cond: `${n}\\le x<${n + 1}`,
        });
      }
      return out;
    }
    if (kind === "ceil") {
      const out: Piece[] = [];
      for (let n = -6; n <= 5; n++) {
        out.push({
          fn: () => n + 1,
          lo: n,
          hi: n + 1,
          closedLo: false,
          closedHi: true,
          tex: String(n + 1),
          cond: `${n}<x\\le ${n + 1}`,
        });
      }
      return out;
    }
    if (kind === "phone") {
      return [
        { fn: () => 30, lo: 0, hi: 2, closedLo: true, closedHi: true, tex: "30", cond: "0\\le x\\le 2" },
        { fn: (x) => 30 + 15 * (x - 2), lo: 2, hi: INF, closedLo: false, closedHi: false, tex: "30+15(x-2)", cond: "x>2" },
      ];
    }
    return [
      {
        fn: (x) => 5 * Math.exp(-((x - 2) ** 2) / 8),
        lo: -INF,
        hi: INF,
        closedLo: false,
        closedHi: false,
        tex: "5e^{-(x-2)^2/8}",
        cond: "x\\in\\mathbb{R}",
      },
    ];
  }

  const notes: Record<Preset, string> = {
    eval: "Book-style three-piece rule. Probe x = −3, 0, and 4 — each lands on a different piece.",
    jump: "At x = 1 the pieces disagree (3 vs 1). Solid dot on the included value; open on the other.",
    glue: "Both pieces give 7 at x = 3, so the graph connects. That is the continuity check.",
    abs: "|x| is already piecewise: x when x ≥ 0, −x when x < 0.",
    floor: "⌊x⌋ = greatest integer ≤ x. Constant on [n, n+1). Try x = 2.3 (answer 2) and x = −2.8 (answer −3, not −2).",
    ceil: "⌈x⌉ = least integer ≥ x. Constant on (n, n+1]. Try x = 2.3 (answer 3) and x = −2.8 (answer −2).",
    phone: "Flat $30 up to 2 GB, then $15 per extra GB. Continuous at the cap.",
    bell: "Gaussian from §8-4. Peak at x = 2, height 5, never quite reaches y = 0.",
  };

  const view: Record<Preset, { x0: number; x1: number; y0: number; y1: number }> = {
    eval: { x0: -6, x1: 6, y0: -4, y1: 12 },
    jump: { x0: -4, x1: 6, y0: -2, y1: 12 },
    glue: { x0: -4, x1: 8, y0: -4, y1: 14 },
    abs: { x0: -6, x1: 6, y0: -2, y1: 8 },
    floor: { x0: -6, x1: 6, y0: -7, y1: 7 },
    ceil: { x0: -6, x1: 6, y0: -7, y1: 7 },
    phone: { x0: -0.5, x1: 6, y0: -5, y1: 90 },
    bell: { x0: -4, x1: 8, y0: -1, y1: 6 },
  };

  function evalAt(kind: Preset, x: number): { y: number | null; cond: string } {
    for (const p of piecesFor(kind)) {
      const left = p.closedLo ? x >= p.lo : x > p.lo;
      const right = p.closedHi ? x <= p.hi : x < p.hi;
      if (left && right) return { y: p.fn(x), cond: p.cond };
    }
    return { y: null, cond: "outside the domain" };
  }

  function formula(kind: Preset): string {
    const ps = piecesFor(kind);
    if (kind === "floor") return "f(x)=\\lfloor x\\rfloor";
    if (kind === "ceil") return "f(x)=\\lceil x\\rceil";
    if (kind === "bell") return `f(x)=${ps[0]!.tex}`;
    const name = kind === "phone" ? "C(x)" : kind === "abs" ? "|x|" : "f(x)";
    return `${name}=${casesTex(ps.map((p) => [p.tex, p.cond]))}`;
  }

  function draw() {
    if (!canvas) return;
    const box = view[preset];
    const { ctx, w, ht } = { ...setup(canvas, 680, 380), ht: 380 };
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, ht, box.x0, box.x1, box.y0, box.y1, t);
    const ps = piecesFor(preset);
    for (const p of ps) {
      const lo = Math.max(p.lo, box.x0);
      const hi = Math.min(p.hi, box.x1);
      if (hi - lo < 1e-9) {
        drawDot(ctx, sx, sy, p.lo, p.fn(p.lo), true, t);
        continue;
      }
      strokeFn(ctx, sx, sy, lo, hi, p.fn, t.accent, 2.4);
      if (Number.isFinite(p.lo) && p.lo >= box.x0 && p.lo <= box.x1) {
        drawDot(ctx, sx, sy, p.lo, p.fn(p.lo), p.closedLo, t);
      }
      if (Number.isFinite(p.hi) && p.hi >= box.x0 && p.hi <= box.x1 && p.hi !== p.lo) {
        drawDot(ctx, sx, sy, p.hi, p.fn(p.hi), p.closedHi, t);
      }
    }
    const at = evalAt(preset, probe);
    if (at.y != null && Number.isFinite(at.y)) {
      ctx.strokeStyle = t.accent2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(sx(probe), sy(box.y0));
      ctx.lineTo(sx(probe), sy(at.y));
      ctx.lineTo(sx(box.x0), sy(at.y));
      ctx.stroke();
      ctx.setLineDash([]);
      drawDot(ctx, sx, sy, probe, at.y, true, t, 6);
    }
  }

  $effect(() => {
    preset;
    probe;
    requestAnimationFrame(draw);
  });

  const html = $derived(
    katex.renderToString(formula(preset), { throwOnError: false, displayMode: true, output: "html", strict: "ignore" }),
  );
  const at = $derived(evalAt(preset, probe));
  const yLabel = $derived(
    at.y == null || !Number.isFinite(at.y) ? "undefined" : Object.is(at.y, -0) ? "0" : String(Math.round(at.y * 1000) / 1000),
  );
</script>

<div class="lab-frame">
  <div class="piece-tex">{@html html}</div>
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>family
      <select bind:value={preset}>
        <option value="eval">three-piece rule</option>
        <option value="jump">jump at a breakpoint</option>
        <option value="glue">continuous join</option>
        <option value="abs">|x| as piecewise</option>
        <option value="floor">floor ⌊x⌋</option>
        <option value="ceil">ceiling ⌈x⌉</option>
        <option value="phone">phone-plan model</option>
        <option value="bell">bell curve</option>
      </select>
    </label>
    <label>probe x
      <input type="range" min="-6" max="6" step="0.1" bind:value={probe} />
      <output>{probe}</output>
    </label>
  </div>
  <p class="muted" style="margin:0.65rem 0 0">
    f({probe}) = <strong>{yLabel}</strong>
    <span class="faint"> · piece: {@html katex.renderToString(at.cond, { throwOnError: false, output: "html", strict: "ignore" })}</span>
  </p>
  <p class="faint" style="margin:0.35rem 0 0">{notes[preset]} Solid dot = included endpoint; open = excluded.</p>
</div>
