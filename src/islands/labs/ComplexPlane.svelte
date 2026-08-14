<script lang="ts">
  import { setup, readTheme, axes } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let a = $state(3);
  let b = $state(2);
  let c = $state(1);
  let d = $state(-1);
  let op = $state<"add" | "mul">("add");

  const re = $derived(op === "add" ? a + c : a * c - b * d);
  const im = $derived(op === "add" ? b + d : a * d + b * c);
  const mod = $derived(Math.hypot(a, b));

  function draw() {
    if (!canvas) return;
    const { ctx, w, h } = setup(canvas, 680, 380);
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, h, -6, 6, -6, 6, t);
    const dot = (x: number, y: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(sx(0), sy(0));
      ctx.lineTo(sx(x), sy(y));
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(sx(x), sy(y), 5, 0, Math.PI * 2);
      ctx.fill();
    };
    dot(a, b, t.accent);
    dot(c, d, t.accent2);
    dot(re, im, t.warn);
  }

  $effect(() => {
    a; b; c; d; op;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>Re z <input type="range" min="-5" max="5" step="0.1" bind:value={a} /><output>{a}</output></label>
    <label>Im z <input type="range" min="-5" max="5" step="0.1" bind:value={b} /><output>{b}</output></label>
    <label>Re w <input type="range" min="-5" max="5" step="0.1" bind:value={c} /><output>{c}</output></label>
    <label>Im w <input type="range" min="-5" max="5" step="0.1" bind:value={d} /><output>{d}</output></label>
    <label>op
      <select bind:value={op}>
        <option value="add">z + w</option>
        <option value="mul">z · w</option>
      </select>
    </label>
  </div>
  <p class="faint" style="margin:0.5rem 0 0">
    |z| = {mod.toFixed(2)} · result {re.toFixed(2)}{im >= 0 ? "+" : ""}{im.toFixed(2)}i (red)
  </p>
</div>
