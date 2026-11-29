/**
 * The reading system, asserted by value.
 *
 * `styles/*.css` is the foundation and `RULES.md` §1–§4 is the law that
 * describes it. This file is where the two are held together: the type roles
 * and their faces, the one accent and its aliases, the `-ink` recipe, the
 * three chart greys, the ink instrument surface, and the absence of every
 * name the re-theme removed. A silent edit to any of them fails here first.
 *
 * Source-text assertions on purpose (see `typography-parse.ts`): what the
 * stylesheet SAYS is the contract. Whether a browser computes it is the
 * Playwright suite's claim.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { definedRoles, parse, readTypeset, rulesFor, stripComments } from "./typography-parse";

const read = (rel: string) => readFileSync(join(process.cwd(), ...rel.split("/")), "utf8");

const TOKENS = stripComments(read("styles/tokens.css"));
const ALL_CSS = ["tokens", "typeset", "motion", "utilities"]
  .map((f) => stripComments(read(`styles/${f}.css`)))
  .join("\n");
const TYPESET = readTypeset();
const TOKEN_RULES = parse(TOKENS);

/** The declarations of the first rule whose selector list is exactly `selector`. */
function block(selector: string): Record<string, string> {
  const rule = TOKEN_RULES.find((r) => r.selector === selector);
  if (!rule) throw new Error(`no ${selector} block in styles/tokens.css`);
  return rule.decls;
}

const LIGHT = block(":root, .light");
const DARK = block(".dark");

describe("typography: Geist for everything, the serif for the title only", () => {
  const ROLES = [
    "title", "display", "h1", "h2", "h3", "h4", "h5", "lead", "body", "small", "nav", "cta", "control",
    "xsmall", "label", "identifier", "code",
    "number-sm", "number-base", "number-md", "number-lg", "number-xl",
  ];

  it("defines exactly the reading system's roles", () => {
    expect(definedRoles(TYPESET)).toEqual([...ROLES].sort());
  });

  it("loads Geist and Geist Serif and no other face", () => {
    const faces = [...TOKENS.matchAll(/@font-face\s*\{[^}]*font-family:\s*"([^"]+)"/g)].map((m) => m[1]);
    expect(faces.sort()).toEqual(["Geist", "Geist Serif"]);
    expect(TOKENS).toMatch(/--font-sans:\s*"Geist",/);
    expect(TOKENS).toMatch(/--font-serif:\s*"Geist Serif",/);
    expect(ALL_CSS).not.toMatch(/\bInter\b|Geist Mono|--font-geist-mono/);
  });

  it("sets the serif on type-title alone and monospace on type-code alone", () => {
    const families = new Map<string, string>();
    for (const role of ROLES) {
      const decl = rulesFor(TYPESET, role)
        .map((r) => r.decls["font-family"])
        .find(Boolean);
      families.set(role, decl ?? "");
    }
    const serif = [...families].filter(([, f]) => f.includes("--font-serif")).map(([r]) => r);
    const mono = [...families].filter(([, f]) => f.includes("--font-mono")).map(([r]) => r);
    expect(serif).toEqual(["title"]);
    expect(mono).toEqual(["code"]);
  });

  it("gives type-label its own uppercase and tracking, so no call site needs the class", () => {
    const decls = Object.assign({}, ...rulesFor(TYPESET, "label").map((r) => r.decls));
    expect(decls["text-transform"]).toBe("uppercase");
    expect(decls["letter-spacing"]).toBe("var(--tracking-label)");
    expect(decls["font-weight"]).toBe("500");
    expect(TOKENS).toMatch(/--tracking-label:\s*0\.05em/);
  });

  it("keeps 12px as the floor", () => {
    const sizes = [...TOKENS.matchAll(/--text-([a-z0-9-]+):\s*([\d.]+)rem/g)].map(
      ([, name, rem]) => [name, Number(rem) * 16] as const,
    );
    expect(sizes.length).toBeGreaterThan(10);
    expect(sizes.filter(([, px]) => px < 12), "sizes under the 12px floor").toEqual([]);
  });

  it("sets figures in tabular numerals on the body", () => {
    expect(TOKENS).toMatch(/body\s*\{[^}]*font-variant-numeric:\s*tabular-nums/);
  });
});

describe("colour: grey first, one accent, three states", () => {
  it("builds the neutral scale with zero chroma", () => {
    const neutrals = [...TOKENS.matchAll(/--neutral-\d+:\s*oklch\(([^)]+)\)/g)].map((m) => m[1]);
    expect(neutrals.length).toBe(12);
    expect(neutrals.filter((v) => !/^[\d.]+ 0 0$/.test(v.trim()))).toEqual([]);
  });

  it("re-accents in three lines per theme: action, action-foreground, action-ink", () => {
    for (const theme of [LIGHT, DARK]) {
      for (const key of ["--action", "--action-foreground", "--action-ink"]) {
        expect(theme[key], key).toBeTruthy();
      }
      expect(theme["--primary"]).toBe("var(--action)");
      expect(theme["--primary-foreground"]).toBe("var(--action-foreground)");
      expect(theme["--agent"]).toBe("var(--action)");
    }
  });

  it("mixes each state's text form 72% (amber 62%) toward the foreground", () => {
    for (const theme of [LIGHT, DARK]) {
      expect(theme["--success-ink"]).toBe("color-mix(in oklch, var(--success) 72%, var(--foreground))");
      expect(theme["--destructive-ink"]).toBe("color-mix(in oklch, var(--destructive) 72%, var(--foreground))");
      expect(theme["--warning-ink"]).toBe("color-mix(in oklch, var(--warning) 62%, var(--foreground))");
    }
  });

  it("charts in three greys and a track", () => {
    for (const theme of [LIGHT, DARK]) {
      const charts = Object.keys(theme).filter((k) => k.startsWith("--chart-")).sort();
      expect(charts).toEqual(["--chart-1", "--chart-2", "--chart-3", "--chart-track"]);
      for (const k of charts) expect(theme[k], k).toMatch(/^var\(--neutral-\d+\)$/);
    }
  });

  it("declares the same semantic keys in light and dark", () => {
    const light = Object.keys(LIGHT).sort();
    const dark = Object.keys(DARK).sort();
    expect(light.filter((k) => !dark.includes(k)), "light only").toEqual([]);
    expect(dark.filter((k) => !light.includes(k)), "dark only").toEqual([]);
  });

  it("keeps the ink instrument surface outside both theme blocks", () => {
    for (const theme of [LIGHT, DARK]) {
      expect(Object.keys(theme).filter((k) => k.startsWith("--ink-"))).toEqual([]);
    }
    for (const key of ["--ink-bg", "--ink-surface", "--ink-raised", "--ink-fg", "--ink-muted", "--ink-faint"]) {
      expect(TOKENS, key).toMatch(new RegExp(`${key}:`));
    }
  });
});

describe("what the re-theme removed stays removed", () => {
  const GONE: [string, RegExp][] = [
    ["the value ramp", /--(?:color-)?value(?:-[a-z0-9]+)?\s*:/],
    ["the info hue", /--(?:color-)?info(?:-[a-z0-9]+)?\s*:/],
    ["chart-4 / chart-5", /--(?:color-)?chart-[45]\s*:/],
    ["the pill radius", /--radius-pill\s*:/],
    ["the machine shadows", /--shadow-(?:e[1-4]|key|pressed|btn|chip|rim|wall|glow)[a-z0-9-]*\s*:/],
    ["the page glow", /--page-glow\s*:/],
    ["glass, bloom, foil, sheen, glow, aurora", /@utility\s+(?:glass|bloom|foil|sheen|glow|aurora)-/],
    ["the starfield", /\.starfield\b/],
    ["the badge role", /\.type-badge\b/],
  ];

  it.each(GONE)("%s is declared nowhere in styles/", (_label, re) => {
    expect(ALL_CSS).not.toMatch(re);
  });
});
