<script lang="ts">
  let theme = $state<"ink" | "paper">("paper");

  $effect(() => {
    const t = document.documentElement.getAttribute("data-theme");
    if (t === "ink" || t === "paper") theme = t;
  });

  function toggle() {
    theme = theme === "ink" ? "paper" : "ink";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("second-year-theme", theme);
  }
</script>

<button class="btn" type="button" onclick={toggle} aria-label="Toggle theme">
  {theme === "ink" ? "Paper" : "Ink"}
</button>
