<script lang="ts">
  import { setup, readTheme, axes, strokeFn } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let kind = $state<"abs" | "sqrt" | "power" | "piece">("abs");
  let n = $state(2);
  let h = $state(0);
  let k = $state(0);

  function f(x: number): number {
    if (kind === "abs") return Math.abs(x - h) + k;
    if (kind === "sqrt") return x - h < 0 ? NaN : Math.sqrt(x - h) + k;
    if (kind === "power") return (x - h) ** n + k;
    return x < 0 ? x + k : 0.5 * x + k;
  }

  function draw() {
    if (!canvas) return;
    const { ctx, w, ht } = { ...setup(canvas, 680, 380), ht: 380 };
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, ht, -8, 8, -6, 8, t);
    strokeFn(ctx, sx, sy, -8, 8, f, t.accent, 2.4);
  }

  $effect(() => {
    kind; n; h; k;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>family
      <select bind:value={kind}>
        <option value="abs">|x − h| + k</option>
        <option value="sqrt">√(x − h) + k</option>
        <option value="power">x^n</option>
        <option value="piece">piecewise</option>
      </select>
    </label>
    {#if kind === "power"}
      <label>n <input type="range" min="1" max="6" step="1" bind:value={n} /><output>{n}</output></label>
    {/if}
    <label>h <input type="range" min="-5" max="5" step="0.1" bind:value={h} /><output>{h}</output></label>
    <label>k <input type="range" min="-5" max="5" step="0.1" bind:value={k} /><output>{k}</output></label>
  </div>
</div>
