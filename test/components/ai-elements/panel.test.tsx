import { ReactFlow, ReactFlowProvider } from "@xyflow/react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Panel } from "@/components/ai-elements/panel";

if (typeof globalThis.DOMMatrixReadOnly === "undefined") {
  class DOMMatrixReadOnlyStub {
    m22 = 1;
  }
  // @ts-expect-error -- minimal stub, not a full DOMMatrix implementation
  globalThis.DOMMatrixReadOnly = DOMMatrixReadOnlyStub;
}

describe("Panel", () => {
  it("floats arbitrary children over the canvas on a filled background panel", () => {
    render(
      <div style={{ height: 300, width: 300 }}>
        <ReactFlowProvider>
          <ReactFlow nodes={[]} edges={[]}>
            <Panel position="top-right">
              <button type="button">Run plan</button>
            </Panel>
          </ReactFlow>
        </ReactFlowProvider>
      </div>
    );

    const button = screen.getByRole("button", { name: "Run plan" });
    expect(button).toBeInTheDocument();
    const panelRoot = button.closest(".react-flow__panel");
    expect(panelRoot?.className).toContain("bg-background");
    // Concentric with the canvas's 2xl corner at an 8px inset (18 − 8 = 10),
    // and it hands its own children 10 − 4 (`concentric`).
    expect(panelRoot).toHaveClass("concentric", "m-2!", "rounded-(--outer-r)", "[--outer-r:var(--radius-lg)]", "[--inset:var(--spacing)]");
  });

  it("respects the position prop React Flow uses for placement", () => {
    render(
      <div style={{ height: 300, width: 300 }}>
        <ReactFlowProvider>
          <ReactFlow nodes={[]} edges={[]}>
            <Panel position="bottom-left">legend</Panel>
          </ReactFlow>
        </ReactFlowProvider>
      </div>
    );

    const panelRoot = screen.getByText("legend").closest(".react-flow__panel");
    expect(panelRoot?.className).toContain("bottom");
    expect(panelRoot?.className).toContain("left");
  });
});
