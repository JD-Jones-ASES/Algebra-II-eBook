<script lang="ts">
  import { setup, readTheme } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let a = $state(-1);
  let b = $state(4);
  let c = $state(2);
  let d = $state(7);
  let leftA = $state(true);
  let rightA = $state(false);
  let leftB = $state(false);
  let rightB = $state(true);

  function draw() {
    if (!canvas) return;
    const { ctx, w, h } = setup(canvas, 680, 160);
    const t = readTheme();
    ctx.fillStyle = t.paper;
    ctx.fillRect(0, 0, w, h);
    const xMin = -10;
    const xMax = 10;
    const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * (w - 40) + 20;
    const y = h / 2;
    ctx.strokeStyle = t.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.lineTo(w - 20, y);
    ctx.stroke();
    ctx.fillStyle = t.faint;
    ctx.font = "11px 'IBM Plex Mono', monospace";
    for (let x = xMin; x <= xMax; x++) {
      ctx.beginPath();
      ctx.moveTo(sx(x), y - 6);
      ctx.lineTo(sx(x), y + 6);
      ctx.strokeStyle = t.line;
      ctx.stroke();
      ctx.fillText(String(x), sx(x) - 4, y + 22);
    }
    const shade = (lo: number, hi: number, closedL: boolean, closedR: boolean, color: string, yy: number) => {
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(sx(lo), yy - 10, sx(hi) - sx(lo), 20);
      ctx.globalAlpha = 1;
      const dot = (x: number, closed: boolean) => {
        ctx.beginPath();
        ctx.arc(sx(x), yy, 6, 0, Math.PI * 2);
        ctx.fillStyle = closed ? color : t.paper;
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
      };
      dot(lo, closedL);
      dot(hi, closedR);
    };
    shade(Math.min(a, b), Math.max(a, b), leftA, rightA, t.accent, y - 18);
    shade(Math.min(c, d), Math.max(c, d), leftB, rightB, t.accent2, y + 18);
  }

  $effect(() => {
    a; b; c; d; leftA; rightA; leftB; rightB;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas} width="680" height="160"></canvas>
  <div class="controls">
    <label>A left <input type="range" min="-10" max="10" step="0.5" bind:value={a} /><output>{a}</output></label>
    <label>A right <input type="range" min="-10" max="10" step="0.5" bind:value={b} /><output>{b}</output></label>
    <label>B left <input type="range" min="-10" max="10" step="0.5" bind:value={c} /><output>{c}</output></label>
    <label>B right <input type="range" min="-10" max="10" step="0.5" bind:value={d} /><output>{d}</output></label>
    <label><input type="checkbox" bind:checked={leftA} /> A includes left</label>
    <label><input type="checkbox" bind:checked={rightA} /> A includes right</label>
    <label><input type="checkbox" bind:checked={leftB} /> B includes left</label>
    <label><input type="checkbox" bind:checked={rightB} /> B includes right</label>
  </div>
  <p class="faint" style="margin:0.5rem 0 0">Green band is A, amber is B. Overlap is A ∩ B; the combined cover is A ∪ B.</p>
</div>
