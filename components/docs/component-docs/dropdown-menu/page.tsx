import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { CircleAlert, Plus, RotateCw } from "lucide-react";

import { Code, Meta, Row, StateCell, StateGrid } from "@/components/ds/kit";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";

import { DropdownMenuShowcase } from "./dropdown-menu-showcase";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "dropdown-menu",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "The account menu, live: check \"Notify on price drops\" on or off, open Preferences and pick an appearance, and read why Transfer funds is disabled. Destructive items sit last, below a separator, so a mis-click cannot reach them.",
      render: (
        <Row className="justify-center">
          <DropdownMenuShowcase />
        </Row>
      ),
      source: `"use client";
const [notifyOnDrops, setNotifyOnDrops] = useState(true);
const [appearance, setAppearance] = useState("system");

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" className="glyph-xl">
      <Avatar size="sm" data-optical-icon>
        <AvatarFallback className="type-number-sm">VW</AvatarFallback>
      </Avatar>
      <span className="text-foreground">voidwing</span>
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="start" className="w-64">
    <DropdownMenuLabel>
      <span className="block text-foreground">voidwing</span>
      <span className="type-small optical-mark optical-xs mt-1 text-muted-foreground">
        <Icon icon={ShieldCheck} size="xs" tone="success" />
        Verified · Rank 24
      </span>
    </DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>
      <Icon icon={Wallet} size="sm" tone="subtle" />
      Wallet
      <DropdownMenuShortcut><Kbd>⌘W</Kbd></DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem disabled disabledReason="Settle your balance first.">
      Transfer funds
    </DropdownMenuItem>
    <DropdownMenuCheckboxItem checked={notifyOnDrops} onCheckedChange={setNotifyOnDrops}>
      <Icon icon={Bell} size="sm" tone="subtle" />
      Notify on price drops
    </DropdownMenuCheckboxItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        <Icon icon={Settings} size="sm" tone="subtle" />
        Preferences
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuLabel>
          <span className="optical-mark optical-xs">
            <Icon icon={Palette} size="xs" tone="subtle" />
            Appearance
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={appearance} onValueChange={setAppearance}>
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">
      <Icon icon={LogOut} size="sm" tone="inherit" />
      Sign out
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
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
      description:
        "A minimal account menu — trigger, a couple of items, a destructive item set apart by a separator.",
      language: "tsx",
      code: `import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AccountMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Wallet</DropdownMenuItem>
        <DropdownMenuItem>Favourites</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "Checkbox items for independent toggles, radio items for one-of-many — the same rule as the selection controls, in menu form.",
      label: "Checkbox and radio items",
      render: (
        <Row>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Columns</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-52">
              <DropdownMenuLabel>Visible columns</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked>Rarity</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Value</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Condition</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Acquired</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Sort</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-52">
              <DropdownMenuLabel>Sort cards by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value="value">
                <DropdownMenuRadioItem value="value">Highest value</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="rarity">Rarity</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="recent">Recently acquired</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </Row>
      ),
      source: `<DropdownMenuCheckboxItem checked>Rarity</DropdownMenuCheckboxItem>

<DropdownMenuRadioGroup value="value">
  <DropdownMenuRadioItem value="value">Highest value</DropdownMenuRadioItem>
  <DropdownMenuRadioItem value="rarity">Rarity</DropdownMenuRadioItem>
</DropdownMenuRadioGroup>`,
    },
    {
      kind: "showcase",
      id: "states",
      title: "States",
      description:
        "A menu whose items arrive from a request has three more states than the ones it rests in. Each holds the row's footprint — a Spinner in the icon slot, not a taller panel — and none is an empty panel the reader has to guess about. Open each.",
      label: "Saved searches: loading · empty · error",
      render: (
        <StateGrid cols={3}>
          <StateCell label="loading" note="aria-busy on the content">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Saved searches</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-60" aria-busy="true">
                <DropdownMenuItem disabled>
                  <Spinner aria-hidden />
                  Loading saved searches…
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </StateCell>
          <StateCell label="empty" note="A disabled row, never a blank panel">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Saved searches</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-60">
                <DropdownMenuItem disabled>No saved searches yet</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Icon icon={Plus} size="sm" tone="subtle" />
                  Save this search
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </StateCell>
          <StateCell label="error" note="Says what failed, offers the retry">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Saved searches</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-60">
                <DropdownMenuItem disabled>
                  <Icon icon={CircleAlert} size="sm" tone="error" />
                  Couldn&rsquo;t load your searches.
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon icon={RotateCw} size="sm" tone="subtle" />
                  Try again
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </StateCell>
        </StateGrid>
      ),
      source: `// loading — the row keeps its height; the Spinner takes the icon slot
<DropdownMenuContent aria-busy="true">
  <DropdownMenuItem disabled>
    <Spinner aria-hidden />
    Loading saved searches…
  </DropdownMenuItem>
</DropdownMenuContent>

// empty — say so, and offer the way to fill it
<DropdownMenuContent>
  <DropdownMenuItem disabled>No saved searches yet</DropdownMenuItem>
  <DropdownMenuSeparator />
  <DropdownMenuItem>
    <Icon icon={Plus} size="sm" tone="subtle" />
    Save this search
  </DropdownMenuItem>
</DropdownMenuContent>

// error — what failed, then the next step
<DropdownMenuContent>
  <DropdownMenuItem disabled>
    <Icon icon={CircleAlert} size="sm" tone="error" />
    Couldn't load your searches.
  </DropdownMenuItem>
  <DropdownMenuItem onSelect={(event) => { event.preventDefault(); retry(); }}>
    <Icon icon={RotateCw} size="sm" tone="subtle" />
    Try again
  </DropdownMenuItem>
</DropdownMenuContent>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API Reference",
      description:
        "Every part forwards to its Radix DropdownMenuPrimitive counterpart beyond the className merge documented below.",
      blocks: [
        {
          label: "DropdownMenuItem",
          body: (
            <Meta
              items={[
                {
                  k: "variant",
                  v: '"default" | "destructive". Default: "default". Destructive items go last, after a separator.',
                },
                { k: "inset", v: "boolean. Reserves one icon slot at the start (optical-reserve-start: 2·py + 1lh of the optical-md row), so an item with no leading icon lines its text up with items that have one. Logical, so it mirrors under RTL." },
                { k: "disabledReason", v: "Why a disabled item can't be chosen, surfaced via components/ui/disabled.tsx (aria mode — the row is a Radix role=\"menuitem\" div, not a native-disableable element): an always-on aria-describedby plus a click/tap-reachable popover beside the row, without disturbing arrow-key navigation. Kept in parity with ContextMenuItem and MenubarItem." },
                { k: "...props", v: "Every Radix DropdownMenuPrimitive.Item prop (onSelect, disabled, etc.), forwarded directly." },
              ]}
            />
          ),
        },
        {
          label: "DropdownMenuCheckboxItem / DropdownMenuRadioItem",
          body: (
            <Meta
              items={[
                { k: "checked", v: "boolean, for DropdownMenuCheckboxItem — controlled." },
                { k: "value", v: "string, for DropdownMenuRadioItem — its value within the enclosing DropdownMenuRadioGroup." },
                { k: "inset", v: "boolean. Same alignment role as on DropdownMenuItem." },
                { k: "Indicator", v: "Fixed: a trailing check (text-action-ink) in a slot that is always there, pushed to the inline end — the row keeps its width whether or not it is checked, and a checked row's text turns text-foreground." },
                { k: "disabledReason", v: "Same reason surface as DropdownMenuItem." },
              ]}
            />
          ),
        },
        {
          label: "DropdownMenuShortcut",
          body: (
            <p className="type-small text-muted-foreground">
              Pushed to the inline end of the row (ms-auto), set type-xsmall in
              muted ink that turns foreground with the highlighted row. Used for keyboard hints — the account menu preview
              above wraps a real <Code>Kbd</Code> in it for Wallet&rsquo;s{" "}
              <Code>⌘W</Code> — and for live figures like a balance, not decoration.
            </p>
          ),
        },
        {
          label: "DropdownMenuSub",
          body: (
            <p className="type-small text-muted-foreground">
              <Code>DropdownMenuSub</Code> + <Code>DropdownMenuSubTrigger</Code> +{" "}
              <Code>DropdownMenuSubContent</Code>. One nesting level only — a deeper
              hierarchy belongs in a dialog.
            </p>
          ),
        },
        {
          label: "DropdownMenuContent",
          body: (
            <Meta
              items={[
                { k: "Panel", v: "rounded-xl bg-popover with p-1.5 and shadow-lg — no border. Every item is an optical-md row (32px at 14/20 text) with a rounded-md corner, concentric with the panel (14 − 6 = 8). Rows rest in muted ink and take bg-accent with foreground ink when highlighted (pointer or keyboard); destructive rows are destructive ink on a bg-destructive/10 highlight; disabled rows are 40% opacity." },
                { k: "align", v: '"start" | "center" | "end". Default: "start".' },
                { k: "sideOffset", v: "number, px. Default: 4." },
                { k: "...props", v: "Every Radix DropdownMenuPrimitive.Content prop, forwarded directly." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description:
        "Built directly on Radix DropdownMenuPrimitive — the roles and relationships below are the primitive's, unmodified by this system's wrapper.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Trigger", v: 'Carries aria-haspopup and aria-expanded, reflecting the open/closed state.' },
                { k: "Content role", v: 'menu. Items are role="menuitem", role="menuitemcheckbox" or role="menuitemradio" to match the item kind.' },
                {
                  k: "Disabled items",
                  v: "A disabled DropdownMenuItem is announced but not actionable and is skipped by arrow-key navigation.",
                },
                {
                  k: "Focus on open",
                  v: "Opening the menu from the keyboard moves focus to the first item; opening it with the pointer focuses the panel, and the first arrow key moves into the items.",
                },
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
      description: "Radix's own menu keyboard model — a roving-tabindex list, not reimplemented here.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Enter / Space / ↓", v: "Opens the trigger and moves focus to the first item." },
                { k: "↑ / ↓", v: "Moves focus between items in the open menu, wrapping at the ends." },
                { k: "→", v: "Opens a DropdownMenuSub and moves focus into it." },
                { k: "←", v: "Closes an open DropdownMenuSub and returns focus to its trigger item." },
                { k: "Enter / Space", v: "Activates the focused item, or toggles a checkbox/radio item, and closes the menu." },
                { k: "Esc", v: "Closes the menu and returns focus to the trigger." },
                { k: "Typeahead", v: "Typing jumps to the next item whose label starts with the typed character." },
                { k: "Disabled items", v: "Skipped entirely by arrow-key traversal." },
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
        "DropdownMenuContent's own sizing is anchored to its trigger, not to the viewport — the panel is only ever as constrained as the space around wherever the trigger sits.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Width",
                  v: "w-(--radix-dropdown-menu-trigger-width) with a min-w-40 floor by default, so a bare panel is as wide as its trigger; a className width replaces it — the account menu preview passes w-64 so the label and shortcut fit, the Examples pass w-52.",
                },
                {
                  k: "Collision-aware height",
                  v: "max-h-(--radix-dropdown-menu-content-available-height), recalculated on open, plus overflow-y-auto — a long list (many columns to toggle, a long sort list) scrolls inside that cap instead of running past the bottom of a 375px screen.",
                },
                {
                  k: "Side flip",
                  v: "Radix repositions the panel to whichever side of the trigger has room, which matters most near the top or bottom edge of a short viewport; the anim-open / anim-close motion grows from --radix-dropdown-menu-content-transform-origin, so it reads from the trigger on whichever side the panel lands.",
                },
                {
                  k: "RTL",
                  v: "align=\"start\" resolves relative to reading direction through Radix's DirectionProvider integration — under an RTL DirectionProvider the account menu in the Preview above opens toward the opposite physical edge, not a hard-coded left.",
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
