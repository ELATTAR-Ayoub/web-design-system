import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { CircleAlert, RotateCw } from "lucide-react";

import { Code, FORCED, Meta, Panel, StateCell, StateGrid } from "@/components/ds/kit";
import { Icon } from "@/components/ui/icon";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { Spinner } from "@/components/ui/spinner";

import { MenubarShowcase } from "./menubar-showcase";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "menubar",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "A row of always-visible triggers, for a desktop-style command bar rather than one button's own menu. The View menu's panel toggles and density choice are live state. Reach for this on the admin surface; the collector-facing product uses DropdownMenu instead.",
      render: (
        <Panel label="Admin menubar" note="Future admin surface">
          <MenubarShowcase />
        </Panel>
      ),
      source: `"use client";
const [auditLog, setAuditLog] = useState(true);
const [queueDepth, setQueueDepth] = useState(false);
const [density, setDensity] = useState("comfortable");

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Packs</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New pack<MenubarShortcut><Kbd>⌘N</Kbd></MenubarShortcut></MenubarItem>
      <MenubarSeparator />
      <MenubarItem>Publish queue</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>View</MenubarTrigger>
    <MenubarContent>
      <MenubarLabel>Panels</MenubarLabel>
      <MenubarCheckboxItem checked={auditLog} onCheckedChange={setAuditLog}>
        Audit log
      </MenubarCheckboxItem>
      <MenubarCheckboxItem checked={queueDepth} onCheckedChange={setQueueDepth}>
        Queue depth
      </MenubarCheckboxItem>
      <MenubarSeparator />
      <MenubarLabel>Density</MenubarLabel>
      <MenubarRadioGroup value={density} onValueChange={setDensity}>
        <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
        <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
      </MenubarRadioGroup>
      <MenubarSeparator />
      <MenubarSub>
        <MenubarSubTrigger>Export</MenubarSubTrigger>
        <MenubarSubContent>
          <MenubarItem>Download CSV</MenubarItem>
          <MenubarItem>Download JSON</MenubarItem>
        </MenubarSubContent>
      </MenubarSub>
      <MenubarSeparator />
      <MenubarItem variant="destructive">Reset admin layout</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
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
      description: "The minimal import and call: one MenubarMenu per top-level trigger.",
      language: "tsx",
      code: `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

export function AdminMenubar() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Packs</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New pack</MenubarItem>
          <MenubarItem>Import card set</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,
    },
    {
      kind: "showcase",
      id: "states",
      title: "States",
      description:
        "A trigger rests in muted ink, takes the accent fill on hover and while its menu is open, and draws the focus ring from the keyboard. Inside a panel, a row can be destructive, checked, selected or disabled with its reason. The triggers in the bar never wait: they are the app's own commands. A menu whose list comes from the server (the publish queue here) shows loading, empty or error inside its panel, each at a normal row's height.",
      label: "Trigger, rows, and the publish queue",
      render: (
        <StateGrid cols={4}>
          <StateCell label="rest">
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
              </MenubarMenu>
            </Menubar>
          </StateCell>
          <StateCell label="hover and open" note="Accent fill with foreground ink">
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger className={FORCED.focus}>File</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>New pack</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </StateCell>
          <StateCell label="focus-visible" note="Ring on keyboard focus">
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>New pack</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </StateCell>
          <StateCell label="rows in a panel" note="Checked, selected, destructive, disabled with a reason">
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>View</MenubarTrigger>
                <MenubarContent>
                  <MenubarCheckboxItem checked>Audit log</MenubarCheckboxItem>
                  <MenubarSeparator />
                  <MenubarRadioGroup value="comfortable">
                    <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
                    <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
                  </MenubarRadioGroup>
                  <MenubarSeparator />
                  <MenubarItem disabled disabledReason="Only an owner can archive a set.">
                    Archive set
                  </MenubarItem>
                  <MenubarItem variant="destructive">Delete draft</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </StateCell>
          <StateCell label="loading" note="aria-busy on the group that waits">
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>Queue</MenubarTrigger>
                <MenubarContent>
                  <MenubarLabel>Publish queue</MenubarLabel>
                  <MenubarGroup aria-busy="true">
                    <MenubarItem disabled>
                      <Spinner aria-hidden />
                      Loading the queue…
                    </MenubarItem>
                  </MenubarGroup>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </StateCell>
          <StateCell label="empty" note="Say so, then offer the way to fill it">
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>Queue</MenubarTrigger>
                <MenubarContent>
                  <MenubarLabel>Publish queue</MenubarLabel>
                  <MenubarItem disabled>Nothing waiting to publish</MenubarItem>
                  <MenubarSeparator />
                  <MenubarItem>New pack</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </StateCell>
          <StateCell label="error" note="What failed, then the retry">
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>Queue</MenubarTrigger>
                <MenubarContent>
                  <MenubarLabel>Publish queue</MenubarLabel>
                  <MenubarItem disabled>
                    <Icon icon={CircleAlert} size="sm" tone="error" />
                    Couldn&rsquo;t load the queue.
                  </MenubarItem>
                  <MenubarItem>
                    <Icon icon={RotateCw} size="sm" tone="subtle" />
                    Try again
                  </MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </StateCell>
        </StateGrid>
      ),
      source: `<MenubarContent>
  <MenubarLabel>Publish queue</MenubarLabel>

  {/* loading */}
  <MenubarGroup aria-busy="true">
    <MenubarItem disabled>
      <Spinner aria-hidden />
      Loading the queue…
    </MenubarItem>
  </MenubarGroup>

  {/* empty */}
  <MenubarItem disabled>Nothing waiting to publish</MenubarItem>
  <MenubarSeparator />
  <MenubarItem>New pack</MenubarItem>

  {/* error */}
  <MenubarItem disabled>
    <Icon icon={CircleAlert} size="sm" tone="error" />
    Couldn't load the queue.
  </MenubarItem>
  <MenubarItem onSelect={retry}>
    <Icon icon={RotateCw} size="sm" tone="subtle" />
    Try again
  </MenubarItem>
</MenubarContent>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      description:
        "Every part forwards to its Radix MenubarPrimitive counterpart beyond the className merge documented below.",
      blocks: [
        {
          label: "Menubar",
          body: (
            <p className="type-small text-muted-foreground">
              The root row. Holds one or more <Code>MenubarMenu</Code>, each an independent
              trigger + content pair sharing one keyboard roving group.
            </p>
          ),
        },
        {
          label: "MenubarTrigger",
          body: (
            <Meta
              items={[
                { k: "Box", v: "An optical-md box (32px at 14/20 text), rounded-md: the same box as the rows it opens. Rests in muted ink; hover and the open state take bg-accent with foreground ink; focus-visible draws the 2px ring outline; disabled is 40% opacity." },
                { k: "...props", v: "Every Radix MenubarPrimitive.Trigger prop, forwarded directly." },
              ]}
            />
          ),
        },
        {
          label: "MenubarContent",
          body: (
            <Meta
              items={[
                { k: "align", v: '"start" | "center" | "end". Default: "start".' },
                { k: "alignOffset / sideOffset", v: "number, px. Defaults: -4 and 8." },
                { k: "Panel", v: "The shared menu panel from dropdown-menu.tsx: rounded-xl bg-popover with p-1.5 and shadow-lg, no border; every row an optical-md box with a rounded-md corner, concentric with the panel. Rows highlight to bg-accent with foreground ink; destructive rows are destructive ink on a bg-destructive/10 highlight; disabled rows are 40% opacity." },
              ]}
            />
          ),
        },
        {
          label: "MenubarItem",
          body: (
            <Meta
              items={[
                { k: "variant", v: '"default" | "destructive". Default: "default".' },
                { k: "inset", v: "boolean. Reserves one icon slot at the start (optical-reserve-start), so an item with no leading icon lines its text up with checkbox and radio rows, whose check takes that slot. Logical, so it mirrors under RTL." },
                { k: "disabledReason", v: "Why a disabled item can't be chosen, surfaced via components/ui/disabled.tsx (aria mode: the row is a Radix role=\"menuitem\" div, not a native-disableable element): an always-on aria-describedby plus a click/tap-reachable popover beside the row. Kept in parity with ContextMenuItem and DropdownMenuItem, so all three menus behave alike." },
              ]}
            />
          ),
        },
        {
          label: "MenubarCheckboxItem / MenubarRadioItem",
          body: (
            <Meta
              items={[
                { k: "checked", v: "boolean, for MenubarCheckboxItem: controlled." },
                { k: "value", v: "string, for MenubarRadioItem: its value within the enclosing MenubarRadioGroup." },
                { k: "inset", v: "boolean. Same alignment role as on MenubarItem." },
                { k: "Indicator", v: "Fixed: a LEADING check (text-action-ink) in the row's icon slot, unlike DropdownMenu and ContextMenu, which put it at the end. The slot is always there, so the label starts where an inset item's does, checked or not. A checked row's text turns text-foreground." },
                { k: "disabledReason", v: "Same reason surface as MenubarItem." },
              ]}
            />
          ),
        },
        {
          label: "MenubarSub",
          body: (
            <p className="type-small text-muted-foreground">
              <Code>MenubarSub</Code> + <Code>MenubarSubTrigger</Code> +{" "}
              <Code>MenubarSubContent</Code>. One nesting level only: a deeper hierarchy
              belongs in a dialog.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description: "Built directly on Radix MenubarPrimitive.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Root role", v: "menubar." },
                { k: "Trigger", v: "Carries aria-haspopup and aria-expanded, reflecting the open/closed state." },
                { k: "Content role", v: 'menu. Items are role="menuitem", role="menuitemcheckbox" or role="menuitemradio" to match the item kind.' },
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
      description:
        "Radix's own menu keyboard model, extended across the row: the roving group spans every trigger, not just the items inside one open menu.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Enter / Space / ↓", v: "Opens the focused trigger's menu and moves focus to its first item." },
                { k: "← / →", v: "Moves focus between top-level triggers. While a menu is open, → also closes it and opens the next trigger's menu: the one behaviour DropdownMenu and ContextMenu do not have, since they have only one trigger." },
                { k: "↑ / ↓", v: "Inside an open menu, moves focus between its items, wrapping at the ends." },
                { k: "→ / ←", v: "Inside an open menu, opens/closes a MenubarSub." },
                { k: "Enter / Space", v: "Activates the focused item, or toggles a checkbox/radio item, and closes the menu." },
                { k: "Esc", v: "Closes the open menu and returns focus to its trigger." },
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
        "The row itself does not adapt to width: the layout around it has to.",
      blocks: [
        {
          body: (
            <p className="type-small text-muted-foreground">
              <Code>Menubar</Code> is <Code>flex items-center gap-0.5</Code> with no{" "}
              <Code>flex-wrap</Code> and no built-in horizontal scroll: at the three
              triggers in the Preview above it fits every measured width down to 375px
              (measured in a real browser: no width overflow, no 200%
              zoom overflow, no RTL overflow), but a bar with enough top-level triggers to
              exceed its container will overflow rather than wrap or scroll: the caller
              is responsible for wrapping it in its own <Code>overflow-x-auto</Code> track
              or trimming the trigger count on narrow layouts. Content, not chrome:
              <Code>MenubarContent</Code>&rsquo;s panels are portalled and Radix-positioned
              off the trigger, so they reflow with the viewport independently of the row
              that opened them.
            </p>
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
