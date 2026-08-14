export type Theme = {
  ink: string;
  faint: string;
  accent: string;
  accent2: string;
  paper: string;
  line: string;
  warn: string;
};

export function readTheme(): Theme {
  const s = getComputedStyle(document.documentElement);
  const v = (name: string, fb: string) => s.getPropertyValue(name).trim() || fb;
  return {
    ink: v("--ink", "#1f2933"),
    faint: v("--ink-faint", "#8a929b"),
    accent: v("--accent", "#2f6f4f"),
    accent2: v("--accent-2", "#b5651d"),
    paper: v("--paper", "#fbfaf7"),
    line: v("--line", "#ddd9cd"),
    warn: v("--warn", "#a23b2d"),
  };
}

export function setup(
  canvas: HTMLCanvasElement,
  cssW = 640,
  cssH = 360,
): { ctx: CanvasRenderingContext2D; dpr: number; w: number; h: number } {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = cssW * dpr;
  canvas.height = cssH * dpr;
  canvas.style.width = "100%";
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, dpr, w: cssW, h: cssH };
}

export function axes(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  theme: Theme,
) {
  const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * w;
  const sy = (y: number) => h - ((y - yMin) / (yMax - yMin)) * h;
  ctx.fillStyle = theme.paper;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = theme.line;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, sy(0));
  ctx.lineTo(w, sy(0));
  ctx.moveTo(sx(0), 0);
  ctx.lineTo(sx(0), h);
  ctx.stroke();
  ctx.fillStyle = theme.faint;
  ctx.font = "11px 'IBM Plex Mono', ui-monospace, monospace";
  for (let x = Math.ceil(xMin); x <= xMax; x++) {
    if (x === 0) continue;
    ctx.fillText(String(x), sx(x) + 2, sy(0) - 4);
  }
  for (let y = Math.ceil(yMin); y <= yMax; y++) {
    if (y === 0) continue;
    ctx.fillText(String(y), sx(0) + 4, sy(y) - 2);
  }
  return { sx, sy };
}

export function strokeFn(
  ctx: CanvasRenderingContext2D,
  sx: (x: number) => number,
  sy: (y: number) => number,
  xMin: number,
  xMax: number,
  f: (x: number) => number,
  color: string,
  width = 2,
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  let started = false;
  const n = 420;
  for (let i = 0; i <= n; i++) {
    const x = xMin + ((xMax - xMin) * i) / n;
    const y = f(x);
    if (!Number.isFinite(y) || Math.abs(y) > 80) {
      started = false;
      continue;
    }
    if (!started) {
      ctx.moveTo(sx(x), sy(y));
      started = true;
    } else ctx.lineTo(sx(x), sy(y));
  }
  ctx.stroke();
}

/** Solid (included) or open (excluded) endpoint, as in a piecewise graph. */
export function drawDot(
  ctx: CanvasRenderingContext2D,
  sx: (x: number) => number,
  sy: (y: number) => number,
  x: number,
  y: number,
  filled: boolean,
  theme: Theme,
  radius = 5,
) {
  ctx.beginPath();
  ctx.arc(sx(x), sy(y), radius, 0, Math.PI * 2);
  if (filled) {
    ctx.fillStyle = theme.accent;
    ctx.fill();
  } else {
    ctx.fillStyle = theme.paper;
    ctx.fill();
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
