import katex from "katex";

export function tex(src: string, display = false): string {
  return katex.renderToString(src, {
    throwOnError: false,
    displayMode: display,
    output: "html",
    strict: "ignore",
  });
}

export function texDisplay(src: string): string {
  return tex(src, true);
}
