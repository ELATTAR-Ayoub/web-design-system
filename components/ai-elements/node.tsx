import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Handle, Position } from "@xyflow/react";
import type { ComponentProps } from "react";

export type NodeProps = ComponentProps<typeof Card> & {
  handles: {
    target: boolean;
    source: boolean;
  };
};

// Vendored change: the node is the compact Card (`size="sm"`), so header,
// content and footer take the card's own spacing (16 around and between the
// bands) instead of re-padding each band by hand.
export const Node = ({ handles, className, size = "sm", ...props }: NodeProps) => (
  <Card
    className={cn(
      // Vendored change: selected and keyboard-focused read on the card itself — xyflow marks them on its wrapper (`.selected`, focus), which upstream left unstyled.
      // Hover rises 1px, the only movement the system allows.
      // An 18px card (`--card-r`): the Card itself hands its nested surfaces
      // `--inner-r` = 18 − its 16px padding.
      "node-container relative w-sm bg-background [--card-r:var(--radius-2xl)] shadow-sm transition-[translate,box-shadow] duration-fast ease-enter hover:-translate-y-px in-[.selected]:ring-2 in-[.selected]:ring-ring in-focus-visible:ring-2 in-focus-visible:ring-ring",
      className
    )}
    size={size}
    {...props}
  >
    {handles.target && <Handle position={Position.Left} type="target" />}
    {handles.source && <Handle position={Position.Right} type="source" />}
    {props.children}
  </Card>
);

export type NodeHeaderProps = ComponentProps<typeof CardHeader>;

export const NodeHeader = (props: NodeHeaderProps) => <CardHeader {...props} />;

export type NodeTitleProps = ComponentProps<typeof CardTitle>;

export const NodeTitle = (props: NodeTitleProps) => <CardTitle {...props} />;

export type NodeDescriptionProps = ComponentProps<typeof CardDescription>;

export const NodeDescription = (props: NodeDescriptionProps) => (
  <CardDescription {...props} />
);

export type NodeActionProps = ComponentProps<typeof CardAction>;

export const NodeAction = (props: NodeActionProps) => <CardAction {...props} />;

export type NodeContentProps = ComponentProps<typeof CardContent>;

export const NodeContent = (props: NodeContentProps) => <CardContent {...props} />;

export type NodeFooterProps = ComponentProps<typeof CardFooter>;

export const NodeFooter = ({ className, ...props }: NodeFooterProps) => (
  <CardFooter
    className={cn("type-xsmall text-muted-foreground", className)}
    {...props}
  />
);
