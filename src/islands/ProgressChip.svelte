<script lang="ts">
  import { loadProgress } from "../lib/progress";
  import { SECTION_COUNT } from "../lib/curriculum";

  let n = $state(0);
  $effect(() => {
    n = loadProgress().done.length;
    const on = () => {
      n = loadProgress().done.length;
    };
    window.addEventListener("sy-progress", on);
    return () => window.removeEventListener("sy-progress", on);
  });
</script>

<span class="badge machine" title="Sections marked done on this device">{n}/{SECTION_COUNT}</span>
