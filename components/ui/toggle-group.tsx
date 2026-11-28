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
        "group/toggle-group relative isolate flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-full bg-muted p-0.75 data-vertical:flex-col data-vertical:items-stretch data-vertical:rounded-xl",
        className
      )}
      {...props}
    >
      <ActiveIndicator
        indicatorRef={indicatorRef}
        arrivalRef={arrivalRef}
        className="block size-full rounded-full bg-background shadow-sm group-data-vertical/toggle-group:rounded-lg"
      />
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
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

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        "relative z-10 shrink-0 focus:z-10 focus-visible:z-10",
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        // Must follow the variant classes: tailwind-merge keeps the last in a group.
        // A segment of the pill: the travelling thumb is the selection, so the
        // item itself never fills, on hover or when on.
        "min-h-7 rounded-full px-3 ring-0 hover:bg-transparent group-data-vertical/toggle-group:justify-start group-data-vertical/toggle-group:rounded-lg",
        "data-[size=sm]:min-h-6 data-[size=sm]:px-2.5 data-[size=lg]:min-h-9 data-[size=lg]:px-4",
        "aria-pressed:bg-transparent data-[state=on]:bg-transparent data-[state=on]:text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }
