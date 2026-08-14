<script lang="ts">
  import { setup, readTheme, axes, strokeFn } from "../../lib/plot";

  let canvas: HTMLCanvasElement;
  let parent = $state<"quad" | "abs" | "sqrt" | "cbrt">("quad");
  let a = $state(1);
  let h = $state(0);
  let k = $state(0);
  let flipX = $state(false);

  function parentF(x: number) {
    if (parent === "quad") return x * x;
    if (parent === "abs") return Math.abs(x);
    if (parent === "sqrt") return x < 0 ? NaN : Math.sqrt(x);
    return Math.cbrt(x);
  }

  function f(x: number) {
    const u = flipX ? -(x - h) : x - h;
    return a * parentF(u) + k;
  }

  function draw() {
    if (!canvas) return;
    const { ctx, w, ht } = { ...setup(canvas, 680, 380), ht: 380 };
    const t = readTheme();
    const { sx, sy } = axes(ctx, w, ht, -8, 8, -6, 8, t);
    strokeFn(ctx, sx, sy, -8, 8, parentF, t.line, 1.4);
    strokeFn(ctx, sx, sy, -8, 8, f, t.accent, 2.4);
  }

  $effect(() => {
    parent; a; h; k; flipX;
    requestAnimationFrame(draw);
  });
</script>

<div class="lab-frame">
  <canvas bind:this={canvas}></canvas>
  <div class="controls">
    <label>parent
      <select bind:value={parent}>
        <option value="quad">x²</option>
        <option value="abs">|x|</option>
        <option value="sqrt">√x</option>
        <option value="cbrt">∛x</option>
      </select>
    </label>
    <label>a <input type="range" min="-3" max="3" step="0.1" bind:value={a} /><output>{a}</output></label>
    <label>h <input type="range" min="-5" max="5" step="0.1" bind:value={h} /><output>{h}</output></label>
    <label>k <input type="range" min="-5" max="5" step="0.1" bind:value={k} /><output>{k}</output></label>
    <label><input type="checkbox" bind:checked={flipX} /> f(−x)</label>
  </div>
  <p class="faint" style="margin:0.5rem 0 0">Faint curve is the parent. Inside (h) moves opposite the sign.</p>
</div>
