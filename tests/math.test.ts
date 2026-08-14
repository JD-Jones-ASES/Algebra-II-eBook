import { describe, expect, it } from "vitest";
import {
  reduce,
  parseNumber,
  eqF,
  gradeExact,
  gradeInterval,
  fmtComplex,
  mulberry32,
  irand,
} from "../src/lib/math";
import { packs, gradeItem, getPack } from "../src/lib/packs";
import { chapters, allSections, SECTION_COUNT } from "../src/lib/curriculum";
import { renderProse, autoTex, casesTex, piecewisePrompt } from "../src/lib/katex";

describe("fractions", () => {
  it("reduces and compares", () => {
    expect(reduce(2, 4)).toEqual({ n: 1, d: 2 });
    expect(eqF(reduce(-2, -4), reduce(1, 2))).toBe(true);
    expect(parseNumber("3/6")).toEqual({ n: 1, d: 2 });
    expect(parseNumber("0.5")).toEqual({ n: 1, d: 2 });
  });

  it("grades equivalent exact answers", () => {
    expect(gradeExact("1/2", "0.5")).toBe(true);
    expect(gradeExact("4", ["4", "4.0"])).toBe(true);
    expect(gradeExact("3", "2")).toBe(false);
  });

  it("grades intervals", () => {
    expect(gradeInterval("[-2, 5)", "[-2,5)")).toBe(true);
    expect(gradeInterval("(-infty, 3]", "(-infty,3]")).toBe(true);
    expect(gradeInterval("R", "(-infty,infty)")).toBe(true);
    expect(gradeInterval("(0,1)", "[0,1]")).toBe(false);
  });

  it("formats complexes", () => {
    expect(fmtComplex(3, -2)).toBe("3-2i");
    expect(fmtComplex(0, 1)).toBe("i");
  });
});

describe("curriculum", () => {
  it("has nine chapters and 51 sections", () => {
    expect(chapters).toHaveLength(9);
    expect(SECTION_COUNT).toBe(51);
    expect(allSections()).toHaveLength(51);
  });

  it("uses Dolciani ids", () => {
    expect(allSections()[0]!.id).toBe("1-1");
    expect(allSections().at(-1)!.id).toBe("9-4");
  });

  it("every section pack exists", () => {
    for (const s of allSections()) {
      expect(getPack(s.pack), s.id).toBeTruthy();
    }
  });

  it("section 8-4 is piecewise, not a linear-function page", () => {
    const s = allSections().find((x) => x.id === "8-4")!;
    expect(s.lab).toBe("piecewise");
    expect(s.pack).toBe("piecewise");
    expect(s.checkpoints.some((c) => c.prompt.includes("cases"))).toBe(true);
  });

  it("inequality sections are not using the linear-inequality pack", () => {
    expect(allSections().find((x) => x.id === "5-7")!.pack).toBe("poly-ineq");
    expect(allSections().find((x) => x.id === "6-7")!.pack).toBe("rational-ineq");
  });
});

describe("packs", () => {
  it("every pack generates a gradeable item", () => {
    for (const pack of packs) {
      const rng = mulberry32(42);
      const item = pack.generate(rng);
      expect(item.prompt.length).toBeGreaterThan(3);
      const accept = Array.isArray(item.accept) ? item.accept[0]! : item.accept;
      expect(gradeItem(accept, item)).toBe(true);
    }
  });

  it("every pack stays gradeable across many seeds", () => {
    for (const pack of packs) {
      for (let seed = 0; seed < 40; seed++) {
        const item = pack.generate(mulberry32(seed * 97 + 3));
        const accept = Array.isArray(item.accept) ? item.accept[0]! : item.accept;
        expect(gradeItem(accept, item), `${pack.id} seed ${seed}: ${item.prompt}`).toBe(true);
        expect(renderProse(item.prompt), `${pack.id} seed ${seed}`).not.toContain("^{");
      }
    }
  });

  it("linear pack is consistent", () => {
    const pack = packs.find((p) => p.id === "linear-eq")!;
    const item = pack.generate(mulberry32(7));
    const wrong = "99999";
    expect(gradeItem(wrong, item)).toBe(false);
  });

  it("rng is deterministic", () => {
    expect(irand(mulberry32(1), 0, 10)).toBe(irand(mulberry32(1), 0, 10));
  });
});

describe("renderProse", () => {
  it("renders $A = A_0 e^{kt}$ without raw caret-braces", () => {
    const html = renderProse("$A = A_0 e^{kt}$");
    expect(html).toContain("katex");
    expect(html).not.toContain("^{");
    expect(html).toContain("e");
  });

  it("auto-renders leftover e^{kt} in mixed prose", () => {
    const html = autoTex("A = A₀ e^{kt} models growth.");
    expect(html).toContain("katex");
    expect(html).not.toContain("^{");
    expect(html).toContain("A₀");
  });

  it("renders b^x and a_n", () => {
    expect(renderProse("then b^x and a_n")).toContain("katex");
    expect(renderProse("then b^x and a_n")).not.toContain("b^x");
  });

  it("escapes plain HTML", () => {
    expect(renderProse("a < b")).toContain("&lt;");
  });

  it("leaves no raw ^{ in section prose", () => {
    for (const s of allSections()) {
      for (const chunk of [s.why, s.labPrompt, s.bookCue, ...s.ideas.map((i) => i.text), ...s.checkpoints.map((c) => c.prompt)]) {
        const html = renderProse(chunk);
        expect(html, chunk).not.toContain("^{");
      }
    }
  });

  it("renders a standard cases piecewise block", () => {
    const html = renderProse(piecewisePrompt("f(x)", [["x+3", "x<0"], ["5", "x=0"], ["x^2-1", "x>0"]], "$f(-4)=$"));
    expect(html).toContain("katex");
    expect(html).not.toContain("if x<0");
    expect(casesTex([["x", "x\\ge 0"], ["-x", "x<0"]])).toContain("\\begin{cases}");
  });
});

describe("hyperbola drill", () => {
  it("accepts 2/3 and 4/6 for x^2/36 - y^2/16 = 1", () => {
    const item = {
      prompt: "Positive slope of an asymptote of $\\dfrac{x^2}{36}-\\dfrac{y^2}{16}=1$.",
      accept: ["2/3", "4/6"],
      kind: "exact" as const,
    };
    expect(gradeItem("2/3", item)).toBe(true);
    expect(gradeItem("4/6", item)).toBe(true);
    expect(gradeItem("3/2", item)).toBe(false);
    expect(gradeItem("16/36", item)).toBe(false);
    expect(item.prompt).not.toMatch(/that is|from /i);
  });

  it("every hyperbola item is a slope question, and 36/16 accepts 2/3 and 4/6", () => {
    const pack = getPack("hyperbolas")!;
    let found3616 = false;
    for (let seed = 0; seed < 300; seed++) {
      const item = pack.generate(mulberry32(seed));
      expect(item.prompt).toMatch(/Positive slope of an asymptote/);
      expect(item.prompt).not.toMatch(/\$a\$ in|\$b\$ in|vertex/i);
      const accept = Array.isArray(item.accept) ? item.accept[0]! : item.accept;
      expect(gradeItem(accept, item)).toBe(true);
      if (item.prompt.includes("{36}") && item.prompt.includes("{16}")) {
        found3616 = true;
        expect(gradeItem("2/3", item)).toBe(true);
        expect(gradeItem("4/6", item)).toBe(true);
        expect(gradeItem("3/2", item)).toBe(false);
        expect(gradeItem("6", item)).toBe(false);
      }
      if (item.prompt.includes("{25}") && item.prompt.includes("{16}")) {
        expect(gradeItem("4/5", item)).toBe(true);
        expect(item.hint).toMatch(/a=5/);
        expect(item.hint).toMatch(/b=4/);
        expect(item.hint).not.toMatch(/a=6/);
      }
    }
    expect(found3616).toBe(true);
  });

  it("same seed always yields the same item and hint", () => {
    const pack = getPack("hyperbolas")!;
    const a = pack.generate(mulberry32(12345));
    const b = pack.generate(mulberry32(12345));
    expect(a.prompt).toBe(b.prompt);
    expect(a.hint).toBe(b.hint);
    expect(a.accept).toEqual(b.accept);
  });
});

describe("practice voice", () => {
  it("keeps teaching talk out of prompts", () => {
    for (const pack of packs) {
      for (let seed = 0; seed < 25; seed++) {
        const item = pack.generate(mulberry32(seed * 13 + 1));
        expect(item.prompt, `${pack.id} ${item.prompt}`).not.toMatch(/\bthat is\b|\bEnter |\bfrom standard/i);
      }
    }
  });
});
