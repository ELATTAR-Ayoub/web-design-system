import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { Shimmer } from "./shimmer";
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
  <Collapsible className={className} defaultOpen={defaultOpen} {...props} />
);

export type TaskTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  title: string;
  /** The task is still running: the title shimmers (as reasoning's "Thinking") and the row is `aria-busy`. */
  loading?: boolean;
};

// Vendored change: the trigger is a button, not a div, so the keyboard can reach it. With no children it is the quiet disclosure row shared with reasoning and chain of thought (a 44px hit area); children still replace it through `asChild`.
export const TaskTrigger = ({
  children,
  className,
  title,
  loading = false,
  ...props
}: TaskTriggerProps) =>
  children ? (
    <CollapsibleTrigger asChild className={cn("group", className)} {...props}>
      {children}
    </CollapsibleTrigger>
  ) : (
    <CollapsibleTrigger
      aria-busy={loading || undefined}
      className={cn(
        "disclosure-row disclosure-row-quiet optical optical-sm rounded-lg type-small",
        className
      )}
      {...props}
    >
      <Icon icon={SearchIcon} tone="inherit" />
      <span className="min-w-0 flex-1 truncate">
        {loading ? <Shimmer as="span">{title}</Shimmer> : title}
      </span>
      <Icon
        data-disclosure-chevron=""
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
    className={cn("text-foreground", className)}
    {...props}
  >
    {/* A text band on the optical-xl rhythm: the same space above the lines as beside them. */}
    <div className="optical-inline optical-xl mt-3 space-y-2 rounded-xl bg-muted py-(--py)">
      {children}
    </div>
  </CollapsibleContent>
);
