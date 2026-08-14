<script lang="ts">
  import { mulberry32 } from "../lib/math";
  import { getPack, gradeItem, type Item } from "../lib/packs";
  import { recordDrill } from "../lib/progress";
  import { renderProse } from "../lib/katex";

  let { packId }: { packId: string } = $props();
  const pack = getPack(packId);

  let seed = $state(Math.floor(Math.random() * 1e9));
  let item = $state<Item | null>(pack ? pack.generate(mulberry32(seed)) : null);
  let value = $state("");
  let result = $state<null | boolean>(null);
  let streak = $state(0);
  let seen = $state(0);
  let right = $state(0);

  function next() {
    if (!pack) return;
    seed += 1;
    item = pack.generate(mulberry32(seed));
    value = "";
    result = null;
  }

  function check() {
    if (!item || !pack) return;
    const ok = gradeItem(value, item);
    result = ok;
    seen += 1;
    if (ok) {
      right += 1;
      streak += 1;
    } else streak = 0;
    recordDrill(pack.id, ok);
    window.dispatchEvent(new Event("sy-progress"));
  }
</script>

{#if !pack}
  <p class="bad">Unknown pack.</p>
{:else}
  <div class="card">
    <div class="kicker">{pack.band} · {pack.title}</div>
    <p class="muted">{@html renderProse(pack.blurb)}</p>
    {#if item}
      <p style="font-size:1.15rem;margin:0.8rem 0">{@html renderProse(item.prompt)}</p>
      <form
        onsubmit={(e) => {
          e.preventDefault();
          if (result === true) next();
          else check();
        }}
      >
        <input type="text" bind:value placeholder="Answer" aria-label="Drill answer" />
        <button class="btn primary" type="submit" style="margin-left:0.4rem">
          {result === true ? "Next" : "Check"}
        </button>
        <button class="btn" type="button" onclick={next} style="margin-left:0.3rem">Skip</button>
      </form>
      {#if result === true}
        <p class="ok">Yes.{#if item.explain} {@html renderProse(item.explain)}{/if}</p>
      {:else if result === false}
        <p class="bad">
          Not yet.{#if item.hint}
            {@html renderProse(item.hint)}
          {/if}
        </p>
      {/if}
    {/if}
    <p class="faint" style="margin-bottom:0">
      Streak {streak} · {right}/{seen || "0"} this session. Enter checks; Enter again advances.
    </p>
  </div>
{/if}
