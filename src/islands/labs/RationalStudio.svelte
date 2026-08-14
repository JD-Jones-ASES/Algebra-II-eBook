<script lang="ts">
  import { setup, readTheme, axes, strokeFn } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let zero = $state(1);
  let pole = $state(2);
  let hole = $state(-1);
  let useHole = $state(true);
  let leadN = $state(1);
  let leadD = $state(1);

  function f(x: number) {
    if (Math.abs(x - pole) < 0.03) return NaN;
    if (useHole && Math.abs(x - hole) < 0.03) return NaN;
    const num = leadN * (x - zero) * (useHole ? x - hole : 1);
    const den = leadD * (x - pole) * (useHole ? x - hole : 1);
    return num / den;
  }

  const ha = $derived(leadN / leadD);

  function draw() {
    if (!canvas) return;
    const { ctx, w, h } = setup(canvas, 680, 380);
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, h, -8, 8, -6, 6, t);
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = t.warn;
    ctx.beginPath();
    ctx.moveTo(sx(pole), 0);
    ctx.lineTo(sx(pole), h);
    ctx.stroke();
    ctx.strokeStyle = t.accent2;
    ctx.beginPath();
    ctx.moveTo(0, sy(ha));
    ctx.lineTo(w, sy(ha));
    ctx.stroke();
    ctx.setLineDash([]);
    strokeFn(ctx, sx, sy, -8, 8, f, t.accent, 2.2);
    if (useHole) {
      const y = (leadN * (hole - zero)) / (leadD * (hole - pole));
      ctx.fillStyle = t.paper;
      ctx.strokeStyle = t.accent;
      ctx.beginPath();
      ctx.arc(sx(hole), sy(y), 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  $effect(() => {
    zero; pole; hole; useHole; leadN; leadD;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>zero <input type="range" min="-5" max="5" step="0.1" bind:value={zero} /><output>{zero}</output></label>
    <label>pole <input type="range" min="-5" max="5" step="0.1" bind:value={pole} /><output>{pole}</output></label>
    <label>lead N <input type="range" min="-3" max="3" step="0.1" bind:value={leadN} /><output>{leadN}</output></label>
    <label>lead D <input type="range" min="-3" max="3" step="0.1" bind:value={leadD} /><output>{leadD}</output></label>
    <label><input type="checkbox" bind:checked={useHole} /> cancelled factor (hole)</label>
    {#if useHole}
      <label>hole <input type="range" min="-5" max="5" step="0.1" bind:value={hole} /><output>{hole}</output></label>
    {/if}
  </div>
  <p class="faint" style="margin:0.5rem 0 0">Red dashed: vertical asymptote. Amber: y = {ha.toFixed(2)}.</p>
</div>
