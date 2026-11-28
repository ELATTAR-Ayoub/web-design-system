"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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
      "optical optical-xs inline-flex items-center rounded-sm bg-background type-identifier text-foreground",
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

// Vendored change: the trigger is a button, not a div, so the keyboard can reach it. With no children it is the quiet disclosure row shared with reasoning and chain of thought (`after:` stretches it to a 44px target); children still replace it through `asChild`.
export const TaskTrigger = ({
  children,
  className,
  title,
  ...props
}: TaskTriggerProps) =>
  children ? (
    <CollapsibleTrigger asChild className={cn("group", className)} {...props}>
      {children}
    </CollapsibleTrigger>
  ) : (
    <CollapsibleTrigger
      className={cn(
        "group/disclosure optical optical-sm relative flex w-full items-center rounded-lg text-start type-small text-muted-foreground transition-colors duration-fast ease-enter outline-none after:absolute after:inset-x-0 after:-inset-y-2 hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40",
        className
      )}
      {...props}
    >
      <Icon icon={SearchIcon} tone="inherit" />
      <span className="min-w-0 flex-1 truncate">{title}</span>
      <Icon
        className="transition-transform duration-normal ease-enter group-data-[state=open]/disclosure:rotate-180"
        icon={ChevronDownIcon}
        tone="inherit"
      />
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
