<script lang="ts">
  import { setup, readTheme, axes, strokeFn } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let m1 = $state(1);
  let b1 = $state(2);
  let m2 = $state(-0.5);
  let b2 = $state(1);
  let showSecond = $state(true);

  function draw() {
    if (!canvas) return;
    const { ctx, w, h } = setup(canvas, 680, 380);
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, h, -8, 8, -6, 6, t);
    strokeFn(ctx, sx, sy, -8, 8, (x) => m1 * x + b1, t.accent, 2.4);
    if (showSecond) strokeFn(ctx, sx, sy, -8, 8, (x) => m2 * x + b2, t.accent2, 2.4);
    if (showSecond && Math.abs(m1 - m2) > 1e-9) {
      const x = (b2 - b1) / (m1 - m2);
      const y = m1 * x + b1;
      ctx.fillStyle = t.warn;
      ctx.beginPath();
      ctx.arc(sx(x), sy(y), 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  $effect(() => {
    m1; b1; m2; b2; showSecond;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>m₁ <input type="range" min="-4" max="4" step="0.1" bind:value={m1} /><output>{m1}</output></label>
    <label>b₁ <input type="range" min="-6" max="6" step="0.1" bind:value={b1} /><output>{b1}</output></label>
    <label><input type="checkbox" bind:checked={showSecond} /> second line</label>
    {#if showSecond}
      <label>m₂ <input type="range" min="-4" max="4" step="0.1" bind:value={m2} /><output>{m2}</output></label>
      <label>b₂ <input type="range" min="-6" max="6" step="0.1" bind:value={b2} /><output>{b2}</output></label>
    {/if}
  </div>
  <p class="faint" style="margin:0.5rem 0 0">
    y = {m1}x + {b1}{#if showSecond}
      and y = {m2}x + {b2}.
      {#if Math.abs(m1 - m2) < 1e-9}
        {Math.abs(b1 - b2) < 1e-9 ? "Same line — infinitely many solutions." : "Parallel — no solution."}
      {:else}
        One intersection.
      {/if}
    {/if}
  </p>
</div>
