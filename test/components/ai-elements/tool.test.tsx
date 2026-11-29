import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "@/components/ai-elements/tool";

vi.mock("@/components/ai-elements/code-block", () => ({
  CodeBlock: ({ code }: { code: string }) => <pre data-testid="code">{code}</pre>,
}));

// The state is a status pill with a dot; grey first, a hue only for a signal.
const cases = [
  ["input-streaming", "Pending", "secondary"],
  ["input-available", "Running", "secondary"],
  ["approval-requested", "Awaiting Approval", "warning"],
  ["approval-responded", "Responded", "secondary"],
  ["output-available", "Completed", "success"],
  ["output-denied", "Denied", "warning"],
  ["output-error", "Error", "destructive"],
] as const;

describe("Tool", () => {
  it.each(cases)("%s renders label %s as a %s status pill with a dot", (state, label, variant) => {
    render(
      <Tool>
        <ToolHeader type="tool-search" state={state} />
        <ToolContent />
      </Tool>,
    );
    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.getByText("search")).toHaveClass("type-identifier");
    const pill = screen.getByText(label).closest('[data-slot="badge"]') as HTMLElement;
    expect(pill.getAttribute("data-variant")).toBe(variant);
    expect(pill.querySelector("span.rounded-full.bg-current")).toBeInTheDocument();
  });
  it("an explicit title takes the type-nav emphasis role", () => {
    render(
      <Tool>
        <ToolHeader type="tool-search" state="output-available" title="Web search" />
      </Tool>,
    );
    expect(screen.getByText("Web search")).toHaveClass("type-nav");
  });
  it("dynamic tool uses its name", () => {
    render(
      <Tool>
        <ToolHeader type="dynamic-tool" toolName="lookup" state="output-available" />
      </Tool>,
    );
    expect(screen.getByText("lookup")).toBeInTheDocument();
  });
  it("input and output render JSON; error uses destructive ink", () => {
    const { rerender } = render(
      <>
        <ToolInput input={{ q: 1 }} />
        <ToolOutput output={{ ok: true }} errorText={undefined} />
      </>,
    );
    expect(screen.getByText("Parameters")).toBeInTheDocument();
    expect(screen.getByText("Result")).toBeInTheDocument();
    expect(screen.getAllByTestId("code")[1]).toHaveTextContent('"ok": true');
    rerender(<ToolOutput output={undefined} errorText="boom" />);
    expect(screen.getByText("Error")).toBeInTheDocument();
    expect(screen.getByText("boom").parentElement).toHaveClass("text-destructive-ink");
  });
  it("output renders nothing when empty", () => {
    const { container } = render(<ToolOutput output={undefined} errorText={undefined} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("Tool — concentric body (cycle 4)", () => {
  it("the content is the shared disclosure body and hands nested surfaces 18 − 8", () => {
    render(
      <Tool defaultOpen>
        <ToolHeader type="tool-search" state="output-error" />
        <ToolContent data-testid="content">
          <ToolOutput errorText="boom" output={undefined} />
        </ToolContent>
      </Tool>,
    );
    // The animating box holds only its height; the classes sit on its body.
    const content = screen
      .getByTestId("content")
      .querySelector('[data-slot="collapsible-content-body"]')!;
    // `disclosure-body` itself sets `--inner-r` (18 − 8); no local copy.
    expect(content).toHaveClass("disclosure-body");
    expect(content.className).not.toContain("--inner-r");
    expect(content.className).not.toMatch(/\bpx-2\b|\bpb-2\b/);
    expect(screen.getByRole("alert")).toHaveClass("rounded-inner");
  });
});
