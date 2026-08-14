<script lang="ts">
  import { setup, readTheme, axes, strokeFn } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let r1 = $state(-2);
  let r2 = $state(1);
  let r3 = $state(3);
  let m1 = $state(1);
  let m2 = $state(1);
  let lead = $state(1);

  function p(x: number) {
    return lead * (x - r1) ** m1 * (x - r2) ** m2 * (x - r3);
  }

  function draw() {
    if (!canvas) return;
    const { ctx, w, h } = setup(canvas, 680, 380);
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, h, -6, 6, -12, 12, t);
    strokeFn(ctx, sx, sy, -6, 6, p, t.accent, 2.4);
    for (const r of [r1, r2, r3]) {
      ctx.fillStyle = t.accent2;
      ctx.beginPath();
      ctx.arc(sx(r), sy(0), 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  $effect(() => {
    r1; r2; r3; m1; m2; lead;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>zero 1 <input type="range" min="-5" max="5" step="0.1" bind:value={r1} /><output>{r1}</output></label>
    <label>mult 1 <input type="range" min="1" max="3" step="1" bind:value={m1} /><output>{m1}</output></label>
    <label>zero 2 <input type="range" min="-5" max="5" step="0.1" bind:value={r2} /><output>{r2}</output></label>
    <label>mult 2 <input type="range" min="1" max="3" step="1" bind:value={m2} /><output>{m2}</output></label>
    <label>zero 3 <input type="range" min="-5" max="5" step="0.1" bind:value={r3} /><output>{r3}</output></label>
    <label>leading <input type="range" min="-2" max="2" step="0.1" bind:value={lead} /><output>{lead}</output></label>
  </div>
  <p class="faint" style="margin:0.5rem 0 0">Even multiplicity touches; odd crosses. Leading coefficient sets the right-hand end.</p>
</div>
