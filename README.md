# Second Year

**A digital companion to *Algebra: The Second Year* (JD Jones, CC BY-SA 4.0).**

Students already have the printed book and the PDF. This site keeps the same
**Chapter NN / Section N-N** outline and adds what paper cannot: interactive
labs, checkpoints with instant checks, and generated drills graded in the
browser. No account. No server.

**Intended live URL:** https://jd-jones-ases.github.io/Algebra-II-eBook/

## What is here

| Surface | Role |
| --- | --- |
| `/chapters/NN/N-N/` | 9 chapters, 51 sections — book cue, key ideas, lab, checkpoints, drill |
| `/practice/` | FactForge-style packs aligned to the course |
| `/labs/` | Eleven instruments (number line through piecewise and conics) |
| `/glossary/` | Terms from the book, linked back to sections |
| `/reference/` | Formula sheet |
| `/map/` | Dependency reading order |
| `Book.zip` | LaTeX source archive of the textbook (not compiled by this site) |

Progress and theme (Ink / Paper) live in `localStorage` on the student’s device.

## Stack

Astro 5 (static) + Svelte 5 islands + KaTeX. Canvas labs. Vitest for the grader
and pack generators. GitHub Pages via `.github/workflows/pages.yml`.

Sibling portals that shaped the tone: [Quadrature](https://jd-jones-ases.github.io/quadrature/),
[FactForge](https://jd-jones-ases.github.io/FactForge/), Affinity.

## Run

```bash
npm install
LOCAL_ROOT=1 npm run dev
```

```bash
npm test
LOCAL_ROOT=1 npm run build
LOCAL_ROOT=1 npm run preview
```

Production base path (GitHub Pages project site):

```bash
ASTRO_BASE=/Algebra-II-eBook/ npm run build
```

## License

- **Code** (shell, labs, practice engine): [MIT](./LICENSE) © 2026 JD Jones
- **Companion content** (prose, glossary, reference, lab pedagogy): [CC BY-SA 4.0](./LICENSE-content.md)
- **Textbook** in `Book.zip`: CC BY-SA 4.0, JD Jones

This companion is not a reprint of the book.
