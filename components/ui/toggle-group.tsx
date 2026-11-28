"use client"

import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { toggleVariants } from "@/components/ui/toggle"
import {
  ActiveIndicator,
  useActiveIndicator,
} from "@/components/ui/active-indicator"

type ToggleGroupSize = NonNullable<VariantProps<typeof toggleVariants>["size"]>

// A segment's `--py`. Segments are optical sm (28) at the default size: the
// pill track adds its padding around them, so the control lands at 34. `sm`
// keeps the same 28 segment with a smaller glyph; `lg` steps to md (32).
const SEGMENT_PY: Record<ToggleGroupSize, string> = {
  sm: "optical-sm glyph-sm [--seg-py:var(--py-sm)]",
  default: "optical-sm [--seg-py:var(--py-sm)]",
  lg: "optical-md [--seg-py:var(--py-md)]",
}

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }
>({
  size: "default",
  variant: "default",
  spacing: 0.5,
  orientation: "horizontal",
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 0.5,
  orientation = "horizontal",
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }) {
  const { containerRef, indicatorRef, arrivalRef } = useActiveIndicator(
    '[data-slot="toggle-group-item"][data-state="on"]',
  )
  const contextValue = React.useMemo(
    () => ({ variant, size, spacing, orientation }),
    [variant, size, spacing, orientation]
  )

  return (
    <ToggleGroupPrimitive.Root
      ref={containerRef}
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        // Concentric: the track's radius is the segment's (`--seg-py` + half a
        // line) plus the track padding, so the thumb's curve runs parallel to
        // the track's at every size. type-nav gives `1lh` the segment's line.
        "group/toggle-group relative isolate flex w-fit flex-row items-center gap-[--spacing(var(--gap))] bg-muted type-nav [--seg-py:var(--py-sm)] [--track-pad:--spacing(0.75)] p-(--track-pad) rounded-[calc(var(--seg-py)+var(--lh)/2+var(--track-pad))] data-[size=lg]:[--seg-py:var(--py-md)] data-vertical:flex-col data-vertical:items-stretch",
        className
      )}
      {...props}
    >
      <ActiveIndicator
        indicatorRef={indicatorRef}
        arrivalRef={arrivalRef}
        className="block size-full rounded-[calc(var(--seg-py)+var(--lh)/2)] bg-background shadow-sm"
      />
      <ToggleGroupContext.Provider value={contextValue}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)
  const resolvedSize: ToggleGroupSize = context.size || size || "default"

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={resolvedSize}
      data-spacing={context.spacing}
      className={cn(
        "relative z-10 shrink-0 focus:z-10 focus-visible:z-10",
        // No size from the toggle: a segment's size is its own (below).
        toggleVariants({ variant: context.variant || variant, size: null }),
        SEGMENT_PY[resolvedSize],
        // A pill segment. The travelling thumb is the selection, so the item
        // never fills when on; an idle segment gets a faint wash on hover.
        "optical-pill ring-0 hover:bg-transparent active:bg-transparent data-[state=on]:bg-transparent data-[state=on]:ring-0 data-[state=off]:hover:bg-background/50 data-[state=off]:active:bg-background/70 group-data-vertical/toggle-group:justify-start",
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }
