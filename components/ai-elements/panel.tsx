import { cn } from "@/lib/utils";
import { Panel as PanelPrimitive } from "@xyflow/react";
import type { ComponentProps } from "react";

type PanelProps = ComponentProps<typeof PanelPrimitive>;

export const Panel = ({ className, ...props }: PanelProps) => (
  <PanelPrimitive
    className={cn(
      // In a canvas corner: 8 in from the canvas's 18px (2xl) corner, so the
      // panel is 18 − 8 = 10 (`--outer-r`), and what it nests 4 in again takes
      // 10 − 4 = 6 (`concentric` → `rounded-inner`). xyflow's stylesheet sets
      // a 15px margin outside any layer, hence `m-2!`.
      "concentric m-2! overflow-hidden rounded-(--outer-r) bg-background p-1 shadow-sm [--inset:var(--spacing)] [--outer-r:var(--radius-lg)]",
      className
    )}
    {...props}
  />
);
