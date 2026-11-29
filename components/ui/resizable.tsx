import * as ResizablePrimitive from "react-resizable-panels"

import { cn } from "@/lib/utils"

function ResizablePanelGroup({
  className,
  ...props
}: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      className={cn(
        "flex h-full w-full aria-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
}

function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

function ResizableHandle({
  withHandle,
  className,
  "aria-label": ariaLabel = "Resize",
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean
}) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      // A focusable separator (the arrow keys move it) needs a name.
      aria-label={ariaLabel}
      className={cn(
        // A 1px rule with the 44 target across it (`hit-area`: half of
        // 44 − 1 on each side, none along it).
        "relative flex w-px items-center justify-center bg-border transition-colors duration-fast ease-enter hover:bg-subtle-foreground focus-ring disabled-dim data-[separator=active]:bg-action-ink",
        "hit-area [--hit-block:0px] [--hit-inline:calc((var(--size-target-min)-1px)/2)]",
        "aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:[--hit-block:calc((var(--size-target-min)-1px)/2)] aria-[orientation=horizontal]:[--hit-inline:0px] [&[aria-orientation=horizontal]>div]:rotate-90",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-6 w-1 shrink-0 rounded-full bg-subtle-foreground" />
      )}
    </ResizablePrimitive.Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
