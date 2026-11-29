/**
 * A server component that imports a VALUE (a class string, a map of icons, a
 * constant) from a `"use client"` module receives a client reference, not the
 * value. Nothing errors: the string is simply missing, and the part renders
 * unstyled. It shipped twice (the hover card lost its panel classes, the toast
 * preview its icons) when a `"use client"` was removed from the importer.
 *
 * Components, hooks and types cross the boundary fine; this checks the rest.
 */

import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "../..");
const DIRS = ["components", "app"];

function walk(dir: string): string[] {
  return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) return walk(rel);
    return /\.(tsx?)$/.test(e.name) ? [rel] : [];
  });
}

const isClient = (rel: string) =>
  /^\s*["']use client["']/.test(fs.readFileSync(path.join(ROOT, rel), "utf8"));

function resolve(spec: string): string | null {
  if (!spec.startsWith("@/")) return null;
  const base = spec.slice(2);
  for (const ext of [".tsx", ".ts", "/index.ts", "/index.tsx"]) {
    if (fs.existsSync(path.join(ROOT, base + ext))) return base + ext;
  }
  return null;
}

// A value, not a component (PascalCase) or a hook (useX).
const isValue = (name: string) =>
  !!name && !/^use[A-Z]/.test(name) && (/^[a-z]/.test(name) || /^[A-Z0-9_]+$/.test(name));

describe("client boundary", () => {
  it("no server module imports a value from a client module", () => {
    const offenders: string[] = [];
    for (const rel of DIRS.flatMap(walk)) {
      if (isClient(rel)) continue;
      // Code samples live in template strings; only real imports count.
      const src = fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/`[^`]*`/g, "``");
      for (const m of src.matchAll(/^import\s+(type\s+)?\{([^}]*)\}\s+from\s+"(@\/[^"]+)"/gm)) {
        if (m[1]) continue;
        const target = resolve(m[3]);
        if (!target || !isClient(target)) continue;
        const values = m[2]
          .split(",")
          .map((n) => n.trim())
          .filter((n) => n && !n.startsWith("type "))
          .map((n) => n.split(/\s+as\s+/)[0])
          .filter(isValue);
        if (values.length) offenders.push(`${rel} ← ${target}: ${values.join(", ")}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
