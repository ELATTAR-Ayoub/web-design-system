import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// One radius and one inset. `--inner-r` is the radius the card hands a surface
// nested in its padding (a code block, a well, a header or footer fill): the
// guide's formula, card corner minus inset, while the inset is inside the
// corner (an 18px card padded 16 gives 2); once the inset reaches the corner
// the curves no longer meet, so the surface takes the ladder step below the
// card's instead (xl → lg, 2xl → xl), never square. `--card-fit` is the
// formula; the clamp term adds the step back only when it is 0 or less. Flush
// children (a leading or trailing image) take the card's own `--card-r`.
function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-(--card-r) bg-muted py-(--card-spacing) type-small text-foreground [--card-r:var(--radius-xl)] [--card-spacing:--spacing(5)] [--card-fit:calc(var(--card-r)-var(--card-spacing))] [--inner-r:calc(max(0px,var(--card-fit))+clamp(0px,(1px-var(--card-fit))*999,var(--card-r)-var(--spacing)))] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(4)] *:[img:first-child]:rounded-t-(--card-r) *:[img:last-child]:rounded-b-(--card-r)",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-(--inner-r) px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="card-title"
      className={cn(
        "type-h5",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("type-small text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-2 rounded-b-(--inner-r) px-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
