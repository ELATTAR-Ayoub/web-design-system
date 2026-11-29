/** The docs kit (components/ds/kit.tsx): the cycle-4 pieces and the light-module contract. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { CommandBlock } from "@/components/ds/code-block";
import { Code, FORCED, MenuStateTarget, PanelGrid, StateCell, Tile } from "@/components/ds/kit";

describe("docs kit", () => {
  it("stays light: kit.tsx never imports the syntax highlighter or the code-block module", () => {
    const source = readFileSync(resolve(__dirname, "../../../components/ds/kit.tsx"), "utf8");
    expect(source).not.toMatch(/react-syntax-highlighter/);
    expect(source).not.toMatch(/from "@\/components\/ds\/code-block"/);
  });

  it("CommandBlock lives beside the highlighter and renders a bash block", () => {
    const { container } = render(<CommandBlock command="npx shadcn@latest init" />);
    expect(container.querySelector("[data-language=bash]")).not.toBeNull();
    expect(screen.getByText(/npx/)).toBeInTheDocument();
  });

  it("StateCell forced draws the state on its specimen; flush drops the tile inset", () => {
    render(
      <>
        <StateCell label="focus" forced="focus">
          <button type="button">Focused</button>
        </StateCell>
        <StateCell label="target" flush>
          <span>Flush</span>
        </StateCell>
      </>,
    );
    const focusTile = screen.getByText("Focused").parentElement as HTMLElement;
    expect(focusTile).toHaveAttribute("data-forced", "focus");
    expect(focusTile.className).toContain("*:outline-ring");
    expect(focusTile.className).toContain("p-4");
    const flushTile = screen.getByText("Flush").parentElement as HTMLElement;
    expect(flushTile.className).not.toContain("p-4");
    expect(FORCED.focus).toBe("outline-2 outline-solid outline-offset-2 outline-ring");
  });

  it("PanelGrid is a container with a two- or three-column grid inside", () => {
    const { container } = render(
      <PanelGrid cols={3}>
        <div>a</div>
      </PanelGrid>,
    );
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveClass("@container");
    expect(outer.firstElementChild).toHaveClass("grid", "@2xl:grid-cols-2", "@4xl:grid-cols-3");
  });

  it("Tile is the foundation pages' filled card", () => {
    render(<Tile>swatches</Tile>);
    expect(screen.getByText("swatches")).toHaveClass("rounded-xl", "bg-muted", "p-5", "flex-col");
  });

  it("MenuStateTarget is focusable, names its keyboard shortcut and takes its tile's corner", () => {
    render(<MenuStateTarget />);
    const target = screen.getByText("Right-click");
    expect(target).toHaveAttribute("tabindex", "0");
    expect(target).toHaveAttribute("aria-keyshortcuts", "Shift+F10");
    expect(target).toHaveClass("rounded-[inherit]", "focus-ring-inset");
  });

  it("Code sits on the system inline-code box", () => {
    render(<Code>pnpm dlx</Code>);
    expect(screen.getByText("pnpm dlx")).toHaveClass("inline-code", "type-code");
  });
});
