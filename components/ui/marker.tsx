import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// A label line, not a box: no padding of its own. The glyph is centred on the
// FIRST line (start-aligned, a half-leading margin) so a wrapping label never
// drags it to the middle. glyph-* on the marker sizes a raw svg.
const markerVariants = cva(
  "group/marker relative flex w-full items-start gap-2 glyph-md text-left type-small text-muted-foreground [&>svg]:size-(--icon-size) [&>svg]:shrink-0 [&>svg]:my-[calc((var(--lh)-var(--icon-size))/2)] [a]:underline [a]:underline-offset-[0.2em] [a]:transition-colors [a]:duration-fast [a]:hover:text-foreground",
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
        "flex size-(--icon-size) shrink-0 my-[calc((var(--lh)-var(--icon-size))/2)] *:[svg]:size-full",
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
