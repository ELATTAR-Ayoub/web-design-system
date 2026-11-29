import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// `.badge`: a 22px pill in the label role (optical xs on 12/16 text). Grey by
// default; a hue only for a state (good, warn, signal); the accent only for the
// solid badge. A leading or trailing icon, spinner or status dot is a direct
// child (`svg` or `data-optical-icon`): the optical box insets it as far from
// the edge and the text as it sits from the top, in either position.
// `secondary` and `premium` are retired aliases of `default` and `action`.
const GREY_BADGE =
  "bg-muted text-muted-foreground [a]:hover:bg-accent [a]:hover:text-foreground [a]:active:bg-accent"
const ACTION_BADGE = "bg-action text-action-foreground [a]:hover:brightness-[.92]"

const badgeVariants = cva(
  "group/badge optical optical-pill inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap transition-colors duration-fast ease-enter outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-40 aria-invalid:ring-[1.5px] aria-invalid:ring-destructive [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: GREY_BADGE,
        secondary: GREY_BADGE,
        destructive: "bg-destructive/14 text-destructive-ink [a]:hover:bg-destructive/20",
        // No hairline: an "outline" badge is the quiet one that sits on a fill.
        outline: "bg-background text-muted-foreground [a]:hover:bg-accent [a]:hover:text-foreground",
        ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
        link: "text-action-ink underline underline-offset-[0.2em] hover:text-foreground",
        action: ACTION_BADGE,
        premium: ACTION_BADGE,
        success: "bg-success/14 text-success-ink [a]:hover:bg-success/20",
        warning: "bg-warning/16 text-warning-ink [a]:hover:bg-warning/22",
        // There is no info hue: an info badge is the grey default.
        info: "bg-muted text-muted-foreground",
        // Dashed means inferred. The only dashed badge.
        inferred: "mark-inferred text-muted-foreground",
      },
      // Heights stay on the ladder: `default` is the 22 badge (xs on the 12/16
      // label), `lg` the 28 chip (sm on 14/20 nav text). 22 is the floor, so
      // there is no smaller size.
      size: {
        default: "optical-xs glyph-xs type-label",
        lg: "optical-sm glyph-sm type-nav",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// A status dot: a 6px disc in the current colour, inset like an icon.
function BadgeDot({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge-dot"
      data-optical-icon=""
      aria-hidden="true"
      className={cn("rounded-full bg-current [--icon-size:--spacing(1.5)]", className)}
      {...props}
    />
  )
}

function Badge({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  dot = false,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean
    /** A leading status dot in the badge's own colour. */
    dot?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      data-size={size}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    >
      {dot && !asChild ? (
        <>
          <BadgeDot />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  )
}

export { Badge, BadgeDot, badgeVariants }
