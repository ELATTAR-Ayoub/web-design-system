/**
 * @covers ai-code-block
 *
 * Shiki's `createHighlighter` loads a wasm grammar asynchronously — far too
 * heavy for a unit test and irrelevant to what this restyle changed. Mocked
 * at the module boundary so `CodeBlock` renders its synchronous raw-token
 * fallback, which carries the same text content the highlighted version
 * would.
 */
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockFilename,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ai-elements/code-block";

vi.mock("shiki", () => ({
  // lib/code-theme.ts builds the system theme at import time.
  createCssVariablesTheme: vi.fn(() => ({ name: "elattar-code" })),
  createHighlighter: vi.fn(
    () =>
      new Promise(() => {
        /* never resolves — exercises the synchronous raw-token path only */
      })
  ),
}));

const sample = "const answer = 42;";

describe("CodeBlock", () => {
  it("renders the code immediately, before any highlighter settles", () => {
    render(<CodeBlock code={sample} language="tsx" />);
    expect(screen.getByText(sample)).toBeInTheDocument();
  });

  it("composes a header with filename and a copy action, per the official example", async () => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: vi.fn().mockResolvedValue(undefined) }, configurable: true });
    const onCopy = vi.fn();

    render(
      <CodeBlock code={sample} language="tsx">
        <CodeBlockHeader>
          <CodeBlockTitle>
            <CodeBlockFilename>index.tsx</CodeBlockFilename>
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton onCopy={onCopy} />
          </CodeBlockActions>
        </CodeBlockHeader>
      </CodeBlock>
    );

    expect(screen.getByText("index.tsx")).toBeInTheDocument();
    const button = screen.getByRole("button", { name: "Copy code" });
    fireEvent.click(button);

    await screen.findByRole("button", { name: "Copied" });
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(sample);
    expect(onCopy).toHaveBeenCalled();
  });

  it("is an ink surface on the token scale — no border, the xl radius", () => {
    const { container } = render(<CodeBlock code={sample} language="tsx" />);
    const root = container.firstElementChild as HTMLElement;
    // 14 (xl) on its own; nested, the card hands down `--inner-r`.
    expect(root).toHaveClass("rounded-[var(--inner-r,var(--radius-xl))]", "bg-ink", "text-ink-foreground");
    expect(root).not.toHaveClass("border");
  });
});

describe("CodeBlockCopyButton — write (cycle 4)", () => {
  it("copies through a caller's write instead of the clipboard", async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    render(
      <CodeBlock code={sample} language="tsx">
        <CodeBlockCopyButton write={write} />
      </CodeBlock>
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }));
    await screen.findByRole("button", { name: "Copied" });
    expect(write).toHaveBeenCalledWith(sample);
  });

  it("shows failed when the caller's write rejects", async () => {
    const write = vi.fn().mockRejectedValue(new Error("blocked"));
    render(
      <CodeBlock code={sample} language="tsx">
        <CodeBlockCopyButton write={write} />
      </CodeBlock>
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }));
    await screen.findByRole("button", { name: "Copy failed, try again" });
  });
});
