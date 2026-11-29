import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// A label line, not a box: no padding of its own. `optical-mark` puts a raw
// glyph on the FIRST line, so a wrapping label never drags it to the middle,
// and sets the optical gap. glyph-* on the marker sizes a raw svg.
const markerVariants = cva(
  "group/marker optical-mark relative w-full glyph-md text-left type-small text-muted-foreground [a]:underline [a]:underline-offset-[0.2em] [a]:transition-colors [a]:duration-fast [a]:hover:text-foreground",
  {
    variants: {
      variant: {
        default: "",
        // No rules: a "separator" marker is a centred label with space either
        // side; a "border" marker is a label set off by the space below it.
        separator: "justify-center py-2",
        border: "pb-3",
      },
    },
  }
)

function Marker({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof markerVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="marker"
      data-variant={variant}
      className={cn(markerVariants({ variant, className }))}
      {...props}
    />
  )
}

function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn(
        "optical-marker flex *:[svg]:size-full",
        className
      )}
      {...props}
    />
  )
}

function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-content"
      className={cn(
        "min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-[0.2em] *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Marker, MarkerIcon, MarkerContent, markerVariants }
