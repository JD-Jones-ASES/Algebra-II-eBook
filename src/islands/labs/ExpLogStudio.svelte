<script lang="ts">
  import { setup, readTheme, axes, strokeFn } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let base = $state(2);
  let showInv = $state(true);
  let k = $state(0);

  function draw() {
    if (!canvas) return;
    const { ctx, w, h } = setup(canvas, 680, 380);
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, h, -4, 8, -4, 8, t);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = t.line;
    ctx.beginPath();
    ctx.moveTo(sx(-4), sy(-4));
    ctx.lineTo(sx(8), sy(8));
    ctx.stroke();
    ctx.setLineDash([]);
    const b = Math.max(0.2, base);
    strokeFn(ctx, sx, sy, -4, 8, (x) => b ** x + k, t.accent, 2.3);
    if (showInv) {
      strokeFn(ctx, sx, sy, 0.02, 8, (x) => Math.log(x) / Math.log(b) - k, t.accent2, 2.3);
    }
  }

  $effect(() => {
    base; showInv; k;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>base b <input type="range" min="0.3" max="5" step="0.1" bind:value={base} /><output>{base}</output></label>
    <label>vertical k <input type="range" min="-3" max="3" step="0.1" bind:value={k} /><output>{k}</output></label>
    <label><input type="checkbox" bind:checked={showInv} /> show log (inverse)</label>
  </div>
  <p class="faint" style="margin:0.5rem 0 0">
    {#if base > 1}Growth.{:else}Decay (0 &lt; b &lt; 1).{/if}
    The log is the reflection across y = x.
  </p>
</div>
