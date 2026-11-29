import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";

import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { expectFocusRing, expectNoFixedHeight } from "../helpers";

describe("Toggle", () => {
  it("exposes pressed state, not just a colour", async () => {
    const user = userEvent.setup();
    render(<Toggle aria-label="Favourite" />);
    const toggle = screen.getByRole("button", { name: "Favourite" });

    expect(toggle).toHaveAttribute("aria-pressed", "false");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  it("toggles with Space and with Enter from the keyboard", async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(<Toggle aria-label="Favourite" onPressedChange={onPressedChange} />);

    await user.tab();
    expect(screen.getByRole("button")).toHaveFocus();
    expectFocusRing(screen.getByRole("button"));

    await user.keyboard(" ");
    await user.keyboard("{Enter}");
    expect(onPressedChange).toHaveBeenCalledTimes(2);
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(
      <Toggle disabled aria-label="Favourite" onPressedChange={onPressedChange} />,
    );
    await user.click(screen.getByRole("button"));
    expect(onPressedChange).not.toHaveBeenCalled();
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it.each(["sm", "default", "lg"] as const)(
    "does not pin its height at size=%s",
    (size) => {
      render(<Toggle size={size} aria-label="Favourite" />);
      expectNoFixedHeight(screen.getByRole("button"));
    },
  );

  it("offers a size that meets the 40px floor for a standalone icon control", () => {
    // RULES §7: an icon-only control never goes below 40px. On the shared
    // control scale `default` is 40 (control-md) and `lg` 44: an icon-only
    // optical box comes out square, so default is 40 by 40.
    render(<Toggle aria-label="Favourite" />);
    const cls = screen.getByRole("button").className.split(/\s+/);
    expect(cls).toContain("optical");
    expect(cls).toContain("control-md");
  });

  it("has no axe violations across off, on and disabled", async () => {
    const { container } = render(
      <div>
        <Toggle aria-label="Favourite" />
        <Toggle defaultPressed aria-label="Favourite, on" />
        <Toggle disabled aria-label="Favourite, unavailable" />
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("ToggleGroup", () => {
  const group = (
    <ToggleGroup type="single" defaultValue="newest" aria-label="Sort order">
      <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
      <ToggleGroupItem value="price">Price</ToggleGroupItem>
      <ToggleGroupItem value="popular">Popular</ToggleGroupItem>
    </ToggleGroup>
  );

  it("is a single tab stop and moves between options with the arrow keys", async () => {
    const user = userEvent.setup();
    render(group);

    await user.tab();
    expect(screen.getByRole("radio", { name: "Newest" })).toHaveFocus();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Price" })).toHaveFocus();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Popular" })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("radio", { name: "Popular" })).not.toHaveFocus();
  });

  it("carries the selection in ARIA, so it is not colour-only", () => {
    render(group);
    expect(screen.getByRole("radio", { name: "Newest" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("radio", { name: "Price" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("has an accessible group name", () => {
    render(group);
    expect(screen.getByRole("radiogroup", { name: "Sort order" })).toBeInTheDocument();
  });

  it("has no axe violations", async () => {
    const { container } = render(group);
    expect(await axe(container)).toHaveNoViolations();
  });

  // The track is the system segmented control; the size class sits on the
  // track and the segments inherit it, so the radii stay concentric.
  it("is the segmented control, sized by its track; segments inherit", () => {
    const { container } = render(group);
    const track = container.querySelector('[data-slot="toggle-group"]')!;
    expect(track.className).toContain("segmented-track");
    // The track is a 40 control like a default Button; segments take its
    // height and a concentric corner, never a size of their own.
    expect(track.className).toContain("control-md");
    for (const item of screen.getAllByRole("radio")) {
      expect(item.className).toContain("rounded-(--seg-r)");
      expect(item.className).toContain("data-[state=on]:bg-background");
      expect(item.className).not.toMatch(/(^|\s)optical-(xs|sm|md|lg|xl)(\s|$)/);
    }
  });

  // `sm` used to be the default 28 segment with a smaller glyph: a dead size.
  // It is now the 22 step, xs on 12/16 text.
  it("sm is the 32 control step, distinct from default", () => {
    const { container } = render(
      <ToggleGroup type="single" size="sm" defaultValue="a" aria-label="Density">
        <ToggleGroupItem value="a">Compact</ToggleGroupItem>
      </ToggleGroup>,
    );
    const track = container.querySelector('[data-slot="toggle-group"]')!;
    expect(track.className).toContain("control-sm");
    expect(track.className).not.toContain("control-md");
  });

  // `outline` used to be erased inside a group (every segment drops its own
  // ring). It now belongs to the track: one hairline round a clear track,
  // the selected segment muted.
  it("outline draws the hairline on the track, not on each segment", () => {
    const { container } = render(
      <ToggleGroup type="single" variant="outline" defaultValue="a" aria-label="View">
        <ToggleGroupItem value="a">Grid</ToggleGroupItem>
        <ToggleGroupItem value="b">List</ToggleGroupItem>
      </ToggleGroup>,
    );
    const track = container.querySelector('[data-slot="toggle-group"]')!;
    expect(track.className).toContain("ring-border");
    expect(track.className).not.toContain("bg-muted");
    for (const item of screen.getAllByRole("radio")) {
      expect(item.className).toContain("ring-0");
      expect(item.className).toContain("data-[state=on]:bg-muted");
    }
  });
});
