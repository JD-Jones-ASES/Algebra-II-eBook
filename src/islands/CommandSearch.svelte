<script lang="ts">
  import { searchIndex, queryHits, type Hit } from "../lib/searchIndex";
  import { withBase } from "../lib/withBase";

  const all = searchIndex();
  let open = $state(false);
  let q = $state("");
  let hits = $state<Hit[]>(all.slice(0, 12));

  function onKey(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      open = !open;
    } else if (e.key === "Escape") {
      open = false;
    }
  }

  $effect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  $effect(() => {
    hits = queryHits(q, all);
  });
</script>

{#if open}
  <div class="search-pop" role="dialog" aria-label="Search">
    <input
      type="search"
      bind:value={q}
      placeholder="Search sections, terms, formulas…"
      autofocus
    />
    <ul>
      {#each hits as h}
        <li>
          <a href={withBase(h.href)} onclick={() => (open = false)}>
            <strong>{h.title}</strong>
            <div class="faint">{h.crumb}</div>
          </a>
        </li>
      {/each}
    </ul>
    <p class="faint" style="margin:0.5rem 0 0;font-size:0.8rem">Esc to close · ⌘K / Ctrl-K</p>
  </div>
{/if}
