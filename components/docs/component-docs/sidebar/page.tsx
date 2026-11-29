import { BadgeCheck, Bell, CircleAlert, CreditCard, LogOut, Plus, RotateCw } from "lucide-react";

import { Code, FORCED, Meta, Note, Panel, PanelGrid, StateCell, StateGrid } from "@/components/ds/kit";
import {
  RailInsetDemo,
  ShellMatrixDemo,
  StateReadoutDemo,
} from "@/components/ds/sidebar-demos";
import {
  SearchFormHeader,
  TeamSwitcherHeader,
  VersionSwitcherHeader,
} from "@/components/ds/sidebar-headers";
import {
  ACCOUNT,
  FOOT_NAV,
  NAV,
  PartStage,
} from "@/components/ds/sidebar-specimens";
import { Icon } from "@/components/ui/icon";
import { UserMenu, type UserMenuItem } from "@/components/ui/user-menu";
import {
  Sidebar,
  SidebarCollapsibleGroup,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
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
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import { cn } from "@/lib/utils";

import { meta } from "./meta";

/** A sidebar part shown in a specimen cell: the cell's full width, square
 *  cornered so the cell's own tile radius frames it. One spelling for every
 *  part stage on this page. */
function CellStage({ children, className }: { children: React.ReactNode; className?: string }) {
  return <PartStage className={cn("w-full rounded-none", className)}>{children}</PartStage>;
}

const FirstIcon = NAV[0].icon;

const ACCOUNT_ITEMS: UserMenuItem[] = [
  { label: "Account", icon: <Icon icon={BadgeCheck} /> },
  { label: "Billing", icon: <Icon icon={CreditCard} /> },
  { label: "Notifications", icon: <Icon icon={Bell} /> },
  { label: "Sign out", icon: <Icon icon={LogOut} />, destructive: true },
];

const BUTTON_VARIANTS = [
  "ghost",
  "default",
  "premium",
  "secondary",
  "outline",
  "destructive",
  "link",
] as const;

function FixtureHeader() {
  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" tooltip="Eclipse Vault workspace">
            <span className="type-number-sm flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
              EV
            </span>
            <span className="grid min-w-0 flex-1 text-start group-data-[collapsible=icon]:hidden">
              <span className="type-nav truncate text-foreground">Eclipse Vault</span>
              <span className="type-small truncate text-muted-foreground">12 members</span>
            </span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarInput placeholder="Search cards" aria-label="Search cards" />
    </SidebarHeader>
  );
}

function FixtureMenu({
  items = NAV,
  activeLabel = NAV[0].label,
  badges = true,
}: {
  items?: typeof NAV;
  activeLabel?: string | null;
  badges?: boolean;
}) {
  return (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.label}>
          <SidebarMenuButton isActive={item.label === activeLabel} tooltip={item.label}>
            <Icon icon={item.icon} />
            <span>{item.label}</span>
          </SidebarMenuButton>
          {badges && item.count && <SidebarMenuBadge>{item.count}</SidebarMenuBadge>}
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

function FixtureContent() {
  return (
    <SidebarContent>
      <SidebarCollapsibleGroup
        label="Collection"
        toggleLabel="Toggle Collection group"
        action={
          <SidebarGroupAction aria-label="Add collection">
            <Icon icon={Plus} />
          </SidebarGroupAction>
        }
      >
        <FixtureMenu />
      </SidebarCollapsibleGroup>
      <SidebarSeparator />
      <SidebarCollapsibleGroup label="Activity" toggleLabel="Toggle Activity group">
        <SidebarMenu>
          {FOOT_NAV.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton tooltip={item.label}>
                <Icon icon={item.icon} />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarCollapsibleGroup>
    </SidebarContent>
  );
}

function FixtureFooter() {
  return (
    <SidebarFooter>
      <UserMenu user={ACCOUNT} items={ACCOUNT_ITEMS} />
    </SidebarFooter>
  );
}

function CompleteFixture() {
  return (
    <>
      <FixtureHeader />
      <FixtureContent />
      <FixtureFooter />
    </>
  );
}

export const spec: ComponentDocSpec = {
  name: "sidebar",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "A real SidebarProvider > Sidebar > SidebarInset shell: a workspace header, two collapsible groups sharing one menu fixture, a footer pinned by UserMenu, and an inset with its own trigger. The trigger, or ⌘B / Ctrl+B, really collapses it to an icon rail. Every other specimen on this page reuses FixtureHeader, FixtureMenu, FixtureContent or FixtureFooter rather than redrawing the sidebar.",
      flush: true,
      render: (
        <div className="grid lg:grid-cols-[1fr_20rem]">
          <div className="relative isolate h-160 transform-gpu overflow-hidden [&_[data-slot=sidebar-container]]:h-full">
            <SidebarProvider className="h-full min-h-0">
              {/* Pinned by default (reel 09): it renders into the shell's
                  top-start slot and never moves when the panel folds. */}
              <SidebarTrigger />
              <Sidebar collapsible="icon">
                <CompleteFixture />
              </Sidebar>
              <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-3 pe-6 ps-[max(var(--sidebar-trigger-room),--spacing(6))]">
                  <span className="type-label text-muted-foreground">Eclipse Vault</span>
                </header>
                <div className="p-6">
                  <p className="type-small max-w-sm text-muted-foreground">
                    This is SidebarInset: the &lt;main&gt; region beside the
                    panel. It moves and narrows as the panel collapses.
                  </p>
                </div>
              </SidebarInset>
            </SidebarProvider>
          </div>
          <div className="p-6">
            <Meta
              items={[
                { k: "Header", v: "One workspace button and one SidebarInput." },
                { k: "Content", v: "The only scrolling region; it owns the shared groups." },
                { k: "Menu", v: "One FixtureMenu supplies active state, counts and tooltips." },
                { k: "Footer", v: "One UserMenu composition, pinned by SidebarFooter." },
                { k: "Spacing", v: "p-2 regions and groups (the rail's icon column in both states), gap-1 menus, optical rows: sm 28, default 32, lg 40." },
                { k: "Toggle", v: "SidebarTrigger is pinned: it holds the shell's top-start slot expanded, collapsed and off-canvas, and the header leaves it room." },
              ]}
            />
          </div>
        </div>
      ),
      source: `<SidebarProvider>
  {/* Pinned by default: it never moves when the panel folds. */}
  <SidebarTrigger />
  <Sidebar collapsible="icon">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" tooltip="Eclipse Vault workspace">
            <span>EV</span>
            <span className="grid min-w-0 flex-1 text-start group-data-[collapsible=icon]:hidden">
              <span>Eclipse Vault</span>
              <span>12 members</span>
            </span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarInput placeholder="Search cards" aria-label="Search cards" />
    </SidebarHeader>
    <SidebarContent>
      <SidebarCollapsibleGroup label="Collection" toggleLabel="Toggle Collection group">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive tooltip="All cards">
              <Icon icon={Layers} />
              <span>All cards</span>
            </SidebarMenuButton>
            <SidebarMenuBadge>1,284</SidebarMenuBadge>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarCollapsibleGroup>
    </SidebarContent>
    <SidebarFooter>
      <UserMenu user={account} items={accountItems} />
    </SidebarFooter>
  </Sidebar>
  <SidebarInset>
    <header className="flex h-16 items-center gap-3 pe-6 ps-[max(var(--sidebar-trigger-room),--spacing(6))]">
      {title}
    </header>
    {children}
  </SidebarInset>
</SidebarProvider>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <p className="type-small max-w-2xl text-muted-foreground">
          Pulls in <Code>badge</Code>,{" "}
          <Code>button</Code>, <Code>collapsible</Code>, <Code>input</Code>,{" "}
          <Code>separator</Code>, <Code>sheet</Code>, <Code>skeleton</Code>,{" "}
          <Code>tooltip</Code> and <Code>use-mobile</Code> as registry
          dependencies. <Code>user-menu</Code> is a separate item: install it
          too for the footer composition shown above.
        </p>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "A minimal SidebarProvider > Sidebar > SidebarContent > SidebarMenuButton composition. SidebarTrigger is pinned by default (reel 09): wherever it is written inside the provider it renders into the shell's fixed top-start slot, so it does not move when the panel collapses and a second click undoes the first without moving the pointer. The inset header pads by --sidebar-trigger-room so its title never sits under the toggle. Pass pinned={false} to render it in place.",
      language: "tsx",
      code: `import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export function AppShell({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <SidebarProvider>
      {/* Pinned by default (reel 09): it renders into the shell's fixed
          top-start slot, so it sits still expanded and collapsed. */}
      <SidebarTrigger />
      <Sidebar collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive tooltip="All cards">
                    All cards
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        {/* --sidebar-trigger-room is the pinned toggle's slot, set only while
            the toggle would sit over the header (panel off-canvas, or phone). */}
        <header className="flex h-16 items-center gap-3 pe-6 ps-[max(var(--sidebar-trigger-room),--spacing(6))]">
          {title}
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}`,
    },
    {
      kind: "showcase",
      id: "variants",
      title: "Variants",
      description:
        "Sidebar's own structural variants (side, variant and collapsible) shown on one interactive shell, plus the row's Button variants applied through SidebarMenuButton.",
      label: "Shell matrix",
      render: (
        <div className="space-y-6">
          <ShellMatrixDemo />
          <div>
            <p className="type-small mb-3 text-muted-foreground">
              Menu button variant: every Button variant is available on a
              row; the default is ghost, not Button&rsquo;s own default, so a
              column of rows is not a wall of accent pills.
            </p>
            <StateGrid cols={4}>
              {BUTTON_VARIANTS.map((variant) => (
                <StateCell key={variant} label={variant}>
                  <CellStage>
                    <SidebarGroup>
                      <SidebarGroupContent>
                        <SidebarMenu>
                          <SidebarMenuItem>
                            <SidebarMenuButton variant={variant}>
                              <Icon icon={FirstIcon} />
                              <span>All cards</span>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        </SidebarMenu>
                      </SidebarGroupContent>
                    </SidebarGroup>
                  </CellStage>
                </StateCell>
              ))}
            </StateGrid>
          </div>
        </div>
      ),
      source: `<Sidebar side="right" variant="floating" collapsible="icon">…</Sidebar>

<SidebarMenuButton variant="destructive">
  <Icon icon={Trash} />
  <span>Delete collection</span>
</SidebarMenuButton>`,
    },
    {
      kind: "showcase",
      id: "sizes",
      title: "Sizes",
      description:
        "SidebarMenuButton's three row heights (24 / 32 / 48) mapped onto Button's own xs / sm / lg ladder. SidebarMenuAction and SidebarMenuBadge centre themselves against these same three heights.",
      label: "Row height",
      render: (
        <StateGrid cols={3}>
          {(["sm", "default", "lg"] as const).map((size) => (
            <StateCell key={size} label={size}>
              <CellStage>
                <SidebarGroup>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton size={size} isActive={size === "default"}>
                          <Icon icon={FirstIcon} />
                          <span>All cards</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </CellStage>
            </StateCell>
          ))}
        </StateGrid>
      ),
      source: `<SidebarMenuButton size="lg">…</SidebarMenuButton>`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "The parts that make a sidebar a product: header patterns, group shapes, row extras, a submenu, a footer, and the full interactive shell with the rail and inset.",
      label: "Compositions",
      render: (
        <div className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-3">
            <Panel label="Team switcher" note="sidebar-07" flush>
              <CellStage><TeamSwitcherHeader /></CellStage>
            </Panel>
            <Panel label="Version switcher" note="sidebar-01" flush>
              <CellStage><VersionSwitcherHeader /></CellStage>
            </Panel>
            <Panel label="Search form" note="sidebar-05" flush>
              <CellStage><SearchFormHeader /></CellStage>
            </Panel>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <Panel label="Labelled group" flush>
              <CellStage>
                <SidebarCollapsibleGroup label="Collection" toggleLabel="Toggle Collection group">
                  <FixtureMenu />
                </SidebarCollapsibleGroup>
              </CellStage>
            </Panel>
            <Panel label="Group + action" flush>
              <CellStage>
                <SidebarCollapsibleGroup
                  label="Collection"
                  toggleLabel="Toggle Collection group"
                  action={<SidebarGroupAction aria-label="Add collection"><Icon icon={Plus} /></SidebarGroupAction>}
                >
                  <FixtureMenu />
                </SidebarCollapsibleGroup>
              </CellStage>
            </Panel>
            <Panel label="Unlabelled group" flush>
              <CellStage>
                <SidebarGroup><SidebarGroupContent><FixtureMenu /></SidebarGroupContent></SidebarGroup>
              </CellStage>
            </Panel>
          </div>

          <Panel label="Row action and menu badge" flush>
            <CellStage>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton><Icon icon={FirstIcon} /><span>All cards</span></SidebarMenuButton>
                      <SidebarMenuAction aria-label="Add card"><Icon icon={Plus} /></SidebarMenuAction>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton><Icon icon={FirstIcon} /><span>Reports</span></SidebarMenuButton>
                      <SidebarMenuBadge>3</SidebarMenuBadge>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </CellStage>
          </Panel>

          <Panel label="Nested rows under the shared active row" flush>
            <CellStage>
              <SidebarGroup><SidebarGroupContent><SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive><Icon icon={FirstIcon} /><span>All cards</span></SidebarMenuButton>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem><SidebarMenuSubButton isActive href="#">Open</SidebarMenuSubButton></SidebarMenuSubItem>
                    <SidebarMenuSubItem><SidebarMenuSubButton href="#">Settled</SidebarMenuSubButton></SidebarMenuSubItem>
                    <SidebarMenuSubItem><SidebarMenuSubButton href="#">Archived</SidebarMenuSubButton></SidebarMenuSubItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
              </SidebarMenu></SidebarGroupContent></SidebarGroup>
            </CellStage>
          </Panel>

          <PanelGrid>
            <Panel label="Footer pinned below empty content" flush>
              <CellStage className="h-80">
                <FixtureHeader />
                <SidebarContent />
                <FixtureFooter />
              </CellStage>
            </Panel>
            <Panel label="Footer pinned below real content" flush>
              <CellStage className="h-80">
                <FixtureContent />
                <FixtureFooter />
              </CellStage>
            </Panel>
          </PanelGrid>

          <Panel label="Rail and inset, in a bounded shell" flush>
            <RailInsetDemo />
          </Panel>

          <Panel label="useSidebar() readout" flush>
            <StateReadoutDemo />
          </Panel>
        </div>
      ),
      source: `<div className="grid gap-4 lg:grid-cols-3">
  <Panel label="Team switcher" note="sidebar-07" flush>
    <TeamSwitcherHeader />
  </Panel>
  <Panel label="Version switcher" note="sidebar-01" flush>
    <VersionSwitcherHeader />
  </Panel>
  <Panel label="Search form" note="sidebar-05" flush>
    <SearchFormHeader />
  </Panel>
</div>

<div className="grid gap-4 lg:grid-cols-3">
  <Panel label="Labelled group" flush>
    <SidebarCollapsibleGroup label="Collection" toggleLabel="Toggle Collection group">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton isActive tooltip="All cards">
            <Icon icon={Layers} />
            <span>All cards</span>
          </SidebarMenuButton>
          <SidebarMenuBadge>1,284</SidebarMenuBadge>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarCollapsibleGroup>
  </Panel>
  <Panel label="Group + action" flush>
    <SidebarCollapsibleGroup
      label="Collection"
      toggleLabel="Toggle Collection group"
      action={
        <SidebarGroupAction aria-label="Add collection">
          <Icon icon={Plus} />
        </SidebarGroupAction>
      }
    >
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton isActive tooltip="All cards">
            <Icon icon={Layers} />
            <span>All cards</span>
          </SidebarMenuButton>
          <SidebarMenuBadge>1,284</SidebarMenuBadge>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarCollapsibleGroup>
  </Panel>
  <Panel label="Unlabelled group" flush>
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive tooltip="All cards">
              <Icon icon={Layers} />
              <span>All cards</span>
            </SidebarMenuButton>
            <SidebarMenuBadge>1,284</SidebarMenuBadge>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  </Panel>
</div>

<Panel label="Row action and menu badge" flush>
  <SidebarGroup>
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <Icon icon={Layers} />
            <span>All cards</span>
          </SidebarMenuButton>
          <SidebarMenuAction aria-label="Add card">
            <Icon icon={Plus} />
          </SidebarMenuAction>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <Icon icon={Layers} />
            <span>Reports</span>
          </SidebarMenuButton>
          <SidebarMenuBadge>3</SidebarMenuBadge>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</Panel>

<Panel label="Submenu — nested rows under the shared active row" flush>
  <SidebarGroup>
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton isActive>
            <Icon icon={Layers} />
            <span>All cards</span>
          </SidebarMenuButton>
          <SidebarMenuSub>
            <SidebarMenuSubItem>
              <SidebarMenuSubButton isActive href="#">Open</SidebarMenuSubButton>
            </SidebarMenuSubItem>
            <SidebarMenuSubItem>
              <SidebarMenuSubButton href="#">Settled</SidebarMenuSubButton>
            </SidebarMenuSubItem>
            <SidebarMenuSubItem>
              <SidebarMenuSubButton href="#">Archived</SidebarMenuSubButton>
            </SidebarMenuSubItem>
          </SidebarMenuSub>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</Panel>

<div className="grid gap-4 lg:grid-cols-2">
  <Panel label="Footer pinned below empty content" flush>
    <SidebarHeader>…</SidebarHeader>
    <SidebarContent />
    <SidebarFooter>
      <UserMenu user={account} items={accountItems} />
    </SidebarFooter>
  </Panel>
  <Panel label="Footer pinned below real content" flush>
    <SidebarContent>…</SidebarContent>
    <SidebarFooter>
      <UserMenu user={account} items={accountItems} />
    </SidebarFooter>
  </Panel>
</div>

<Panel label="Rail and inset, in a bounded shell" flush>
  <RailInsetDemo />
</Panel>

<Panel label="useSidebar() readout" flush>
  <StateReadoutDemo />
</Panel>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      description:
        "Every part Sidebar ships. UserMenu is documented on its own page: Sidebar composes it, it does not own its API.",
      blocks: [
        {
          label: "SidebarProvider & Sidebar",
          body: (
            <Meta
              items={[
                {
                  k: "SidebarProvider",
                  v: "defaultOpen (default true), open, onOpenChange: controls desktop expand/collapse. No required props; wrap the whole shell in exactly one. Also mounts its own TooltipProvider (see Accessibility).",
                },
                {
                  k: "Sidebar",
                  v: 'side ("left" | "right", default left) · variant ("sidebar" | "floating" | "inset", default sidebar) · collapsible ("offcanvas" | "icon" | "none", default offcanvas). No required props.',
                },
                {
                  k: "SidebarTrigger",
                  v: 'Toggles the panel. Directional accessible name ("Collapse sidebar" / "Expand sidebar"), no required props. pinned (default true) holds it in the shell\'s fixed top-start slot, on the rail\'s icon column, so it never moves (reel 09); the sidebar header leaves it room and the content can pad by --sidebar-trigger-room. pinned={false} renders it in place. A ghost icon-sm Button (32, square) whose IconSwap is its optical icon.',
                },
                {
                  k: "SidebarRail",
                  v: "A 16px drag strip that does the same job as the trigger, aria-hidden from the tab sequence (tabindex=-1). No required props.",
                },
                {
                  k: "SidebarInset",
                  v: "The <main> region beside an inset-variant sidebar. Carries min-w-0 so a wide descendant scrolls inside itself instead of widening the whole page. No required props.",
                },
                {
                  k: "useSidebar",
                  v: "Hook returning { state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar }. Throws outside SidebarProvider.",
                },
              ]}
            />
          ),
        },
        {
          label: "Structure",
          body: (
            <Meta
              items={[
                { k: "SidebarHeader / SidebarFooter / SidebarContent", v: 'Plain div regions (React.ComponentProps<"div">). SidebarContent is the only scrolling region. No required props.' },
                { k: "SidebarInput", v: "A styled Input (React.ComponentProps<typeof Input>). No required props beyond what Input itself needs." },
                { k: "SidebarSeparator", v: "A styled Separator. No required props." },
                { k: "SidebarGroup", v: "Plain div wrapper. No required props." },
                { k: "SidebarGroupLabel", v: "asChild?: boolean. No required props." },
                { k: "SidebarGroupAction", v: "A Button rendered as an icon action pinned to a group's top-right corner. Requires an aria-label (it renders icon-only)." },
                { k: "SidebarCollapsibleGroup", v: "label (ReactNode, required), toggleLabel (string, required: names the disclosure toggle), action?, defaultOpen (default true). Wraps Collapsible + SidebarGroup + SidebarGroupContent." },
              ]}
            />
          ),
        },
        {
          label: "Menu",
          body: (
            <Meta
              items={[
                { k: "SidebarMenu / SidebarMenuItem", v: "Plain ul / li wrappers. SidebarMenuItem draws the accent current-bar beside its row when that row is active (see Preview and RULES §4)." },
                { k: "SidebarMenuButton", v: 'isActive? (default false) · variant (any Button variant, default "ghost") · size ("sm" | "default" | "lg", default "default", maps to Button\'s xs/sm/lg) · tooltip?: string | TooltipContent props, plus React.ComponentProps<"button">. isActive writes aria-current="page" unless overridden.' },
                { k: "SidebarMenuAction", v: "An icon-only Button (icon-xs) pinned to a row's inline end. showOnHover? (default false) hides it until the row is hovered or focused, on hover-capable pointers only. destructive? (default false; also implied by variant=\"destructive\") marks a delete, archive or remove: it is never hidden behind hover (reel 03), whatever showOnHover says, and rests in muted ink, turning to the destructive ink on hover and focus. Requires an aria-label." },
                { k: "SidebarMenuBadge", v: 'A styled Badge (React.ComponentProps<typeof Badge>), default variant "secondary". No required props.' },
                { k: "SidebarMenuSkeleton", v: "Loading placeholder row. showIcon? (default false). Its width varies per instance, derived from useId() so server and client agree." },
                { k: "SidebarMenuSub / SidebarMenuSubItem", v: "ul / li wrappers for nested rows. No required props. A SubItem whose button is active draws the accent current-bar beside it." },
                { k: "SidebarMenuSubButton", v: 'asChild? · size ("sm" | "md", default "md") · isActive? · variant?, plus React.ComponentProps<"a">. Stays an <a>; its size branches in TypeScript rather than through a data-[…]: class.' },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description:
        "Interaction states apply to SidebarMenuButton, the part a person actually presses. isActive paints the row itself: the bg-sidebar-accent tint, the nav weight and the current-bar. See Accessibility.",
      blocks: [
        {
          body: (
            <StateGrid cols={4}>
              <StateCell label="rest">
                <CellStage>
                  <SidebarGroup><SidebarGroupContent><SidebarMenu><SidebarMenuItem>
                    <SidebarMenuButton><Icon icon={FirstIcon} /><span>All cards</span></SidebarMenuButton>
                  </SidebarMenuItem></SidebarMenu></SidebarGroupContent></SidebarGroup>
                </CellStage>
              </StateCell>
              <StateCell label="hover" note="Accent fill under the pointer">
                <CellStage>
                  <SidebarGroup><SidebarGroupContent><SidebarMenu><SidebarMenuItem>
                    <SidebarMenuButton className="bg-sidebar-accent text-sidebar-accent-foreground"><Icon icon={FirstIcon} /><span>All cards</span></SidebarMenuButton>
                  </SidebarMenuItem></SidebarMenu></SidebarGroupContent></SidebarGroup>
                </CellStage>
              </StateCell>
              <StateCell label="focus-visible" note="The 2px ring on keyboard focus, 2px off the row">
                <CellStage>
                  <SidebarGroup><SidebarGroupContent><SidebarMenu><SidebarMenuItem>
                    <SidebarMenuButton className={FORCED.focus}><Icon icon={FirstIcon} /><span>All cards</span></SidebarMenuButton>
                  </SidebarMenuItem></SidebarMenu></SidebarGroupContent></SidebarGroup>
                </CellStage>
              </StateCell>
              <StateCell label="active" note="Pill travels here">
                <CellStage>
                  <SidebarGroup><SidebarGroupContent><FixtureMenu items={NAV.slice(0, 1)} /></SidebarGroupContent></SidebarGroup>
                </CellStage>
              </StateCell>
              <StateCell label="disabled">
                <CellStage>
                  <SidebarGroup><SidebarGroupContent><SidebarMenu><SidebarMenuItem>
                    <SidebarMenuButton disabled><Icon icon={FirstIcon} /><span>All cards</span></SidebarMenuButton>
                  </SidebarMenuItem></SidebarMenu></SidebarGroupContent></SidebarGroup>
                </CellStage>
              </StateCell>
              <StateCell label="loading" note="SidebarMenuSkeleton">
                <CellStage>
                  <SidebarGroup><SidebarGroupContent><SidebarMenu>
                    {[0, 1, 2].map((i) => (
                      <SidebarMenuItem key={i}>
                        <SidebarMenuSkeleton showIcon />
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu></SidebarGroupContent></SidebarGroup>
                </CellStage>
              </StateCell>
              <StateCell label="error" note="What failed, and the row that retries">
                <CellStage>
                  <SidebarGroup><SidebarGroupContent><SidebarMenu>
                    <SidebarMenuItem>
                      <p className="optical-mark optical-inline optical-md type-small text-muted-foreground">
                        <Icon icon={CircleAlert} size="sm" tone="error" />
                        <span>Couldn&rsquo;t load your collections.</span>
                      </p>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton><Icon icon={RotateCw} /><span>Try again</span></SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu></SidebarGroupContent></SidebarGroup>
                </CellStage>
              </StateCell>
              <StateCell label="empty" note="A group, not a row">
                <CellStage>
                  <SidebarGroup><SidebarGroupContent>
                    <p className="type-small text-muted-foreground">No cards yet.</p>
                  </SidebarGroupContent></SidebarGroup>
                </CellStage>
              </StateCell>
            </StateGrid>
          ),
        },
        {
          body: (
            <Note tone="action" title="Reading the N/A rows">
              <p>
                <strong>pressed</strong> is N/A: a nav row navigates rather
                than submits, so it has no held-down visual distinct from
                hover. <strong>error</strong> belongs to a group whose rows
                are fetched, like loading: it says what failed and offers a
                row that retries.
              </p>
              <p className="mt-2">
                <strong>success</strong> is N/A for the same reason
                Checkbox&rsquo;s is: the row&rsquo;s action is instant
                navigation or selection, with no async completion of its own
                to draw.
              </p>
              <p className="mt-2">
                <strong>loading</strong> above is the real{" "}
                <Code>SidebarMenuSkeleton</Code>: it derives its randomised
                row width from <Code>useId()</Code> rather than{" "}
                <Code>Math.random()</Code>, so server and client render the
                same value and no hydration mismatch is logged.
              </p>
              <p className="mt-2">
                <strong>empty</strong> belongs to the group, not the row: a
                <Code>SidebarGroup</Code> with nothing in it, not a row with
                nothing in it.
              </p>
            </Note>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description:
        "Three corrections made against upstream shadcn, kept here because the sidebar is the component most likely to be regenerated from it.",
      blocks: [
        {
          body: (
            <Note tone="error" title="The provider is part of the component, not part of the app">
              <p>
                <Code>SidebarMenuButton tooltip</Code> renders a Radix{" "}
                <Code>Tooltip</Code>, and Radix throws: {" "}
                <Code>`Tooltip` must be used within `TooltipProvider`</Code> :
                on first render with no provider above it. A consumer who
                installs <Code>sidebar</Code> from the registry and follows
                the documented composition without an app-level provider got
                a runtime crash on first paint. <Code>SidebarProvider</Code>{" "}
                now supplies its own; nesting is safe because Radix&rsquo;s
                provider is plain context, so the innermost one wins.
              </p>
            </Note>
          ),
        },
        {
          body: (
            <Note title="An active row says so, and the trigger says which way it goes">
              <p>
                <Code>isActive</Code> used to write only <Code>data-active</Code>,
                which reaches CSS and nothing else: the selected row was
                carried by a fill and a colour, both invisible to
                a screen reader. Rows and sub-rows now carry{" "}
                <Code>aria-current=&quot;page&quot;</Code> by default; pass
                your own when a row is not a destination.
              </p>
              <p className="mt-3">
                <Code>SidebarTrigger</Code> used to read &ldquo;Toggle
                Sidebar&rdquo; in both directions, so the glyph alone reported
                state. Its accessible name is now directional:
                &ldquo;Collapse sidebar&rdquo; becomes &ldquo;Expand
                sidebar&rdquo; when pressed. It deliberately carries no{" "}
                <Code>aria-expanded</Code>: Button&rsquo;s ghost variant paints{" "}
                <Code>aria-expanded:bg-accent</Code> for popover triggers,
                which would leave the trigger permanently painted for the
                whole session the sidebar is open.
              </p>
            </Note>
          ),
        },
        {
          body: (
            <Meta
              items={[
                {
                  k: "SidebarProvider",
                  v: "Supplies its own TooltipProvider. Mount it once around the shell; an app-level provider above it is harmless.",
                },
                {
                  k: "SidebarMenuButton isActive",
                  v: 'Paints nothing itself: the menu\'s one pill travels to it, carrying the accent current-bar on its inline-start (reel 10), and the row takes the nav weight. It writes aria-current="page".',
                },
                {
                  k: "SidebarTrigger",
                  v: "Directional accessible name, and an IconSwap that rolls rather than blinks. No aria-expanded, on purpose.",
                },
                {
                  k: "SidebarRail",
                  v: 'aria-label="Toggle Sidebar", tabindex=-1. A 16px invisible drag strip, deliberately not a tab stop and deliberately not named like the trigger.',
                },
                {
                  k: "SidebarMenuSubButton",
                  v: "Stays an <a>. Its size branches in TypeScript, because a .type-* class cannot be reached through a data-[…]: variant.",
                },
                {
                  k: "Mobile close focus",
                  v: "Escape or an outside click closes the off-canvas Sheet and restores focus to whatever opened it (the trigger, or whatever had focus when the keyboard shortcut fired): Radix's own Dialog.Content restore targets a Dialog.Trigger, which the sidebar's Sheet has none of, so it is remembered and restored explicitly.",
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
      description:
        "The panel is reachable without ever touching the trigger, and every row is an ordinary Tab stop.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "⌘B / Ctrl+B",
                  v: "Toggles the sidebar open or closed from anywhere in the document: SidebarProvider listens on window, not on a focused element. Ignored while focus is in a text field (an input, a textarea, a select or contenteditable), so ⌘B / Ctrl+B still means bold there, and when another handler already took the key.",
                },
                { k: "Tab / Shift+Tab", v: "Moves focus row to row, and to the trigger and rail, in document order. A disabled row is removed from the sequence. A desktop off-canvas panel that is folded away is inert: none of its rows can be reached or are announced, and focus that was inside it moves to the trigger as it closes." },
                { k: "Enter / Space", v: "Activates the focused row or the trigger, matching a native <button> or <a>." },
                { k: "Escape", v: "On the mobile off-canvas Sheet, closes the drawer and returns focus to whatever opened it." },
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
        "One breakpoint governs the whole shell: below 768px the panel stops being an inline column and becomes a modal drawer.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Breakpoint",
                  v: "max-width: 767px, read from useIsMobile() (hooks/use-mobile.ts), the same 768px step the rest of the system treats as the mobile/tablet boundary.",
                },
                {
                  k: "≥ 768px",
                  v: 'Sidebar renders inline, sliding under collapsible="offcanvas" or narrowing to an icon rail under collapsible="icon". SidebarRail and SidebarInset only exist in this mode.',
                },
                {
                  k: "< 768px",
                  v: "Sidebar renders as a Radix Sheet: a modal off-canvas drawer at --width-sidebar-mobile, driven by openMobile / setOpenMobile from useSidebar() instead of open / setOpen.",
                },
                {
                  k: "State persistence",
                  v: "The desktop open/closed state is written to a sidebar_state cookie for 7 days, so the panel returns the way it was left. The mobile drawer's open state is not persisted: it always starts closed.",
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
      blocks: [
        { body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} /> },
      ],
    },
  ],
};
