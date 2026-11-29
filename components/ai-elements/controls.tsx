import { cn } from "@/lib/utils";
import { Controls as ControlsPrimitive } from "@xyflow/react";
import type { ComponentProps } from "react";

export type ControlsProps = ComponentProps<typeof ControlsPrimitive>;

export const Controls = ({ className, ...props }: ControlsProps) => (
  <ControlsPrimitive
    className={cn(
      // 4 in from the 14px bar, so each button is 14 − 4 = 10.
      "gap-0.5 overflow-hidden rounded-xl border-0 bg-background p-1 shadow-sm!",
      "[&>button]:size-(--size-target-min)! [&>button]:rounded-[calc(var(--radius-xl)-var(--spacing))] [&>button]:border-none! [&>button]:bg-transparent! [&>button]:text-muted-foreground! [&>button]:transition-colors [&>button]:duration-fast [&>button]:ease-enter [&>button]:hover:bg-accent! [&>button]:hover:text-foreground!",
      className
    )}
    {...props}
  />
);
