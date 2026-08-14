<script lang="ts">
  import { gradeExact, gradeInterval, normalizePlain } from "../lib/math";
  import type { Checkpoint } from "../lib/curriculum";
  import { renderProse } from "../lib/katex";

  let { item }: { item: Checkpoint } = $props();
  let value = $state("");
  let result = $state<null | boolean>(null);

  function check() {
    const kind = item.kind ?? "exact";
    if (kind === "interval") result = gradeInterval(value, item.accept);
    else if (kind === "exact") result = gradeExact(value, item.accept);
    else {
      const wants = Array.isArray(item.accept) ? item.accept : [item.accept];
      result = wants.some((w) => normalizePlain(w) === normalizePlain(value));
    }
  }
</script>

<div class="card" style="margin:0.7rem 0">
  <p style="margin-top:0">{@html renderProse(item.prompt)}</p>
  <form
    onsubmit={(e) => {
      e.preventDefault();
      check();
    }}
  >
    <input type="text" bind:value placeholder="Your answer" aria-label="Checkpoint answer" />
    <button class="btn primary" type="submit" style="margin-left:0.4rem">Check</button>
  </form>
  {#if result === true}
    <p class="ok">Correct.</p>
  {:else if result === false}
    <p class="bad">
      Not yet.{#if item.hint}
        {@html renderProse(item.hint)}
      {/if}
    </p>
  {/if}
</div>
