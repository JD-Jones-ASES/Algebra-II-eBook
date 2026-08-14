import { chapters, allSections } from "./curriculum";
import { glossary } from "./glossary";
import { formulas } from "./reference";
import { packs } from "./packs";

export type Hit = { href: string; title: string; crumb: string };

export function searchIndex(): Hit[] {
  const hits: Hit[] = [
    { href: "", title: "Home", crumb: "Hub" },
    { href: "chapters/", title: "Chapters", crumb: "Outline" },
    { href: "practice/", title: "Practice", crumb: "Drills" },
    { href: "labs/", title: "Labs", crumb: "Instruments" },
    { href: "glossary/", title: "Glossary", crumb: "Terms" },
    { href: "reference/", title: "Reference", crumb: "Formulas" },
    { href: "map/", title: "Map", crumb: "Course" },
    { href: "about/", title: "About", crumb: "License" },
  ];
  for (const ch of chapters) {
    hits.push({
      href: `chapters/${ch.slug}/`,
      title: `Chapter ${ch.n}: ${ch.title}`,
      crumb: "Chapter",
    });
  }
  for (const s of allSections()) {
    hits.push({
      href: `chapters/${String(s.ch).padStart(2, "0")}/${s.id}/`,
      title: `§${s.id} ${s.title}`,
      crumb: `Chapter ${s.ch}`,
    });
  }
  for (const g of glossary) {
    hits.push({ href: `glossary/#${g.id}`, title: g.term, crumb: `Glossary · §${g.section}` });
  }
  for (const f of formulas) {
    hits.push({ href: `reference/#${f.id}`, title: f.title, crumb: `Reference · §${f.section}` });
  }
  for (const p of packs) {
    hits.push({ href: `practice/${p.id}/`, title: p.title, crumb: `Practice · ${p.band}` });
  }
  return hits;
}

export function queryHits(q: string, hits: Hit[]): Hit[] {
  const n = q.trim().toLowerCase();
  if (!n) return hits.slice(0, 12);
  return hits
    .filter((h) => `${h.title} ${h.crumb}`.toLowerCase().includes(n))
    .slice(0, 16);
}
