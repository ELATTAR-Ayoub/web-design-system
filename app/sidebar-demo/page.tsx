"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Bell,
  BookOpen,
  ChevronsUpDown,
  CircleGauge,
  Funnel,
  Layers,
  Plus,
  Receipt,
  Sparkles,
  Star,
  Users,
  Wallet,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarCollapsibleGroup,
  SidebarGroupAction,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Kbd } from "@/components/ui/kbd";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const NAV = [
  { label: "Overview", icon: CircleGauge, count: null },
  { label: "Funnels", icon: Funnel, count: null },
  { label: "Retention", icon: Sparkles, count: null },
  { label: "Revenue", icon: Wallet, count: "$24.8k" },
  { label: "Users", icon: Users, count: null },
];

const EXPLORE = [
  { label: "Dashboard", icon: Layers, count: null },
  { label: "Segments", icon: Star, count: null },
  { label: "Reports", icon: Receipt, count: "3" },
];

const SIDES = ["left", "right"] as const;
const VARIANTS = ["sidebar", "floating", "inset"] as const;
const COLLAPSIBLES = ["offcanvas", "icon", "none"] as const;

/** One shell setting: a segmented choice, so the current value reads as
 *  selected (and is announced as pressed) rather than as a filled button. */
function ShellSetting<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="type-small text-muted-foreground">{label}</span>
      <ToggleGroup
        type="single"
        value={value}
        aria-label={label}
        // An empty value is the deselect gesture; one option stays chosen.
        onValueChange={(next) => {
          if (next) onChange(next as T);
        }}
      >
        {options.map((option) => (
          <ToggleGroupItem key={option} value={option}>
            {option}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

export default function SidebarDemoPage() {
  const [side, setSide] = useState<(typeof SIDES)[number]>("left");
  const [variant, setVariant] =
    useState<(typeof VARIANTS)[number]>("sidebar");
  const [collapsible, setCollapsible] =
    useState<(typeof COLLAPSIBLES)[number]>("icon");
  const [active, setActive] = useState("Overview");

  return (
    <SidebarProvider
      // Structural settings remount the provider so state does not leak between geometries.
      key={`${side}-${variant}-${collapsible}`}
      className="min-h-svh"
    >
      {/* Pinned by default (reel 09): the toggle renders into the shell's
          fixed top-start slot, so it never moves when the panel folds. */}
      <SidebarTrigger />
      <Sidebar side={side} variant={variant} collapsible={collapsible}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" tooltip="Lumen workspace">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                  <Icon icon={Sparkles} size="sm" tone="inherit" />
                </span>
                <span className="grid min-w-0 flex-1 text-start group-data-[collapsible=icon]:hidden">
                  <span className="type-nav truncate text-foreground">Lumen</span>
                  <span className="type-small truncate text-muted-foreground">12 members</span>
                </span>
                <Icon icon={ChevronsUpDown} className="ms-auto group-data-[collapsible=icon]:hidden" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarInput
            placeholder="Search cards"
            aria-label="Search cards"
            className="group-data-[collapsible=icon]:hidden"
          />
        </SidebarHeader>

        <SidebarContent>
          <SidebarCollapsibleGroup
            label="Essentials"
            toggleLabel="Toggle Essentials group"
          >
              <SidebarMenu>
                {NAV.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      isActive={active === item.label}
                      onClick={() => setActive(item.label)}
                      tooltip={item.label}
                    >
                      <Icon icon={item.icon} />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                    {item.count && (
                      <SidebarMenuBadge>{item.count}</SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
          </SidebarCollapsibleGroup>

          <SidebarSeparator />

          <SidebarCollapsibleGroup
            label="Explore"
            toggleLabel="Toggle Explore group"
            action={
              <SidebarGroupAction aria-label="Add view">
                <Icon icon={Plus} />
              </SidebarGroupAction>
            }
          >
              <SidebarMenu>
                {EXPLORE.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      isActive={active === item.label}
                      onClick={() => setActive(item.label)}
                      tooltip={item.label}
                    >
                      <Icon icon={item.icon} />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                    {item.count && (
                      <SidebarMenuBadge variant="destructive">{item.count}</SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
          </SidebarCollapsibleGroup>
        </SidebarContent>

        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="What's new">
                <Icon icon={Bell} />
                <span>What&apos;s new</span>
                <SidebarMenuBadge variant="ghost">2</SidebarMenuBadge>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Docs">
                <Icon icon={BookOpen} />
                <span>Docs</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>

        {collapsible !== "none" && <SidebarRail />}
      </Sidebar>

      <SidebarInset>
        {/* --sidebar-trigger-room: the pinned toggle's slot, set only while the
            toggle would otherwise sit over this header. */}
        <header className="flex h-14 shrink-0 items-center gap-3 pe-6 ps-[max(var(--sidebar-trigger-room),--spacing(6))]">
          <span className="type-small text-muted-foreground">{active}</span>
          <div className="ms-auto flex items-center gap-2">
            <span className="type-small hidden text-muted-foreground sm:inline">
              Shortcut
            </span>
            <Kbd>⌘</Kbd>
            <Kbd>B</Kbd>
          </div>
        </header>

        <div className="flex-1 p-6">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <Button variant="secondary" size="sm" asChild>
              <Link href="/design-system/components/sidebar">
                <Icon icon={ArrowLeft} />
                Back to Sidebar
              </Link>
            </Button>
          </div>

          <section className="mb-8 rounded-xl bg-muted p-5">
            <h2 className="type-h4 text-foreground">Shell settings</h2>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-5">
              <ShellSetting
                label="side"
                value={side}
                options={SIDES}
                onChange={setSide}
              />
              <ShellSetting
                label="variant"
                value={variant}
                options={VARIANTS}
                onChange={setVariant}
              />
              <ShellSetting
                label="collapsible"
                value={collapsible}
                options={COLLAPSIBLES}
                onChange={setCollapsible}
              />
            </div>
          </section>

          <div className="max-w-2xl space-y-4">
            <h1 className="type-h2 text-foreground">What only a full viewport can show</h1>
            <p className="type-body text-muted-foreground">
              Four behaviours need a viewport and cannot be shown in a boxed
              specimen.
            </p>
            <ul className="space-y-3">
              <li className="optical-mark type-small text-muted-foreground">
                <Badge variant="outline">1</Badge>
                <span>
                  <strong className="text-foreground">Collapsing.</strong> The
                  trigger and ⌘B fold the panel. The trigger is pinned: it
                  stays in the same corner expanded and collapsed, so a second
                  press undoes the first. In rail mode the panel narrows to the icon
                  column and every label is replaced by a tooltip; off-canvas,
                  it leaves entirely.
                </span>
              </li>
              <li className="optical-mark type-small text-muted-foreground">
                <Badge variant="outline">2</Badge>
                <span>
                  <strong className="text-foreground">The rail.</strong> The
                  strip down the panel&rsquo;s right edge is a hit target
                  along its whole length.
                </span>
              </li>
              <li className="optical-mark type-small text-muted-foreground">
                <Badge variant="outline">3</Badge>
                <span>
                  <strong className="text-foreground">The mobile sheet.</strong>{" "}
                  Under 768px the panel stops being a panel: it becomes a
                  Sheet over a scrim, at 18rem.
                </span>
              </li>
              <li className="optical-mark type-small text-muted-foreground">
                <Badge variant="outline">4</Badge>
                <span>
                  <strong className="text-foreground">Persistence.</strong> The
                  open state is written to a cookie for seven days, so a reload
                  keeps it.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
