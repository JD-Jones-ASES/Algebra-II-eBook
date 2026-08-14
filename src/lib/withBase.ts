/** Prefix a site-relative path with Astro's configured base. */
export function withBase(path: string): string {
  const raw = import.meta.env.BASE_URL || "/";
  const base = raw.endsWith("/") ? raw : `${raw}/`;
  const clean = path.replace(/^\//, "");
  return `${base}${clean}`;
}
