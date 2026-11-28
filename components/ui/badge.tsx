import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// `.badge`: a 22px pill in the label role. Grey by default; a hue only for a
// state (good, warn, signal); the accent only for the solid badge.
const badgeVariants = cva(
  "group/badge type-label inline-flex min-h-5.5 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full px-2 whitespace-nowrap transition-colors duration-fast ease-enter outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:ring-[1.5px] aria-invalid:ring-destructive [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-muted text-muted-foreground [a]:hover:bg-accent [a]:hover:text-foreground",
        secondary: "bg-muted text-muted-foreground [a]:hover:bg-accent [a]:hover:text-foreground",
        destructive: "bg-destructive/14 text-destructive-ink",
        // No hairline: an "outline" badge is the quiet one that sits on a fill.
        outline: "bg-background text-muted-foreground [a]:hover:bg-accent [a]:hover:text-foreground",
        ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
        link: "text-action-ink underline underline-offset-[0.2em]",
        action: "bg-action text-action-foreground",
        premium: "bg-action text-action-foreground",
        success: "bg-success/14 text-success-ink",
        warning: "bg-warning/16 text-warning-ink",
        // There is no info hue: an info badge is the grey default.
        info: "bg-muted text-muted-foreground",
        // Dashed means inferred. The only dashed badge.
        inferred: "mark-inferred text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
