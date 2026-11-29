"use client";

import { useState } from "react";
import {
  Check,
  ChevronsUpDown,
  GalleryVerticalEnd,
  Plus,
  Search,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon } from "@/components/ui/icon";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const TEAMS = [
  { name: "Eclipse Vault", plan: "Enterprise" },
  { name: "Acme Corp.", plan: "Startup" },
  { name: "Evil Corp.", plan: "Free" },
];

const VERSIONS = ["1.4.0-beta", "1.3.2", "1.2.9"];

/** The team mark. The row's corner is md (8) and the row's inset is wider
 *  than that, so the two corners share no curve: the tile takes the ladder
 *  step below the row's, sm. */
function Tile() {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-sidebar-primary text-sidebar-primary-foreground">
      <Icon icon={GalleryVerticalEnd} />
    </span>
  );
}

export function TeamSwitcherHeader() {
  const { isMobile } = useSidebar();
  const [team, setTeam] = useState(TEAMS[0]);

  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton size="lg" tooltip={team.name}>
                <Tile />
                <span className="grid min-w-0 flex-1 text-start group-data-[collapsible=icon]:hidden">
                  <span className="type-nav truncate text-foreground">
                    {team.name}
                  </span>
                  <span className="type-small truncate text-muted-foreground">
                    {team.plan}
                  </span>
                </span>
                <Icon icon={ChevronsUpDown} className="group-data-[collapsible=icon]:hidden" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
              align="start"
              side={isMobile ? "bottom" : "right"}
              sideOffset={4}
            >
              <DropdownMenuLabel>Teams</DropdownMenuLabel>
              {TEAMS.map((t) => (
                <DropdownMenuItem key={t.name} onSelect={() => setTeam(t)}>
                  {/* The label takes the room, so the check needs no margin. */}
                  <span className="min-w-0 flex-1 truncate">{t.name}</span>
                  {t.name === team.name && (
                    <Icon icon={Check} size="sm" tone="inherit" label="Current team" />
                  )}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Icon icon={Plus} size="sm" tone="inherit" />
                Add team
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
}

export function VersionSwitcherHeader() {
  const { isMobile } = useSidebar();
  const [version, setVersion] = useState(VERSIONS[0]);

  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton size="lg" tooltip={`Version ${version}`}>
                <Tile />
                <span className="grid min-w-0 flex-1 text-start group-data-[collapsible=icon]:hidden">
                  <span className="type-nav truncate text-foreground">
                    Documentation
                  </span>
                  <span className="type-number-sm truncate text-muted-foreground">
                    v{version}
                  </span>
                </span>
                <Icon icon={ChevronsUpDown} className="group-data-[collapsible=icon]:hidden" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-(--radix-dropdown-menu-trigger-width) min-w-48"
              align="start"
              side={isMobile ? "bottom" : "right"}
              sideOffset={4}
            >
              {VERSIONS.map((v) => (
                <DropdownMenuItem key={v} onSelect={() => setVersion(v)}>
                  <span className="type-number-sm min-w-0 flex-1 truncate">v{v}</span>
                  {v === version && (
                    <Icon icon={Check} size="sm" tone="inherit" label="Current version" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
}

export function SearchFormHeader() {
  return (
    <SidebarHeader>
      <form onSubmit={(event) => event.preventDefault()}>
        <Label htmlFor="ds-sidebar-search" className="sr-only">
          Search the docs
        </Label>
        {/* The glyph is an addon the group spaces (optical md, 32: the menu
            rows' height), not an absolutely placed icon over hand padding. */}
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={Search} size="sm" tone="muted" />
          </InputGroupAddon>
          <InputGroupInput id="ds-sidebar-search" placeholder="Search the docs…" />
        </InputGroup>
      </form>
    </SidebarHeader>
  );
}
