import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import {
  FileTree,
  FileTreeFile,
  FileTreeFolder,
} from "@/components/ai-elements/file-tree";

const setup = () => userEvent.setup({ pointerEventsCheck: 0 });

// Trimmed from ae-src/packages/examples/src/file-tree-selection.tsx
const tree = (props: {
  defaultExpanded?: Set<string>;
  selectedPath?: string;
  onSelect?: (path: string) => void;
}) => (
  <FileTree {...props}>
    <FileTreeFolder name="src" path="src">
      <FileTreeFolder name="components" path="src/components">
        <FileTreeFile name="button.tsx" path="src/components/button.tsx" />
      </FileTreeFolder>
      <FileTreeFile name="index.ts" path="src/index.ts" />
    </FileTreeFolder>
  </FileTree>
);

describe("FileTree", () => {
  it("renders the root as a tree and speaks the type/colour roles", () => {
    render(tree({}));
    const root = screen.getByRole("tree");
    // File names are names, not code: sans, on a filled surface.
    expect(root.className).toMatch(/\btype-small\b/);
    expect(root.className).toMatch(/\bbg-muted\b/);
  });

  it("starts collapsed by default", () => {
    render(tree({}));
    expect(screen.queryByText("index.ts")).not.toBeInTheDocument();
  });

  it("expands a folder when its chevron is clicked, and the chevron wears press", async () => {
    const user = setup();
    render(tree({}));

    const folderRow = screen.getByText("src").closest('[role="treeitem"]') as HTMLElement;
    const chevronButton = folderRow.querySelector("button") as HTMLElement;
    expect(chevronButton.className).toMatch(/\bpress\b/);

    await user.click(chevronButton);
    expect(screen.getByText("index.ts")).toBeInTheDocument();
  });

  it("expands via defaultExpanded and reveals nested files", () => {
    render(tree({ defaultExpanded: new Set(["src", "src/components"]) }));
    expect(screen.getByText("index.ts")).toBeInTheDocument();
    expect(screen.getByText("button.tsx")).toBeInTheDocument();
  });

  it("calls onSelect when a file row is clicked, and the row has no press-shrink", async () => {
    const user = setup();
    const onSelect = vi.fn();
    render(tree({ defaultExpanded: new Set(["src"]), onSelect }));

    const fileRow = screen.getByText("index.ts").closest('[role="treeitem"]');
    expect(fileRow?.className).not.toMatch(/\bpress\b/);

    await user.click(fileRow as Element);
    expect(onSelect).toHaveBeenCalledWith("src/index.ts");
  });

  it("selects a file via keyboard (Enter)", async () => {
    const user = setup();
    const onSelect = vi.fn();
    render(tree({ defaultExpanded: new Set(["src"]), onSelect }));

    const fileRow = screen.getByText("index.ts").closest(
      '[role="treeitem"]'
    ) as HTMLElement;
    fileRow.focus();
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledWith("src/index.ts");
  });

  it("highlights the selected file as a background tile on the muted tree", () => {
    render(
      tree({ defaultExpanded: new Set(["src"]), selectedPath: "src/index.ts" })
    );
    const fileRow = screen.getByText("index.ts").closest('[role="treeitem"]');
    expect(fileRow?.className).toMatch(/\bbg-background\b/);
  });

  it("sizes follow RULES: rows are the 44px optical box, the nested chevron is an icon with its hit area restored", () => {
    render(tree({ defaultExpanded: new Set(["src"]) }));
    const folderRow = screen.getByText("src").closest('[role="treeitem"]') as HTMLElement;
    const chevron = folderRow.querySelector("button") as HTMLElement;
    // The chevron is laid out as the row's trailing optical icon (14px); its
    // `hit-area` spreads 14px per side, a 42px hit box inside the 44px row.
    expect(chevron).toHaveAttribute("data-optical-icon");
    expect(chevron).toHaveClass("hit-area");
    // The row carries the open state; `disclosure-row` turns the chevron in CSS.
    expect(folderRow.querySelector('[data-slot="file-tree-row"]')).toHaveAttribute("data-state", "open");
    expect(chevron.querySelector("[data-disclosure-chevron]")).not.toHaveClass("rotate-180");
    const fileRow = screen.getByText("index.ts").closest('[role="treeitem"]');
    // optical-xl on 14/20 text = 44px, the touch floor.
    expect(fileRow).toHaveClass("optical", "optical-xl");
    expect(fileRow?.className).not.toMatch(/\b(px|py|gap|min-h)-/);
  });

  it("shows an empty message and a loading skeleton", () => {
    const { rerender } = render(<FileTree />);
    expect(screen.getByText(/No files yet/)).toBeInTheDocument();
    rerender(<FileTree loading />);
    expect(screen.getByRole("tree")).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByText(/No files yet/)).not.toBeInTheDocument();
  });
});

describe("FileTree — the tree pattern", () => {
  it("folders report aria-expanded, name their chevron, and wrap children in a group", async () => {
    const user = setup();
    render(tree({}));
    const src = screen.getByRole("treeitem", { name: "src" });
    expect(src).toHaveAttribute("aria-expanded", "false");
    await user.click(screen.getByRole("button", { name: "Expand src" }));
    expect(src).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Collapse src" })).toHaveAttribute("tabindex", "-1");
    expect(src.querySelector('[role="group"]')).toContainElement(screen.getByRole("treeitem", { name: "index.ts" }));
  });

  it("Right opens and steps in, Down/Up move, Left steps out and closes, Enter selects", async () => {
    const user = setup();
    const onSelect = vi.fn();
    render(tree({ onSelect }));
    const src = screen.getByRole("treeitem", { name: "src" });
    src.focus();
    await user.keyboard("{ArrowRight}");
    expect(src).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("treeitem", { name: "components" })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("treeitem", { name: "index.ts" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenLastCalledWith("src/index.ts");
    await user.keyboard("{ArrowLeft}");
    expect(src).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(src).toHaveAttribute("aria-expanded", "false");
    await user.keyboard("{End}");
    expect(src).toHaveFocus();
  });
});

describe("FileTree — one tab stop (cycle 4)", () => {
  it("after focus enters the tree only the focused row stays in the tab order", async () => {
    const user = setup();
    render(tree({ defaultExpanded: new Set(["src"]) }));
    const rows = screen.getAllByRole("treeitem");
    rows[0].focus();
    await user.keyboard("{ArrowDown}");
    const focused = document.activeElement as HTMLElement;
    for (const row of screen.getAllByRole("treeitem")) {
      expect(row.tabIndex).toBe(row === focused ? 0 : -1);
    }
  });
});
