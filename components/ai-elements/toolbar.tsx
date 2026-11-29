import { cn } from "@/lib/utils";
import { NodeToolbar, Position } from "@xyflow/react";
import type { ComponentProps } from "react";

type ToolbarProps = ComponentProps<typeof NodeToolbar>;

export const Toolbar = ({ className, ...props }: ToolbarProps) => (
  <NodeToolbar
    className={cn(
      // Its ghost buttons' 8px corners sit 6 in from its 14px ones: 14 − 6.
      "flex items-center gap-1 rounded-xl bg-popover p-1.5 shadow-lg",
      className
    )}
    position={Position.Bottom}
    {...props}
  />
);
