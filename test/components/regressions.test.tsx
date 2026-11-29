/**
 * Regressions found during the optical review cycles. Each test pins the fix
 * in place so the bug cannot quietly return.
 */

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

const hasClass = (el: Element, cls: string) => el.className.split(/\s+/).includes(cls);

describe("regressions", () => {
  it("an enabled command row is not dimmed (cmdk writes data-disabled=\"false\")", () => {
    render(
      <Command>
        <CommandInput aria-label="Search" />
        <CommandList>
          <CommandItem value="open">Open</CommandItem>
        </CommandList>
      </Command>,
    );
    const row = screen.getByRole("option", { name: "Open" });
    expect(row).toHaveAttribute("data-disabled", "false");
    // The row dims only on data-disabled=true, never on the bare attribute.
    expect(row.className).toContain("data-[disabled=true]:disabled-dim");
    expect(hasClass(row, "disabled-dim")).toBe(false);
  });

  it("horizontal carousel arrows are sized to themselves, not stretched to the track", () => {
    render(
      <Carousel>
        <CarouselContent>
          <CarouselItem>One</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>,
    );
    for (const name of ["Previous slide", "Next slide"]) {
      const arrow = screen.getByRole("button", { name });
      // inset-y-0 alone would stretch it; h-fit + my-auto centres it instead.
      expect(hasClass(arrow, "h-fit")).toBe(true);
      expect(hasClass(arrow, "my-auto")).toBe(true);
    }
  });

  it("a disabled calendar day dims once: on the day button, not again on its cell", () => {
    const month = new Date(2026, 0, 1);
    render(<Calendar mode="single" month={month} disabled={new Date(2026, 0, 15)} />);
    const day = screen
      .getAllByRole("button")
      .find((b) => b.hasAttribute("disabled") && b.textContent === "15")!;
    expect(day).toBeTruthy();
    expect(hasClass(day, "disabled-dim")).toBe(true);
    const cell = day.closest("td")!;
    expect(cell.className).not.toMatch(/(?:^|\s)(?:opacity-\d+|disabled-dim|dim)(?:\s|$)/);
  });

  it("a caller's hit-area on a Button is not clipped by its overflow", () => {
    render(
      <Button size="icon-xs" className="hit-area" aria-label="Close">
        x
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Close" });
    expect(hasClass(button, "hit-area")).toBe(true);
    expect(button.className).toContain("[&.hit-area]:overflow-visible");
  });
});
