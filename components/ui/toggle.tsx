"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Toggle as TogglePrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

// Optical box: one `--py` per size, so a label, an icon with a label (either
// side) and an icon alone all read with equal space on every side; icon-only
// comes out square. Heights at 14/20 text: sm 28 · default 32 · lg 40.
// Pressed is two cues, never fill alone: the fill plus an inset hairline,
// because the hover fill and the pressed fill are the same grey in light.
const toggleVariants = cva(
  "group/toggle optical inline-flex items-center justify-center type-nav whitespace-nowrap text-muted-foreground transition-[background-color,color,box-shadow] duration-fast ease-enter outline-none hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:bg-accent disabled:pointer-events-none disabled:opacity-40 aria-invalid:ring-[1.5px] aria-invalid:ring-destructive data-[state=on]:bg-muted data-[state=on]:text-foreground data-[state=on]:ring-1 data-[state=on]:ring-inset data-[state=on]:ring-border [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline:
          "bg-transparent ring-1 ring-inset ring-border data-[state=on]:ring-ring",
      },
      size: {
        default: "optical-md rounded-md",
        sm: "optical-sm glyph-sm rounded-md",
        lg: "optical-lg rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      data-size={size}
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
