<script lang="ts">
  import { setup, readTheme, axes } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let kind = $state<"circle" | "ellipse" | "hyperbola" | "parabola">("circle");
  let h = $state(0);
  let k = $state(0);
  let a = $state(3);
  let b = $state(2);

  function draw() {
    if (!canvas) return;
    const { ctx, w, ht } = { ...setup(canvas, 680, 380), ht: 380 };
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, ht, -8, 8, -6, 6, t);
    ctx.strokeStyle = t.accent;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    if (kind === "circle") {
      for (let i = 0; i <= 180; i++) {
        const th = (i / 180) * Math.PI * 2;
        const x = h + a * Math.cos(th);
        const y = k + a * Math.sin(th);
        if (i === 0) ctx.moveTo(sx(x), sy(y));
        else ctx.lineTo(sx(x), sy(y));
      }
    } else if (kind === "ellipse") {
      for (let i = 0; i <= 180; i++) {
        const th = (i / 180) * Math.PI * 2;
        const x = h + a * Math.cos(th);
        const y = k + b * Math.sin(th);
        if (i === 0) ctx.moveTo(sx(x), sy(y));
        else ctx.lineTo(sx(x), sy(y));
      }
    } else if (kind === "parabola") {
      for (let i = 0; i <= 200; i++) {
        const x = -6 + (12 * i) / 200;
        const y = k + ((x - h) ** 2) / (4 * Math.max(0.2, a));
        if (i === 0) ctx.moveTo(sx(x), sy(y));
        else ctx.lineTo(sx(x), sy(y));
      }
    } else {
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = t.accent2;
      ctx.beginPath();
      ctx.moveTo(sx(-8), sy(k + (b / a) * (-8 - h)));
      ctx.lineTo(sx(8), sy(k + (b / a) * (8 - h)));
      ctx.moveTo(sx(-8), sy(k - (b / a) * (-8 - h)));
      ctx.lineTo(sx(8), sy(k - (b / a) * (8 - h)));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = t.accent;
      ctx.beginPath();
      for (const sign of [-1, 1]) {
        let started = false;
        for (let i = 0; i <= 200; i++) {
          const x = h + sign * (a + (i / 200) * 6);
          const inside = (x - h) ** 2 / a ** 2 - 1;
          if (inside < 0) continue;
          const y1 = k + b * Math.sqrt(inside);
          const y2 = k - b * Math.sqrt(inside);
          if (!started) {
            ctx.moveTo(sx(x), sy(y1));
            started = true;
          } else ctx.lineTo(sx(x), sy(y1));
          void y2;
        }
      }
      for (const sign of [-1, 1]) {
        let started = false;
        ctx.beginPath();
        for (let i = 0; i <= 200; i++) {
          const x = h + sign * (a + (i / 200) * 6);
          const inside = (x - h) ** 2 / a ** 2 - 1;
          if (inside < 0) continue;
          const y2 = k - b * Math.sqrt(inside);
          if (!started) {
            ctx.moveTo(sx(x), sy(y2));
            started = true;
          } else ctx.lineTo(sx(x), sy(y2));
        }
        ctx.stroke();
      }
    }
    ctx.stroke();
    ctx.fillStyle = t.accent2;
    ctx.beginPath();
    ctx.arc(sx(h), sy(k), 4, 0, Math.PI * 2);
    ctx.fill();
  }

  $effect(() => {
    kind; h; k; a; b;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>conic
      <select bind:value={kind}>
        <option value="circle">circle</option>
        <option value="ellipse">ellipse</option>
        <option value="hyperbola">hyperbola</option>
        <option value="parabola">parabola</option>
      </select>
    </label>
    <label>h <input type="range" min="-4" max="4" step="0.1" bind:value={h} /><output>{h}</output></label>
    <label>k <input type="range" min="-4" max="4" step="0.1" bind:value={k} /><output>{k}</output></label>
    <label>a / r / p <input type="range" min="0.5" max="6" step="0.1" bind:value={a} /><output>{a}</output></label>
    {#if kind === "ellipse" || kind === "hyperbola"}
      <label>b <input type="range" min="0.5" max="6" step="0.1" bind:value={b} /><output>{b}</output></label>
    {/if}
  </div>
</div>
