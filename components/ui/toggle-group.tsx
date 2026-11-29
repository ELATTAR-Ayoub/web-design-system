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

// One size per group, on the system segmented control (`segmented-track` /
// `segmented-thumb`, styles/utilities.css). The same size class goes on the
// track and on every segment: the track reads the segment's `--py` from it, so
// track, thumb and segment radii stay concentric at every size. Segment
// heights: sm 22 (xs on 12/16 text, the badge step) · default 28 (sm on 14/20)
// · lg 32 (md on 14/20); the track adds its padding around them.
const SEGMENT_SIZE: Record<ToggleGroupSize, string> = {
  sm: "optical-xs glyph-xs type-xsmall",
  default: "optical-sm type-nav",
  lg: "optical-md type-nav",
}

// Inside a group the variant is the track's, not each segment's: `default` is
// the muted track with a raised thumb; `outline` is a clear track inside the
// one hairline, with a muted thumb (for a group set on a muted ground).
const TRACK_VARIANT = {
  default: { track: "bg-muted", thumb: "bg-background shadow-sm" },
  outline: { track: "bg-transparent ring-1 ring-inset ring-border", thumb: "bg-muted" },
} as const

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
  const resolvedSize: ToggleGroupSize = size ?? "default"
  const look = TRACK_VARIANT[variant ?? "default"]
  const contextValue = React.useMemo(
    () => ({ variant, size, spacing, orientation }),
    [variant, size, spacing, orientation]
  )

  return (
    <ToggleGroupPrimitive.Root
      ref={containerRef}
      data-slot="toggle-group"
      data-variant={variant ?? "default"}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group segmented-track relative isolate flex w-fit flex-row items-center gap-[--spacing(var(--gap))] data-vertical:flex-col data-vertical:items-stretch",
        look.track,
        SEGMENT_SIZE[resolvedSize],
        className
      )}
      {...props}
    >
      <ActiveIndicator
        indicatorRef={indicatorRef}
        arrivalRef={arrivalRef}
        className={cn("segmented-thumb block size-full", look.thumb)}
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
        SEGMENT_SIZE[resolvedSize],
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
