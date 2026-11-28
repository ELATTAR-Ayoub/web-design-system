"use client"

import * as React from "react"
import { Separator as SeparatorPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

// The reading system draws no rules: groups are made with space. A separator
// is kept so callers compile and so a non-decorative one still tells assistive
// tech where a boundary is, but it renders as space only — an empty block that
// takes height (horizontal) or width (vertical), with no fill and no line.
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      aria-hidden={decorative ? true : undefined}
      className={cn(
        "shrink-0 bg-transparent data-horizontal:h-2 data-horizontal:w-full data-vertical:w-2 data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
