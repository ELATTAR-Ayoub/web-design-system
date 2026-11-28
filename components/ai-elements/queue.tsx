"use client";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, PaperclipIcon } from "lucide-react";
import type { ComponentProps } from "react";

export interface QueueMessagePart {
  type: string;
  text?: string;
  url?: string;
  filename?: string;
  mediaType?: string;
}

export interface QueueMessage {
  id: string;
  parts: QueueMessagePart[];
}

export interface QueueTodo {
  id: string;
  title: string;
  description?: string;
  status?: "pending" | "completed";
}

export type QueueItemProps = ComponentProps<"li">;

export const QueueItem = ({ className, ...props }: QueueItemProps) => (
  <li
    className={cn(
      // A list row on the optical rhythm. Concentric: the queue is 18 with 8
      // padding, so a row is 10 (rounded-lg).
      "group optical-row optical-sm flex-col items-stretch gap-y-1 rounded-lg type-small transition-colors duration-fast ease-enter hover:bg-accent",
      className
    )}
    {...props}
  />
);

export type QueueItemIndicatorProps = ComponentProps<"span"> & {
  completed?: boolean;
};

export const QueueItemIndicator = ({
  completed = false,
  className,
  ...props
}: QueueItemIndicatorProps) => (
  <span
    aria-hidden="true"
    data-optical-icon=""
    data-state={completed ? "completed" : "pending"}
    className={cn(
      "inline-block size-2.5 shrink-0 rounded-full",
      completed
        ? "bg-success"
        : "ring-[1.5px] ring-subtle-foreground ring-inset",
      className
    )}
    {...props}
  />
);

export type QueueItemContentProps = ComponentProps<"span"> & {
  completed?: boolean;
};

export const QueueItemContent = ({
  completed = false,
  className,
  ...props
}: QueueItemContentProps) => (
  <span
    className={cn(
      "line-clamp-1 grow break-words",
      completed
        ? "text-muted-foreground line-through"
        : "text-foreground",
      className
    )}
    {...props}
  />
);

export type QueueItemDescriptionProps = ComponentProps<"div"> & {
  completed?: boolean;
};

export const QueueItemDescription = ({
  completed = false,
  className,
  ...props
}: QueueItemDescriptionProps) => (
  <div
    className={cn(
      // Under the content: the indicator (10) plus the row gap (8).
      "ms-4.5 type-small text-muted-foreground",
      completed && "line-through",
      className
    )}
    {...props}
  />
);

export type QueueItemActionsProps = ComponentProps<"div">;

export const QueueItemActions = ({
  className,
  ...props
}: QueueItemActionsProps) => (
  <div className={cn("flex gap-1", className)} {...props} />
);

export type QueueItemActionProps = Omit<
  ComponentProps<typeof Button>,
  "variant" | "size"
>;

// Vendored change: `size-auto rounded p-1` overrode the icon-button ladder with a raw size. The action is always visible (a hover-only control cannot be found by touch or by eye, reel 03); it is drawn at icon-xs, pulled back to the line with negative block margin and given a 40px hit area by `after:`.
export const QueueItemAction = ({
  className,
  children,
  ...props
}: QueueItemActionProps) => (
  <Button
    className={cn(
      "-my-1 overflow-visible after:absolute after:-inset-1.5",
      className
    )}
    size="icon-xs"
    type="button"
    variant="ghost"
    {...props}
  >
    {children}
  </Button>
);

export type QueueItemAttachmentProps = ComponentProps<"div">;

export const QueueItemAttachment = ({
  className,
  ...props
}: QueueItemAttachmentProps) => (
  <div className={cn("mt-1 flex flex-wrap gap-2", className)} {...props} />
);

export type QueueItemImageProps = ComponentProps<"img">;

export const QueueItemImage = ({
  className,
  ...props
}: QueueItemImageProps) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt=""
    className={cn("size-8 rounded-md object-cover", className)}
    height={32}
    width={32}
    {...props}
  />
);

export type QueueItemFileProps = ComponentProps<"span">;

// Vendored change: `max-w-[100px]` was an invented literal — nearest step on the 8-point scale is 80px (`max-w-20`).
export const QueueItemFile = ({
  children,
  className,
  ...props
}: QueueItemFileProps) => (
  <span
    className={cn(
      "optical optical-xs inline-flex items-center rounded-sm bg-background type-identifier text-muted-foreground",
      className
    )}
    {...props}
  >
    <Icon icon={PaperclipIcon} size="xs" tone="inherit" />
    <span className="max-w-20 truncate">{children}</span>
  </span>
);

export type QueueListProps = ComponentProps<typeof ScrollArea>;

export const QueueList = ({
  children,
  className,
  ...props
}: QueueListProps) => (
  <ScrollArea className={cn("mt-2 -mb-1", className)} {...props}>
    <div className="max-h-40 pr-4">
      <ul>{children}</ul>
    </div>
  </ScrollArea>
);

export type QueueSectionProps = ComponentProps<typeof Collapsible>;

export const QueueSection = ({
  className,
  defaultOpen = true,
  ...props
}: QueueSectionProps) => (
  <Collapsible className={className} defaultOpen={defaultOpen} {...props} />
);

export type QueueSectionTriggerProps = ComponentProps<"button">;

// The shared disclosure row: label, then the chevron. Concentric with the
// queue (18 − 8 = 10).
export const QueueSectionTrigger = ({
  children,
  className,
  ...props
}: QueueSectionTriggerProps) => (
  <CollapsibleTrigger
    className={cn(
      "group/disclosure optical optical-md flex w-full items-center rounded-lg text-start type-nav text-muted-foreground transition-colors duration-fast ease-enter outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40",
      className
    )}
    type="button"
    {...props}
  >
    <span className="flex min-w-0 flex-1 items-center gap-(--pad)">
      {children}
    </span>
    <Icon
      className="transition-transform duration-normal ease-enter group-data-[state=open]/disclosure:rotate-180"
      icon={ChevronDownIcon}
      tone="inherit"
    />
  </CollapsibleTrigger>
);

export type QueueSectionLabelProps = ComponentProps<"span"> & {
  count?: number;
  label: string;
  icon?: React.ReactNode;
};

// Vendored change: the chevron moved from the front of the label to the end of the trigger, as on every other disclosure row. The label takes the optical gap from the trigger it sits in.
export const QueueSectionLabel = ({
  count,
  label,
  icon,
  className,
  ...props
}: QueueSectionLabelProps) => (
  <span
    className={cn("flex min-w-0 items-center gap-(--pad)", className)}
    {...props}
  >
    {icon}
    <span className="truncate">
      {count} {label}
    </span>
  </span>
);

export type QueueSectionContentProps = ComponentProps<
  typeof CollapsibleContent
>;

export const QueueSectionContent = ({
  className,
  ...props
}: QueueSectionContentProps) => (
  <CollapsibleContent className={className} {...props} />
);

export type QueueProps = ComponentProps<"div">;

// Vendored change: `shadow-xs` is Tailwind's stock elevation, outside this system's named ladder.
export const Queue = ({ className, ...props }: QueueProps) => (
  <div
    className={cn(
      "flex flex-col gap-2 rounded-2xl bg-muted p-2",
      className
    )}
    {...props}
  />
);
