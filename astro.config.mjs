// @ts-check
import { defineConfig } from "astro/config";
import svelte from "@astrojs/svelte";

/**
 * GitHub Pages project site: https://jd-jones-ases.github.io/Algebra-II-eBook/
 * Deploy workflow sets ASTRO_BASE=/Algebra-II-eBook/.
 * LOCAL_ROOT=1 serves from "/" for local previews.
 */
const base = process.env.LOCAL_ROOT
  ? "/"
  : (process.env.ASTRO_BASE || "/Algebra-II-eBook/");

const devPort = process.env.PORT ? Number(process.env.PORT) : 4321;

export default defineConfig({
  site: "https://jd-jones-ases.github.io",
  base,
  output: "static",
  trailingSlash: "always",
  integrations: [svelte({ compilerOptions: { css: "injected" } })],
  server: { port: devPort },
});
