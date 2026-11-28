/**
 * `surface` — the reading system's depth: two shadows and only two.
 *
 * `shadow-sm` lifts a thumb or a node off its fill; `shadow-lg` floats a
 * popover, a tooltip, a menu, a dialog or an ink figure. Groups are made with
 * space and fill — `bg-muted`, and `bg-background` on `bg-muted` — so most
 * surfaces carry no shadow and no border at all. The old machine ladder
 * (e1–e4, key, pressed, btn, chip, rim, wall, glow) is removed.
 *
 * What this test protects against: a third shadow creeping back into
 * `tokens.css`, the two utilities losing the per-theme `--elevation-*` values
 * they read, and a documented specimen drifting off the two names.
 *
 * NOT covered here: jsdom has no paint, so the actual offsets and the dark
 * theme's heavier alpha cannot be measured — that needs a real-browser spec.
 *
 * @covers surface
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { axe } from "vitest-axe";

const TOKENS_CSS = readFileSync(join(process.cwd(), "styles/tokens.css"), "utf8").replace(
  /\/\*[\s\S]*?\*\//g,
  "",
);

function SurfaceHost() {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-muted p-5">
      <div className="inline-flex gap-0.5 rounded-full bg-muted p-0.75">
        <span className="h-7 rounded-full bg-background px-3 type-nav shadow-sm">thumb</span>
      </div>
      <div className="rounded-xl bg-popover p-2 shadow-lg">
        <span className="type-small text-muted-foreground">popover</span>
      </div>
      <div className="rounded-lg bg-background p-4">
        <span className="type-small">tile on fill</span>
      </div>
    </div>
  );
}

describe("surface", () => {
  it("declares exactly two shadow utilities, each reading an elevation token", () => {
    const keys = [...TOKENS_CSS.matchAll(/(?:^|[;{\s])(--shadow-[a-z0-9-]+)\s*:/g)].map((m) => m[1]);
    expect(keys.sort()).toEqual(["--shadow-lg", "--shadow-sm"]);
    expect(TOKENS_CSS).toMatch(/--shadow-sm:\s*var\(--elevation-sm\)/);
    expect(TOKENS_CSS).toMatch(/--shadow-lg:\s*var\(--elevation-lg\)/);
  });

  it("gives both elevations a value in the light and the dark theme", () => {
    for (const token of ["--elevation-sm", "--elevation-lg"]) {
      const count = (TOKENS_CSS.match(new RegExp(`${token}\\s*:`, "g")) ?? []).length;
      expect(count, `${token} declarations`).toBe(2);
    }
  });

  it("each documented shadow class lands on its host, and the tile carries none", () => {
    const { container, getByText } = render(<SurfaceHost />);
    expect(container.querySelector(".shadow-sm")).toBeInTheDocument();
    expect(container.querySelector(".shadow-lg")).toBeInTheDocument();
    expect(getByText("tile on fill").parentElement?.className).not.toMatch(/shadow|border/);
  });

  it("axe: no violations", async () => {
    const { container } = render(<SurfaceHost />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
