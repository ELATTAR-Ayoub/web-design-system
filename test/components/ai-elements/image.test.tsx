import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { Image } from "@/components/ai-elements/image";

describe("Image", () => {
  it("renders a data URI from base64 + mediaType", () => {
    render(<Image base64="AAAA" mediaType="image/png" alt="gen" uint8Array={new Uint8Array()} />);
    const img = screen.getByAltText("gen");
    expect(img).toHaveAttribute("src", "data:image/png;base64,AAAA");
    expect(img).toHaveClass("rounded-[var(--inner-r,var(--radius-xl))]", "max-w-full");
  });
  it("generating: a square skeleton marked busy, no img yet", () => {
    render(<Image loading alt="gen" />);
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("aria-busy", "true");
    expect(status).toHaveClass("aspect-square");
    expect(screen.queryByRole("img")).toBeNull();
  });
  it("failed: an alert with a retry", () => {
    const onRetry = vi.fn();
    render(<Image error onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("The image couldn't be generated");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalled();
  });
});
