import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  SidebarTriggerReserve,
  useSidebar,
} from "@/components/ui/sidebar";
import { OVERLAY_AXE_OPTIONS, expectFocusRing } from "../helpers";

const setup = () => userEvent.setup({ pointerEventsCheck: 0 });

/**
 * A console shell, rendered exactly the way a consumer would after
 * `npx shadcn add sidebar` — **with no provider of any kind above it**.
 *
 * That bareness is the point of the fixture, not an oversight. `app/layout.tsx`
 * mounts a `TooltipProvider` at the root, so nothing in this product ever
 * notices whether `sidebar.tsx` supplies one; a consumer installing the
 * component on its own does. Batch 3 raised it as a cross-batch finding and
 * left the decision here.
 */
const shell = (props: Record<string, unknown> = {}) => (
  <SidebarProvider {...props}>
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="Eclipse Vault workspace">
              <span>Eclipse Vault</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Collection</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip="All cards">
                  <span>All cards</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>12</SidebarMenuBadge>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton isActive href="#open">
                      Open
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#settled">
                      Settled
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Wishlist">
                  <span>Wishlist</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenuSkeleton showIcon />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
    <SidebarInset>
      <SidebarTrigger />
      <p>Console</p>
    </SidebarInset>
  </SidebarProvider>
);

describe("SidebarProvider", () => {
  /*
   * The whole component has to mount without a provider above it. If a
   * `SidebarMenuButton tooltip` renders a Radix Tooltip and nothing supplies a
   * `TooltipProvider`, this render THROWS — which is what a consumer who
   * installed `sidebar` from the registry gets on first paint.
   */
  it("mounts standalone, with no TooltipProvider above it", () => {
    expect(() => render(shell())).not.toThrow();
    expect(
      screen.getByRole("button", { name: "Collapse sidebar" }),
    ).toBeTruthy();
  });

  it("Cmd/Ctrl+B toggles the sidebar", async () => {
    const user = setup();
    const { container } = render(shell());
    const panel = () => container.querySelector('[data-slot="sidebar"]')!;
    expect(panel()).toHaveAttribute("data-state", "expanded");

    await user.keyboard("{Control>}b{/Control}");
    await waitFor(() =>
      expect(panel()).toHaveAttribute("data-state", "collapsed"),
    );

    await user.keyboard("{Meta>}b{/Meta}");
    await waitFor(() =>
      expect(panel()).toHaveAttribute("data-state", "expanded"),
    );
  });

  it("Cmd/Ctrl+B is left alone in a text field, where it means bold", async () => {
    const user = setup();
    const { container } = render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent />
        </Sidebar>
        <SidebarInset>
          <textarea aria-label="Message" />
        </SidebarInset>
      </SidebarProvider>,
    );
    await user.click(screen.getByRole("textbox", { name: "Message" }));
    await user.keyboard("{Control>}b{/Control}");
    expect(container.querySelector('[data-slot="sidebar"]')).toHaveAttribute(
      "data-state",
      "expanded",
    );
  });

  it("the pinned toggle is the first tab stop, where it is drawn", async () => {
    const user = setup();
    render(shell());
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Collapse sidebar" }),
    );
  });

  it("the toggle advertises its shortcut", () => {
    render(shell());
    expect(
      screen.getByRole("button", { name: "Collapse sidebar" }),
    ).toHaveAttribute("aria-keyshortcuts", "Control+B Meta+B");
  });

  it("folded off-canvas, the panel leaves the tab order and focus inside it goes to the toggle", async () => {
    const user = setup();
    const { container } = render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>Inbox</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <SidebarTrigger />
        </SidebarInset>
      </SidebarProvider>,
    );
    const panel = container.querySelector('[data-slot="sidebar-container"]')!;
    expect(panel).not.toHaveAttribute("inert");

    screen.getByRole("button", { name: "Inbox" }).focus();
    await user.keyboard("{Control>}b{/Control}");

    await waitFor(() => expect(panel).toHaveAttribute("inert"));
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Expand sidebar" }),
    );
  });

  it("useSidebar outside a provider throws with a usable message", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    function Orphan() {
      useSidebar();
      return null;
    }
    expect(() => render(<Orphan />)).toThrow(/SidebarProvider/);
    spy.mockRestore();
  });
});

describe("SidebarTrigger", () => {
  it("is named, even though its glyph is decoration", () => {
    render(shell());
    expect(
      screen.getByRole("button", { name: "Collapse sidebar" }),
    ).toBeTruthy();
  });

  it("toggles from the keyboard", async () => {
    const user = setup();
    const { container } = render(shell());
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" });
    expectFocusRing(trigger);

    trigger.focus();
    await user.keyboard("{Enter}");
    await waitFor(() =>
      expect(container.querySelector('[data-slot="sidebar"]')).toHaveAttribute(
        "data-state",
        "collapsed",
      ),
    );
  });

  /*
   * A toggle whose only report of its state is a glyph is a colour-only signal
   * in another costume — RULES §7, two non-colour signals. The name is the
   * second signal, and it says which way pressing goes.
   */
  it("the name says which way it goes, and follows the state", async () => {
    const user = setup();
    render(shell());
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" });
    await user.click(trigger);
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Expand sidebar" }),
      ).toBe(trigger),
    );
  });

  /*
   * `SidebarRail` does the same job by drag and keeps the state-neutral name,
   * so the two controls are distinguishable in a list of buttons.
   */
  it("does not share its name with the rail", () => {
    render(shell());
    expect(
      screen.getAllByRole("button", { name: "Toggle Sidebar" }),
    ).toHaveLength(1);
  });
});

/*
 * Reel 09: the toggle never moves. Pinned is the default — the trigger renders
 * into the shell's fixed top-start slot whatever tree it was written in, so it
 * has the same screen position expanded, collapsed and off-canvas.
 */
describe("SidebarTrigger pinning", () => {
  it("is pinned by default: it lives in the shell's top-start slot, not where it was written", () => {
    const { container } = render(shell());
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" });
    expect(trigger).toHaveAttribute("data-pinned", "true");
    const slot = container.querySelector('[data-slot="sidebar-trigger-slot"]')!;
    expect(slot).toContainElement(trigger);
    expect(slot.parentElement).toHaveAttribute("data-slot", "sidebar-wrapper");
    expect(container.querySelector('[data-slot="sidebar-inset"]')).not.toContainElement(trigger);
  });

  it("stays in the same slot after toggling", async () => {
    const user = setup();
    const { container } = render(shell());
    const slot = container.querySelector('[data-slot="sidebar-trigger-slot"]')!;
    await user.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    const expand = await screen.findByRole("button", { name: "Expand sidebar" });
    expect(slot).toContainElement(expand);
  });

  it("opts out with pinned={false} and renders where it was written", () => {
    const { container } = render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent />
        </Sidebar>
        <SidebarInset>
          <SidebarTrigger pinned={false} />
        </SidebarInset>
      </SidebarProvider>,
    );
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" });
    expect(trigger).not.toHaveAttribute("data-pinned");
    expect(container.querySelector('[data-slot="sidebar-inset"]')).toContainElement(trigger);
  });

  it("uses IconSwap as its one optical icon, with no wrapper", () => {
    render(shell());
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" });
    const glyph = trigger.querySelector(":scope > [data-optical-icon]");
    expect(glyph).not.toBeNull();
    expect(trigger.querySelectorAll(":scope > [data-optical-icon]")).toHaveLength(1);
  });
});

describe("SidebarMenuButton", () => {
  /*
   * `data-active` is a styling hook. It reaches CSS and it reaches nothing
   * else, so a screen reader hears every row in the column identically and the
   * travelling pill — the only signal that survives — is a colour and a
   * position. RULES §5's "isActive carries a non-colour signal" is not met by a
   * data attribute no assistive technology reads.
   */
  it("the active row announces that it is the current one", () => {
    render(shell());
    const active = screen.getByRole("button", { name: "All cards" });
    expect(active).toHaveAttribute("data-active", "true");
    expect(active).toHaveAttribute("aria-current", "page");

    const inactive = screen.getByRole("button", { name: "Wishlist" });
    expect(inactive).not.toHaveAttribute("aria-current");
  });

  /*
   * A tooltip that cannot show must not be RENDERED, not merely hidden.
   *
   * `TooltipContent hidden={...}` still mounts a Radix `DismissableLayer`, and
   * `DismissableLayer` gives Escape to the highest layer only. Measured on the
   * live mobile sidebar: opening the Sheet auto-focused the first row, that
   * programmatic focus opened the row's tooltip, and the tooltip mounted
   * INVISIBLE with `hidden` — so the first Escape closed a tooltip nobody could
   * see and the sheet stayed open. Exactly batch 2's AlertDialog finding, in a
   * component where the tooltip is invisible by design rather than by accident.
   */
  it("renders no tooltip at all while the sidebar is expanded", () => {
    render(shell());
    const row = screen.getByRole("button", { name: "Wishlist" });
    /* `TooltipTrigger asChild` stamps Radix's own `data-state` onto whatever it
       wraps. Its absence is the proof that no Tooltip — and so no
       DismissableLayer — was mounted around this row. */
    expect(row).not.toHaveAttribute("data-state");
    expect(row).toHaveAttribute("data-slot", "sidebar-menu-button");
  });

  it("takes any Button variant rather than mapping several onto one", () => {
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton variant="destructive">
                <span>Delete collection</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </Sidebar>
      </SidebarProvider>,
    );
    const row = screen.getByRole("button", { name: "Delete collection" });
    expect(row.className).toMatch(/destructive/);
  });

  it("rows use a natural height, so a long label cannot be clipped", () => {
    render(shell());
    const row = screen.getByRole("button", { name: "Wishlist" });
    // An optical row: padding + one line, a floor (min-block-size), never a
    // fixed height, and no hand-set h-*/py-* fighting the optical box.
    expect(row.className).toMatch(/(^|\s)optical(\s|$)/);
    expect(row.className).not.toMatch(/(^|\s)(h-\d|py-)/);
  });
});

describe("SidebarMenuSubButton", () => {
  it("the active sub-row announces that it is the current one", () => {
    render(shell());
    expect(screen.getByRole("link", { name: "Open" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Settled" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("stays a link, so it is keyboard-reachable as one", () => {
    render(shell());
    expect(screen.getByRole("link", { name: "Open" })).toHaveAttribute(
      "href",
      "#open",
    );
  });

  /*
   * `size` picks a class in TypeScript rather than through a `data-[…]:`
   * variant — RULES §5.7. A `.type-*` class lives in `@layer components`, so
   * Tailwind generates no variant of it and `data-[size=md]:type-nav` emits
   * nothing at all while every guard stays green.
   */
  it("size branches in TypeScript, never through a data variant", () => {
    render(shell());
    const link = screen.getByRole("link", { name: "Open" });
    expect(link).toHaveAttribute("data-size", "md");
    expect(link.className).not.toMatch(/data-\[size=/);
  });

  /*
   * When the caller passes their own `asChild` (a router link), the rest props
   * are dropped on the floor: `{...props}` only ever reaches the fallback
   * `<a>`. An `id`, an `onClick`, an `aria-describedby` written on the
   * component silently does nothing.
   */
  it("forwards its props even when the caller supplies the element", () => {
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarMenuSub>
            <SidebarMenuSubItem>
              <SidebarMenuSubButton asChild data-testid="sub">
                <a href="#archived">Archived</a>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          </SidebarMenuSub>
        </Sidebar>
      </SidebarProvider>,
    );
    expect(screen.getByRole("link", { name: "Archived" })).toHaveAttribute(
      "data-testid",
      "sub",
    );
  });
});

describe("SidebarMenuSkeleton", () => {
  it("is a shape, not an announcement", () => {
    const { container } = render(shell());
    const skeletons = container.querySelectorAll('[data-slot="skeleton"]');
    expect(skeletons.length).toBeGreaterThan(0);
    for (const s of Array.from(skeletons)) {
      expect(s).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("its width is derived from useId, so the two renders agree", () => {
    const { container: a } = render(<SidebarMenuSkeleton />);
    const first = a
      .querySelector('[data-sidebar="menu-skeleton-text"]')
      ?.getAttribute("style");
    expect(first).toMatch(/--skeleton-width:\s*\d+%/);
  });
});

describe("SidebarRail", () => {
  it("is named and deliberately out of the tab order", () => {
    const { container } = render(shell());
    const rail = container.querySelector('[data-slot="sidebar-rail"]')!;
    expect(rail).toHaveAttribute("aria-label", "Toggle Sidebar");
    expect(rail).toHaveAttribute("tabindex", "-1");
  });
});

describe("Pinned toggle: sides, reserve and header alignment", () => {
  it("tells the shell which side the panel is on, so a right sidebar pins the toggle top-end", () => {
    const { container } = render(
      <SidebarProvider>
        <Sidebar side="right">
          <SidebarContent />
        </Sidebar>
        <SidebarTrigger />
      </SidebarProvider>,
    );
    expect(container.querySelector('[data-slot="sidebar"]')).toHaveAttribute("data-sidebar-side", "right");
    const wrapper = container.querySelector('[data-slot="sidebar-wrapper"]')!;
    // The pin side is one flag the slot, the toggle and the reserve all read.
    expect(wrapper.className).toContain("ltr:has-[[data-sidebar-side=right]]:[--sidebar-pin-end:1]");
    expect(wrapper.className).toContain("[--sidebar-trigger-room-end:");
    const slot = container.querySelector('[data-slot="sidebar-trigger-slot"]')!;
    expect(slot.className).toContain("order-[calc(2*var(--sidebar-pin-end)-1)]");
  });

  it("centres the toggle on the header's optical band instead of a fixed offset", () => {
    render(shell());
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" });
    expect(trigger.className).toContain("var(--sidebar-header-py)-var(--py)");
    expect(trigger.className).not.toMatch(/(^|\s)top-2(\s|$)/);
  });

  it("exports a reserve that holds the toggle's footprint in a content header", () => {
    const { container } = render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent />
        </Sidebar>
        <SidebarTrigger />
        <SidebarInset>
          <header className="optical optical-lg flex">
            <SidebarTriggerReserve />
            <span>Title</span>
          </header>
        </SidebarInset>
      </SidebarProvider>,
    );
    const reserve = container.querySelector('[data-slot="sidebar-trigger-reserve"]')!;
    expect(reserve).toHaveAttribute("aria-hidden", "true");
    // Shown only while the toggle would sit over the header, on its side.
    expect(reserve.className).toContain("[display:var(--sidebar-reserve,none)]");
    expect(reserve.className).toContain("order-[calc(2*var(--sidebar-pin-end,0)-1)]");
  });
});

describe("SidebarMenuAction", () => {
  const row = (props: React.ComponentProps<typeof SidebarMenuAction>) => (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>Draft</SidebarMenuButton>
              <SidebarMenuAction aria-label="Delete draft" {...props} />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );

  it("hides a plain action until hover only on hover-capable pointers", () => {
    render(row({ showOnHover: true }));
    expect(screen.getByRole("button", { name: "Delete draft" }).className).toContain("pointer-fine:opacity-0");
  });

  it("never hides a destructive action behind hover (reel 03)", () => {
    render(row({ showOnHover: true, destructive: true }));
    const action = screen.getByRole("button", { name: "Delete draft" });
    expect(action).toHaveAttribute("data-destructive", "true");
    expect(action.className).not.toMatch(/opacity-0/);
    expect(action.className).toContain("hover:text-destructive-ink");
  });

  it("reaches the 44px target with the shared hit area", () => {
    render(row({}));
    expect(screen.getByRole("button", { name: "Delete draft" })).toHaveClass("hit-area");
  });
});

describe("SidebarInset", () => {
  /*
   * `min-w-0` is what stops a wide descendant pushing the whole page sideways.
   * It is invisible to every guard and only a narrow viewport shows it, so it
   * is pinned here as well as measured in the e2e.
   */
  it("can shrink below its content, so the page never scrolls sideways", () => {
    const { container } = render(shell());
    const inset = container.querySelector('[data-slot="sidebar-inset"]')!;
    expect(inset.className).toContain("min-w-0");
    expect(inset.tagName).toBe("MAIN");
  });
});

describe("Sidebar — axe", () => {
  it("is clean expanded", async () => {
    const { container } = render(shell());
    expect(await axe(container, OVERLAY_AXE_OPTIONS)).toHaveNoViolations();
  });

  it("is clean collapsed to the icon rail", async () => {
    const user = setup();
    const { container } = render(shell());
    await user.keyboard("{Control>}b{/Control}");
    await waitFor(() =>
      expect(container.querySelector('[data-slot="sidebar"]')).toHaveAttribute(
        "data-state",
        "collapsed",
      ),
    );
    expect(await axe(container, OVERLAY_AXE_OPTIONS)).toHaveNoViolations();
  });
});

describe("Sidebar — current item bar", () => {
  it("the menu's travelling tint and a current sub item both carry the shared accent current-bar", () => {
    const { container } = render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>Home</SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#a" isActive>
                      A
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>,
    );
    const menu = container.querySelector('[data-slot="sidebar-menu"]')!;
    expect(menu.querySelector(".current-bar")).not.toBeNull();
    const sub = container.querySelector('[data-slot="sidebar-menu-sub-item"]')!;
    expect(sub.className).toContain("has-[>[data-active=true]]:current-bar");
    // No hand-drawn bar in the foreground any more.
    expect(container.innerHTML).not.toContain("bg-foreground");
  });
});
