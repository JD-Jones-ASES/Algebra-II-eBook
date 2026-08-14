# Agent notes — Second Year

Digital companion to *Algebra: The Second Year*. Same outline as the book
(Chapter NN, section N-N). Not a transcription.

## Rules

- Do not paste long textbook passages into the site. Point at §N-N.
- Keep author credit as **JD Jones**. No school names.
- Content: CC BY-SA 4.0. Code: MIT.
- Grade deterministically in the browser. A failed check is a bug, not a vibe.
- Static only. No accounts, no backend, no client-side model calls.
- GitHub Pages base is `/Algebra-II-eBook/` unless `LOCAL_ROOT=1` or `ASTRO_BASE` is set.

## Layout

| Path | Role |
| --- | --- |
| `src/lib/curriculum.ts` | 9 chapters, 51 sections |
| `src/lib/packs.ts` | Practice generators + `gradeItem` |
| `src/lib/math.ts` | Fractions, intervals, RNG |
| `src/lib/glossary.ts` / `reference.ts` | Terms and formulas |
| `src/islands/labs/` | Canvas instruments, including piecewise cases |
| `src/pages/chapters/[ch]/[sec].astro` | Section companion page |
| `tests/math.test.ts` | Grader + pack smoke |

## Adding a section

Edit `curriculum.ts` only if the book outline changed. New companion prose goes
on that section object (`why`, `ideas`, `checkpoints`, `lab`, `pack`).

## Adding a pack

1. Implement a `Pack` in `src/lib/packs.ts`.
2. `generate` must be a pure function of the RNG.
3. The first accepted answer must grade true against itself.
4. Point a section’s `pack` field at the new id.
