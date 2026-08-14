<script lang="ts">
  import { setup, readTheme, axes, strokeFn } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let a = $state(1);
  let b = $state(-4);
  let c = $state(1);

  const disc = $derived(b * b - 4 * a * c);
  const h = $derived(a === 0 ? 0 : -b / (2 * a));
  const k = $derived(a * h * h + b * h + c);

  function draw() {
    if (!canvas) return;
    const { ctx, w, ht } = { ...setup(canvas, 680, 380), ht: 380 };
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, ht, -8, 8, -8, 10, t);
    if (a !== 0) {
      strokeFn(ctx, sx, sy, -8, 8, (x) => a * x * x + b * x + c, t.accent, 2.4);
      ctx.fillStyle = t.accent2;
      ctx.beginPath();
      ctx.arc(sx(h), sy(k), 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  $effect(() => {
    a; b; c;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>a <input type="range" min="-2.5" max="2.5" step="0.1" bind:value={a} /><output>{a}</output></label>
    <label>b <input type="range" min="-8" max="8" step="0.1" bind:value={b} /><output>{b}</output></label>
    <label>c <input type="range" min="-8" max="8" step="0.1" bind:value={c} /><output>{c}</output></label>
  </div>
  <p class="faint" style="margin:0.5rem 0 0">
    Δ = {disc.toFixed(2)}
    {#if disc > 0}· two real roots
    {:else if disc === 0}· one real root
    {:else}· two complex conjugates
    {/if}
    · vertex ({h.toFixed(2)}, {k.toFixed(2)})
  </p>
</div>
