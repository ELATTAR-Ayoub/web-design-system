import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// `.callout`: a filled muted surface, never bordered. The tone shows on the
// glyph (the -ink end of its hue) and, for the state tones, as a faint tint.
const alertVariants = cva(
  "group/alert relative grid w-full gap-1 overflow-hidden rounded-xl bg-muted px-4.5 py-4 text-left type-small text-foreground has-data-[slot=alert-action]:pr-20 has-[>svg]:grid-cols-[1.25rem_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg]:mt-0.75 *:[svg:not([class*='size-'])]:size-4.5",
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
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const ASSERTIVE_VARIANTS = new Set(["destructive", "warning"])

function Alert({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role={ASSERTIVE_VARIANTS.has(variant ?? "default") ? "alert" : "status"}
      className={cn(alertVariants({ variant }), className)}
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
      className={cn("absolute top-3 right-3", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
