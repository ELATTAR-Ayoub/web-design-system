import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { CircleAlert, Heart, Plus, RotateCw } from "lucide-react";

import { Code, Meta, Panel, StateCell, StateGrid } from "@/components/ds/kit";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

import { ContextMenuShowcase } from "./context-menu-showcase";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "context-menu",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "Right-click the card. Toggle \"Track price\", or open Shipping and pick a real speed — both are live state. A context menu is always a shortcut to actions that exist elsewhere too — never the only route to something, since a touch user cannot right-click.",
      render: (
        <Panel label="Right-click the card">
          <ContextMenuShowcase />
        </Panel>
      ),
      source: `"use client";
const [trackPrice, setTrackPrice] = useState(false);
const [shipping, setShipping] = useState("standard");

<ContextMenu>
  <ContextMenuTrigger asChild>
    <div className="grid h-40 place-items-center rounded-lg bg-muted">Right-click me</div>
  </ContextMenuTrigger>
  <ContextMenuContent className="w-60">
    <ContextMenuItem>
      Favourite
      <ContextMenuShortcut><Kbd>F</Kbd></ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuCheckboxItem checked={trackPrice} onCheckedChange={setTrackPrice}>
      Track price
    </ContextMenuCheckboxItem>
    <ContextMenuItem>Share pull</ContextMenuItem>
    <ContextMenuItem disabled disabledReason="Sign in to list this card for trade.">
      List for trade
    </ContextMenuItem>
    <ContextMenuSub>
      <ContextMenuSubTrigger>Shipping</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuLabel>Speed</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuRadioGroup value={shipping} onValueChange={setShipping}>
          <ContextMenuRadioItem value="standard">Standard — 5 days</ContextMenuRadioItem>
          <ContextMenuRadioItem value="expedited">Expedited — 2 days</ContextMenuRadioItem>
          <ContextMenuRadioItem value="overnight">Overnight</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuSubContent>
    </ContextMenuSub>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">Sell for $1,240.00</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description: "The minimal import and call.",
      language: "tsx",
      code: `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

export function CardContextMenu({ children }: { children: React.ReactNode }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger>{children}</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Favourite</ContextMenuItem>
        <ContextMenuItem>Share pull</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "The same four item kinds DropdownMenu offers, because the two components are one vocabulary reached by two gestures. A label names a group; a group keeps related items together for the screen reader as well as the eye.",
      label: "Groups, labels and stateful items",
      render: (
        <Panel label="Right-click the Stash background">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <div className="grid h-40 max-w-xs cursor-context-menu place-items-center rounded-lg bg-muted">
                <p className="type-small text-muted-foreground">Right-click the background</p>
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-60">
              <ContextMenuLabel>Show</ContextMenuLabel>
              <ContextMenuGroup>
                <ContextMenuCheckboxItem checked>Sold cards</ContextMenuCheckboxItem>
                <ContextMenuCheckboxItem>Shipped cards</ContextMenuCheckboxItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuLabel>Sort by</ContextMenuLabel>
              <ContextMenuRadioGroup value="value">
                <ContextMenuRadioItem value="value">Highest value</ContextMenuRadioItem>
                <ContextMenuRadioItem value="recent">Recently acquired</ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuContent>
          </ContextMenu>
        </Panel>
      ),
      source: `<ContextMenuLabel>Show</ContextMenuLabel>
<ContextMenuGroup>
  <ContextMenuCheckboxItem checked>Sold cards</ContextMenuCheckboxItem>
  <ContextMenuCheckboxItem>Shipped cards</ContextMenuCheckboxItem>
</ContextMenuGroup>`,
    },
    {
      kind: "showcase",
      id: "states",
      title: "States",
      description:
        "A context menu is opened on something, so the fixed actions for that thing never wait — only the group that depends on a request does. That group alone shows loading, empty or error, each at a normal row's height. Right-click each.",
      label: "Add to collection: loading · empty · error",
      render: (
        <StateGrid cols={3}>
          <StateCell label="loading" note="aria-busy on the group that waits">
            <ContextMenu>
              <ContextMenuTrigger asChild>
                <div className="grid h-20 w-full cursor-context-menu place-items-center rounded-lg bg-muted">
                  <p className="type-small text-muted-foreground">Right-click</p>
                </div>
              </ContextMenuTrigger>
              <ContextMenuContent className="w-60">
                <ContextMenuItem>
                  <Icon icon={Heart} size="sm" tone="subtle" />
                  Favourite
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuLabel>Add to collection</ContextMenuLabel>
                <ContextMenuGroup aria-busy="true">
                  <ContextMenuItem disabled>
                    <Spinner aria-hidden />
                    Loading collections…
                  </ContextMenuItem>
                </ContextMenuGroup>
              </ContextMenuContent>
            </ContextMenu>
          </StateCell>
          <StateCell label="empty" note="Say so, then offer the way to fill it">
            <ContextMenu>
              <ContextMenuTrigger asChild>
                <div className="grid h-20 w-full cursor-context-menu place-items-center rounded-lg bg-muted">
                  <p className="type-small text-muted-foreground">Right-click</p>
                </div>
              </ContextMenuTrigger>
              <ContextMenuContent className="w-60">
                <ContextMenuItem>
                  <Icon icon={Heart} size="sm" tone="subtle" />
                  Favourite
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuLabel>Add to collection</ContextMenuLabel>
                <ContextMenuItem disabled>No collections yet</ContextMenuItem>
                <ContextMenuItem>
                  <Icon icon={Plus} size="sm" tone="subtle" />
                  New collection
                </ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          </StateCell>
          <StateCell label="error" note="What failed, then the retry">
            <ContextMenu>
              <ContextMenuTrigger asChild>
                <div className="grid h-20 w-full cursor-context-menu place-items-center rounded-lg bg-muted">
                  <p className="type-small text-muted-foreground">Right-click</p>
                </div>
              </ContextMenuTrigger>
              <ContextMenuContent className="w-60">
                <ContextMenuItem>
                  <Icon icon={Heart} size="sm" tone="subtle" />
                  Favourite
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuLabel>Add to collection</ContextMenuLabel>
                <ContextMenuItem disabled>
                  <Icon icon={CircleAlert} size="sm" tone="error" />
                  Couldn&rsquo;t load collections.
                </ContextMenuItem>
                <ContextMenuItem>
                  <Icon icon={RotateCw} size="sm" tone="subtle" />
                  Try again
                </ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          </StateCell>
        </StateGrid>
      ),
      source: `<ContextMenuContent>
  <ContextMenuItem>Favourite</ContextMenuItem>
  <ContextMenuSeparator />
  <ContextMenuLabel>Add to collection</ContextMenuLabel>

  {/* loading — only the group that waits is busy */}
  <ContextMenuGroup aria-busy="true">
    <ContextMenuItem disabled>
      <Spinner aria-hidden />
      Loading collections…
    </ContextMenuItem>
  </ContextMenuGroup>

  {/* empty */}
  <ContextMenuItem disabled>No collections yet</ContextMenuItem>
  <ContextMenuItem>
    <Icon icon={Plus} size="sm" tone="subtle" />
    New collection
  </ContextMenuItem>

  {/* error */}
  <ContextMenuItem disabled>
    <Icon icon={CircleAlert} size="sm" tone="error" />
    Couldn't load collections.
  </ContextMenuItem>
  <ContextMenuItem onSelect={retry}>
    <Icon icon={RotateCw} size="sm" tone="subtle" />
    Try again
  </ContextMenuItem>
</ContextMenuContent>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API Reference",
      description:
        "Every part forwards to its Radix ContextMenuPrimitive counterpart beyond the className merge documented below.",
      blocks: [
        {
          label: "ContextMenuContent",
          body: (
            <Meta
              items={[
                {
                  k: "collisionPadding",
                  v: 'number. Default: 8. A context menu opens at the pointer rather than against a trigger box, so at a narrow viewport an uncapped panel can run past the screen edge — collisionPadding is the primitive\'s own answer to that, not a re-implementation.',
                },
                { k: "Panel", v: "The shared menu panel from dropdown-menu.tsx: rounded-xl bg-popover with p-1.5 and shadow-lg, no border. Every row is an optical-md box (32px at 14/20 text) with a rounded-md corner, concentric with the panel; rows rest in muted ink and take bg-accent with foreground ink when highlighted, destructive rows are destructive ink on a bg-destructive/10 highlight, disabled rows are 40% opacity." },
                { k: "...props", v: "Every Radix ContextMenuPrimitive.Content prop, forwarded directly." },
              ]}
            />
          ),
        },
        {
          label: "ContextMenuItem",
          body: (
            <Meta
              items={[
                { k: "variant", v: '"default" | "destructive". Default: "default". Destructive items go last, after a separator.' },
                { k: "inset", v: "boolean. Reserves one icon slot at the start (optical-reserve-start), so an item with no leading icon lines its text up with items that have one. Logical, so it mirrors under RTL." },
                { k: "disabledReason", v: "Why a disabled item can't be chosen, surfaced via components/ui/disabled.tsx (aria mode — the row is a Radix role=\"menuitem\" div, not a native-disableable element): an always-on aria-describedby plus a click/tap-reachable popover beside the row, without disturbing arrow-key navigation." },
              ]}
            />
          ),
        },
        {
          label: "ContextMenuCheckboxItem / ContextMenuRadioItem",
          body: (
            <Meta
              items={[
                { k: "checked", v: "boolean, for ContextMenuCheckboxItem — controlled." },
                { k: "value", v: "string, for ContextMenuRadioItem — its value within the enclosing ContextMenuRadioGroup." },
                { k: "inset", v: "boolean. Same alignment role as on ContextMenuItem." },
                { k: "Indicator", v: "Fixed: a trailing check (text-action-ink) in a slot that is always there, at the row's inline end — the row keeps its width whether or not it is checked, and a checked row's text turns text-foreground." },
                { k: "disabledReason", v: "Same reason surface as ContextMenuItem." },
              ]}
            />
          ),
        },
        {
          label: "ContextMenuSub",
          body: (
            <p className="type-small text-muted-foreground">
              <Code>ContextMenuSub</Code> + <Code>ContextMenuSubTrigger</Code> +{" "}
              <Code>ContextMenuSubContent</Code>. One nesting level only — a deeper
              hierarchy belongs in a dialog.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description: "Built directly on Radix ContextMenuPrimitive.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Content role", v: 'menu. Items are role="menuitem", role="menuitemcheckbox" or role="menuitemradio" to match the item kind.' },
                {
                  k: "Trigger",
                  v: "Opens on right-click or the keyboard menu key, in addition to the pointer gesture — never the only route to an action, since a touch user cannot reach a right-click.",
                },
                { k: "Disabled items", v: "Announced but not actionable, and skipped by arrow-key navigation." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "keyboard",
      title: "Keyboard",
      description: "Radix's own menu keyboard model — a roving-tabindex list, shared in shape with DropdownMenu and Menubar.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Shift+F10 / Menu key", v: "Opens the menu at the host element's focus position, for a keyboard user who cannot right-click." },
                { k: "↑ / ↓", v: "Moves focus between items, wrapping at the ends." },
                { k: "→", v: "Opens a ContextMenuSub and moves focus into it." },
                { k: "←", v: "Closes an open ContextMenuSub and returns focus to its trigger item." },
                { k: "Enter / Space", v: "Activates the focused item, or toggles a checkbox/radio item, and closes the menu." },
                { k: "Esc", v: "Closes the menu and returns focus to the host element." },
                { k: "Typeahead", v: "Typing jumps to the next item whose label starts with the typed character." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "responsive",
      title: "Responsive",
      description:
        "A context menu opens at the pointer rather than against a trigger box, so the panel that keeps it on-screen has to react to where the click landed, not just to the viewport width.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Collision-aware sizing",
                  v: "ContextMenuContent's max-h and max-w read Radix's own --radix-context-menu-content-available-height/-width, recalculated against collisionPadding (8px) on open — a right-click near the edge of a 375px screen gets a panel clamped to what is actually left, not one that runs off it.",
                },
                {
                  k: "Side flip",
                  v: "Radix can flip the panel to whichever side of the pointer has room — bottom is only the common case, not the only one — and the anim-open / anim-close motion grows from --radix-context-menu-content-transform-origin, so it reads from the pointer on whichever side the panel lands.",
                },
                {
                  k: "Internal scroll",
                  v: "overflow-y-auto on Content means a long list scrolls inside the fixed max-height rather than growing the page — measured with no document overflow at 375, 768, 1440 and 1920.",
                },
                {
                  k: "No right-click on touch",
                  v: "The panel's own sizing is not the touch story — see Accessibility and Keyboard above for the keyboard-menu-key fallback a touch or keyboard user reaches for instead of a right-click.",
                },
                {
                  k: "RTL",
                  v: "min-w-36 and the side/align logic are directional-aware through Radix's own DirectionProvider integration — collision detection flips sides relative to reading direction, not a hard-coded left/right.",
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "source",
      title: "Source",
      blocks: [{ body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} /> }],
    },
  ],
};
