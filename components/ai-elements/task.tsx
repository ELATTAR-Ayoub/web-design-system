"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, SearchIcon } from "lucide-react";
import type { ComponentProps } from "react";

export type TaskItemFileProps = ComponentProps<"div">;

export const TaskItemFile = ({
  children,
  className,
  ...props
}: TaskItemFileProps) => (
  <div
    className={cn(
      "inline-flex items-center gap-1 rounded-sm bg-background px-1.5 py-0.5 type-identifier text-foreground",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export type TaskItemProps = ComponentProps<"div">;

export const TaskItem = ({ children, className, ...props }: TaskItemProps) => (
  <div className={cn("type-small text-muted-foreground", className)} {...props}>
    {children}
  </div>
);

export type TaskProps = ComponentProps<typeof Collapsible>;

export const Task = ({
  defaultOpen = true,
  className,
  ...props
}: TaskProps) => (
  <Collapsible className={cn(className)} defaultOpen={defaultOpen} {...props} />
);

export type TaskTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  title: string;
};

export const TaskTrigger = ({
  children,
  className,
  title,
  ...props
}: TaskTriggerProps) => (
  <CollapsibleTrigger asChild className={cn("group", className)} {...props}>
    {children ?? (
      // Vendored change: the trigger is a button, not a div, so the keyboard can reach it; `after:` restores a 44px target. The button is the system `Button` (ghost), not a raw element.
      <Button
        className="relative h-auto min-h-0 w-full justify-start gap-2 overflow-visible rounded-none bg-transparent px-0 text-left after:absolute after:inset-x-0 after:-inset-y-3 text-muted-foreground hover:bg-transparent hover:text-foreground active:bg-transparent"
        type="button"
        variant="ghost"
      >
        <Icon icon={SearchIcon} size="sm" tone="inherit" />
        <span className="type-small">{title}</span>
        <Icon
          className="transition-transform duration-normal ease-enter group-data-[state=open]:rotate-180"
          icon={ChevronDownIcon}
          size="sm"
          tone="inherit"
        />
      </Button>
    )}
  </CollapsibleTrigger>
);

export type TaskContentProps = ComponentProps<typeof CollapsibleContent>;

// Vendored change: dropped the hand-rolled tw-animate enter/exit classes; `CollapsibleContent` plays its own.
export const TaskContent = ({
  children,
  className,
  ...props
}: TaskContentProps) => (
  <CollapsibleContent
    className={cn("text-foreground outline-none", className)}
    {...props}
  >
    <div className="mt-3 space-y-2 rounded-xl bg-muted px-4.5 py-3.5">
      {children}
    </div>
  </CollapsibleContent>
);
