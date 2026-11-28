"use client";

import { cn } from "@/lib/utils";
import { Controls as ControlsPrimitive } from "@xyflow/react";
import type { ComponentProps } from "react";

export type ControlsProps = ComponentProps<typeof ControlsPrimitive>;

export const Controls = ({ className, ...props }: ControlsProps) => (
  <ControlsPrimitive
    className={cn(
      "gap-0.5 overflow-hidden rounded-xl border-0 bg-background p-1 shadow-sm!",
      "[&>button]:size-(--size-target-min)! [&>button]:rounded-md [&>button]:border-none! [&>button]:bg-transparent! [&>button]:text-muted-foreground! [&>button]:transition-colors [&>button]:duration-fast [&>button]:ease-enter [&>button]:hover:bg-accent! [&>button]:hover:text-foreground!",
      className
    )}
    {...props}
  />
);
