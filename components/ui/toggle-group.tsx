"use client"

import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { toggleVariants } from "@/components/ui/toggle"

type ToggleGroupSize = NonNullable<VariantProps<typeof toggleVariants>["size"]>

// One size per group, on the system segmented control (`segmented-track`,
// styles/utilities.css). The size goes on the TRACK, which
// is then exactly as tall and as round as any control of that size (sm 32 ·
// default 40 · lg 44); every segment inherits the track's padding less its
// inset, so the segments stay concentric with the track.
const TRACK_SIZE: Record<ToggleGroupSize, string> = {
  sm: "control-sm",
  default: "control-md",
  lg: "control-lg",
}

// Inside a group the variant is the track's, not each segment's: `default` is
// the muted track with the selected segment raised; `outline` is a clear track
// inside the one hairline, with the selected segment muted (for a group set on
// a muted ground).
const TRACK_VARIANT = {
  default: { track: "bg-muted", on: "data-[state=on]:bg-background data-[state=on]:shadow-sm" },
  outline: { track: "bg-transparent ring-1 ring-inset ring-border", on: "data-[state=on]:bg-muted" },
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
  const resolvedSize: ToggleGroupSize = size ?? "default"
  const look = TRACK_VARIANT[variant ?? "default"]
  const contextValue = React.useMemo(
    () => ({ variant, size, spacing, orientation }),
    [variant, size, spacing, orientation]
  )

  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant ?? "default"}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group segmented-track type-control relative isolate flex w-fit flex-row items-center gap-[--spacing(var(--gap))] data-vertical:flex-col data-vertical:items-stretch",
        look.track,
        TRACK_SIZE[resolvedSize],
        className
      )}
      {...props}
    >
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
        // No size from the toggle: a segment inherits its height from the
        // track (`--seg-py`) and its corner is concentric with the track's.
        toggleVariants({ variant: context.variant || variant, size: null }),
        // The selected segment carries the track's selected look; an idle
        // segment gets a faint wash on hover.
        "rounded-(--seg-r) ring-0 hover:bg-transparent active:bg-transparent data-[state=on]:ring-0 data-[state=off]:hover:bg-background/50 data-[state=off]:active:bg-background/70 group-data-vertical/toggle-group:justify-start",
        TRACK_VARIANT[(context.variant || variant) ?? "default"].on,
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }
