"use client";

import { Icon } from "@/components/ui/icon";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { ToolUIPart } from "ai";
import { ChevronDownIcon, Code } from "lucide-react";
import type { ComponentProps } from "react";

import { getStatusBadge } from "./tool";

export type SandboxRootProps = ComponentProps<typeof Collapsible>;

export const Sandbox = ({ className, ...props }: SandboxRootProps) => (
  <Collapsible
    className={cn(
      "not-prose group mb-4 w-full overflow-hidden rounded-xl bg-ink text-ink-foreground",
      className
    )}
    defaultOpen
    {...props}
  />
);

export interface SandboxHeaderProps {
  title?: string;
  state: ToolUIPart["state"];
  className?: string;
}

export const SandboxHeader = ({
  className,
  title,
  state,
  ...props
}: SandboxHeaderProps) => (
  <CollapsibleTrigger
    aria-busy={state === "input-streaming" || state === "input-available" || undefined}
    className={cn(
      // Vendored change: a sandbox is an ink surface in both themes, so its status pill sits on the ink surface like a badge on a figure.
      // The shared disclosure row on ink; the ring is inset because the card clips.
      "group/disclosure optical optical-xl flex w-full items-center rounded-xl text-start text-ink-foreground transition-colors duration-fast ease-enter outline-none hover:bg-ink-surface focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-40 data-[state=open]:rounded-b-none [&_[data-slot=badge]]:bg-ink-surface [&_[data-slot=badge]]:text-ink-muted",
      className
    )}
    {...props}
  >
    <Icon className="text-ink-muted" icon={Code} tone="inherit" />
    <span className="type-nav min-w-0 truncate">{title}</span>
    <span className="flex min-w-0 flex-1">{getStatusBadge(state)}</span>
    <Icon
      icon={ChevronDownIcon}
      tone="inherit"
      className="text-ink-muted transition-transform duration-normal ease-enter group-data-[state=open]/disclosure:rotate-180"
    />
  </CollapsibleTrigger>
);

export type SandboxContentProps = ComponentProps<typeof CollapsibleContent>;

/** Vendored change: the open/close animation is now `CollapsibleContent`'s own job — it already carries `overflow-hidden` + `data-open:anim-expand` / `data-closed:anim-collapse`. */
export const SandboxContent = ({
  className,
  ...props
}: SandboxContentProps) => (
  <CollapsibleContent className={cn("outline-none", className)} {...props} />
);

export type SandboxTabsProps = ComponentProps<typeof Tabs>;

export const SandboxTabs = ({ className, ...props }: SandboxTabsProps) => (
  <Tabs className={cn("w-full gap-0", className)} {...props} />
);

export type SandboxTabsBarProps = ComponentProps<"div">;

export const SandboxTabsBar = ({
  className,
  ...props
}: SandboxTabsBarProps) => (
  <div
    className={cn(
      "optical-inline optical-md flex w-full items-center",
      className
    )}
    {...props}
  />
);

export type SandboxTabsListProps = ComponentProps<typeof TabsList>;

/** Vendored change: passes `variant="line"` through to the base `TabsList` instead of hand-rolling `rounded-none border-0 bg-transparent`. */
export const SandboxTabsList = ({
  className,
  ...props
}: SandboxTabsListProps) => (
  <TabsList
    className={cn("w-full justify-start", className)}
    variant="line"
    {...props}
  />
);

export type SandboxTabsTriggerProps = ComponentProps<typeof TabsTrigger>;

export const SandboxTabsTrigger = ({
  className,
  ...props
}: SandboxTabsTriggerProps) => (
  <TabsTrigger
    className={cn(
      "flex-none text-ink-muted hover:text-ink-foreground not-data-active:hover:bg-ink-surface data-active:text-ink-foreground",
      className
    )}
    {...props}
  />
);

export type SandboxTabContentProps = ComponentProps<typeof TabsContent>;

export const SandboxTabContent = ({
  className,
  ...props
}: SandboxTabContentProps) => (
  <TabsContent className={cn("mt-0", className)} {...props} />
);
