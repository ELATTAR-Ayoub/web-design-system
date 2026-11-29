import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// `.callout`: a filled muted surface, never bordered. The tone shows on the
// glyph (the -ink end of its hue) and, for the state tones, as a faint tint.
//
// An optical row (see `size`): the glyph is centred on the FIRST line of the title and
// sits as far from the edge as from the text, however far the words wrap. A
// grid, not a flex row, so title and description stack in the text column;
// an action takes a last column and centres on the first line too.
const alertVariants = cva(
  "group/alert optical-row relative grid w-full grid-cols-[minmax(0,1fr)] gap-y-1 overflow-hidden rounded-xl bg-muted text-left type-small text-foreground has-[>svg]:grid-cols-[auto_minmax(0,1fr)] has-data-[slot=alert-action]:grid-cols-[minmax(0,1fr)_auto] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] has-data-[slot=alert-description]:*:[svg]:row-span-2",
  {
    variants: {
      variant: {
        default: "*:[svg]:text-muted-foreground",
        destructive: "bg-destructive/8 *:[svg]:text-destructive-ink",
        success: "bg-success/8 *:[svg]:text-success-ink",
        warning: "bg-warning/8 *:[svg]:text-warning-ink",
        // There is no info hue: an info alert is the plain callout.
        info: "*:[svg]:text-muted-foreground",
      },
      // The row's `--py`: one line of text lands on the ladder, sm 32 (inside
      // a dense panel) or default 44 (like the toast). 44 is the top step.
      size: {
        sm: "optical-md glyph-md",
        default: "optical-xl glyph-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const ASSERTIVE_VARIANTS = new Set(["destructive", "warning"])

function Alert({
  className,
  variant,
  size = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-size={size}
      role={ASSERTIVE_VARIANTS.has(variant ?? "default") ? "alert" : "status"}
      className={cn(alertVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "type-nav text-foreground group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-[0.2em] [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-balance text-muted-foreground md:text-pretty group-has-[>svg]/alert:col-start-2 [&_b]:text-foreground [&_strong]:text-foreground [&_a]:underline [&_a]:underline-offset-[0.2em] [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-2",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      // A line-tall slot: whatever the control's height, it centres on the
      // first line, level with the glyph and the title.
      className={cn(
        "col-end-[-1] row-start-1 flex h-(--lh) items-center group-has-data-[slot=alert-description]/alert:row-span-2 group-has-data-[slot=alert-description]/alert:self-start",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
