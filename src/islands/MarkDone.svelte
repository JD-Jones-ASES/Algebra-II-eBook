<script lang="ts">
  import { loadProgress, markSection } from "../lib/progress";

  let { id }: { id: string } = $props();
  let done = $state(false);

  $effect(() => {
    done = loadProgress().done.includes(id);
  });

  function toggle() {
    const next = !done;
    markSection(id, next);
    done = next;
    window.dispatchEvent(new Event("sy-progress"));
  }
</script>

<button class="btn" class:primary={done} type="button" onclick={toggle}>
  {done ? "Marked done" : "Mark section done"}
</button>
