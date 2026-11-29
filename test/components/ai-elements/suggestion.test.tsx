import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Suggestion, Suggestions } from "@/components/ai-elements/suggestion";

describe("Suggestion", () => {
  it("calls onClick with the suggestion text", async () => {
    const onClick = vi.fn();
    render(
      <Suggestions>
        <Suggestion suggestion="Tell me more" onClick={onClick} />
        <Suggestion suggestion="x">Custom label</Suggestion>
      </Suggestions>,
    );
    await userEvent.setup().click(screen.getByRole("button", { name: "Tell me more" }));
    expect(onClick).toHaveBeenCalledWith("Tell me more");
    expect(screen.getByRole("button", { name: "Custom label" })).toBeInTheDocument();
  });
  it("is an optical pill at the Button sm size, with no padding override", () => {
    render(<Suggestion suggestion="a" />);
    const b = screen.getByRole("button");
    expect(b).toHaveClass("optical", "optical-rounded", "control-sm");
    expect(b).not.toHaveClass("rounded-full");
    expect(b.className).not.toMatch(/(^|\s)(px|py|p|h|min-h)-/);
    expect(b.className).not.toContain("size-target-min");
  });
});
