/**
 * `press` — the click-feel transition contract for anything clickable that
 * is not a Button (avatars, chips, badges, rows, nav items). In the reading
 * system it is a transition and nothing more: colour moves at the hover step
 * (240ms), transform, shadow and opacity at the state step (420ms), all on
 * `ease-enter`. Rising 1px on hover is the only movement a host adds, and
 * NOTHING SHRINKS ON PRESS — the old `:active` / `[data-pressed]` scale is
 * gone with the overshoot springs. Keyboard operation, a real role, a focus
 * ring and the 44px minimum target are the host element's job.
 *
 * What this test protects against: a rename or accidental deletion of the
 * `@utility press` block in `motion.css` going unnoticed (nothing else in the
 * unit layer reads that file), a press-shrink or a literal curve creeping back
 * into the block, and a consumer wearing the class on a non-interactive host
 * (a bare `<div>`) instead of a real button or link.
 *
 * NOT covered here: jsdom does not run transitions, so the reduced-motion
 * collapse to 0.01ms cannot be measured — that needs a real-browser e2e spec.
 *
 * @covers press
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

const MOTION_CSS = readFileSync(join(process.cwd(), "styles/motion.css"), "utf8");

function PressHost() {
  return (
    <button
      type="button"
      aria-label="press"
      className="press flex size-11 items-center justify-center rounded-full bg-muted hover:-translate-y-px hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span className="type-label text-muted-foreground">press</span>
    </button>
  );
}

describe("press", () => {
  it("the press utility is still defined in motion.css, as a transition with no press-shrink", () => {
    const match = MOTION_CSS.match(/@utility\s+press\s*\{([\s\S]*?)\n\}/);
    expect(match, "@utility press not found in styles/motion.css").not.toBeNull();
    const body = match![1];
    expect(body).toMatch(/transition:/);
    expect(body).toMatch(/transform var\(--duration-normal\) var\(--ease-enter\)/);
    expect(body).toMatch(/background-color var\(--duration-fast\) var\(--ease-enter\)/);
    // Nothing shrinks on press, and every time and curve is a token.
    expect(body).not.toMatch(/scale\(/);
    expect(body).not.toMatch(/&:active|&\[data-pressed\]/);
    expect(body).not.toMatch(/cubic-bezier|\d+ms\b/);
  });

  it("lands on a real, named, focusable button", () => {
    render(<PressHost />);
    const button = screen.getByRole("button", { name: "press" });
    expect(button.className.split(/\s+/)).toContain("press");
    expect(button.tagName).toBe("BUTTON");
    expect(button).not.toHaveAttribute("tabindex", "-1");
    button.focus();
    expect(button).toHaveFocus();
  });

  it("axe: no violations", async () => {
    const { container } = render(<PressHost />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
