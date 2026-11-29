import { cn } from "@/lib/utils";
import { Controls as ControlsPrimitive } from "@xyflow/react";
import type { ComponentProps } from "react";

export type ControlsProps = ComponentProps<typeof ControlsPrimitive>;

export const Controls = ({ className, ...props }: ControlsProps) => (
  <ControlsPrimitive
    className={cn(
      // The same corner geometry as Panel: 8 in from the canvas's 18px corner,
      // so the bar is 10, and each button, 4 in again, is 10 − 4 = 6.
      "concentric m-2! gap-0.5 overflow-hidden rounded-(--outer-r) border-0 bg-background p-1 shadow-sm! [--inset:var(--spacing)] [--outer-r:var(--radius-lg)]",
      "[&>button]:size-(--size-target-min)! [&>button]:rounded-inner [&>button]:border-none! [&>button]:bg-transparent! [&>button]:text-muted-foreground! [&>button]:transition-colors [&>button]:duration-fast [&>button]:ease-enter [&>button]:hover:bg-accent! [&>button]:hover:text-foreground! [&>button]:focus-ring",
      className
    )}
    {...props}
  />
);
