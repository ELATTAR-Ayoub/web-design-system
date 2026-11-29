/**
 * @covers ai-code-block
 *
 * `CodeBlock` with the REAL Shiki (code-block.test.tsx mocks it): the block
 * ends up coloured, on the system's code roles. It used to stay on its raw,
 * uncoloured first paint whenever highlighting finished before the
 * component's effect subscribed — which, in a browser, was every time.
 */
import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { render, waitFor } from "@testing-library/react";

import { CodeBlock, highlightCode } from "@/components/ai-elements/code-block";

describe("CodeBlock — highlighting lands", () => {
  it("colours tokens with the system theme's variables", async () => {
    const { container } = render(<CodeBlock code="type Plan = { seats: number };" language="ts" />);
    await waitFor(
      () => {
        const colours = [...container.querySelectorAll("pre span[style]")].map((s) => (s as HTMLElement).style.color);
        expect(colours).toContain("var(--shiki-token-keyword)");
      },
      { timeout: 15_000 },
    );
  });

  it("calls back with a result that is already cached", async () => {
    const code = "const cached = 1;";
    await new Promise<void>((resolve) => highlightCode(code, "ts", () => resolve()));
    let calledBack = false;
    const sync = highlightCode(code, "ts", () => {
      calledBack = true;
    });
    expect(sync).not.toBeNull();
    expect(calledBack).toBe(true);
  });

  it("hydrates without a mismatch when the highlight is already cached, then colours", async () => {
    const code = "const hydrate = true;";
    await new Promise<void>((resolve) => highlightCode(code, "ts", () => resolve()));

    // The server paints the raw text even though the cache holds the colours.
    const html = renderToString(<CodeBlock code={code} language="ts" />);
    expect(html).not.toContain("var(--shiki-token-");

    const container = document.createElement("div");
    container.innerHTML = html;
    document.body.append(container);
    const recoverable = vi.fn();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    let root: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => {
        root = hydrateRoot(container, <CodeBlock code={code} language="ts" />, { onRecoverableError: recoverable });
      });
      expect(recoverable).not.toHaveBeenCalled();
      expect(consoleError).not.toHaveBeenCalled();
      await waitFor(() => {
        const colours = [...container.querySelectorAll("pre span[style]")].map((s) => (s as HTMLElement).style.color);
        expect(colours).toContain("var(--shiki-token-keyword)");
      });
    } finally {
      consoleError.mockRestore();
      act(() => root?.unmount());
      container.remove();
    }
  });
});
