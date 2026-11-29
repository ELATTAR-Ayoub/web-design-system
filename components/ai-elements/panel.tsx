import { cn } from "@/lib/utils";
import { Panel as PanelPrimitive } from "@xyflow/react";
import type { ComponentProps } from "react";

type PanelProps = ComponentProps<typeof PanelPrimitive>;

export const Panel = ({ className, ...props }: PanelProps) => (
  <PanelPrimitive
    className={cn(
      // What the panel nests sits 4 in from its 14px corner: 10 (`--inner-r`).
      "m-4 overflow-hidden rounded-xl bg-background p-1 shadow-sm [--inner-r:calc(var(--radius-xl)-var(--spacing))]",
      className
    )}
    {...props}
  />
);
