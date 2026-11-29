"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

// Grey first: a bubble is a filled surface, never the accent and never
// outlined. Whose turn it is reads from alignment. default, secondary and
// muted are the same grey bubble.
const GREY_BUBBLE =
  "*:data-[slot=bubble-content]:bg-muted *:data-[slot=bubble-content]:text-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-accent"

const bubbleVariants = cva(
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full",
  {
    variants: {
      variant: {
        default: GREY_BUBBLE,
        secondary: GREY_BUBBLE,
        muted: GREY_BUBBLE,
        tinted:
          "*:data-[slot=bubble-content]:bg-accent *:data-[slot=bubble-content]:text-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted",
        // A bubble set on a muted ground.
        outline:
          "*:data-[slot=bubble-content]:bg-background *:data-[slot=bubble-content]:text-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-accent",
        ghost:
          "*:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground",
        destructive:
          "*:data-[slot=bubble-content]:bg-destructive/8 *:data-[slot=bubble-content]:text-destructive-ink [&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/14",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    align?: "start" | "end"
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  )
}

function BubbleContent({
  asChild = false,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="bubble-content"
      className={cn(
        // An optical text box (lg on 14/20): the words clear the side by
        // what they clear the top, so a one-line bubble reads evenly padded.
        "optical optical-lg w-fit max-w-full min-w-0 overflow-hidden rounded-xl type-small wrap-break-word group-data-[align=end]/bubble:self-end [button]:text-left [button,a]:transition-colors [button,a]:duration-fast [button,a]:ease-enter [button,a]:outline-none [button,a]:focus-visible:outline-2 [button,a]:focus-visible:outline-offset-2 [button,a]:focus-visible:outline-ring",
        className
      )}
      {...props}
    />
  )
}

const bubbleReactionsVariants = cva(
  // An optical sm pill (28), the reaction buttons' own size: loose emoji get
  // the even inset; a row of buttons fills it edge to edge.
  "optical optical-sm optical-pill absolute z-10 flex w-fit shrink-0 items-center justify-center bg-background type-small shadow-sm has-[button]:gap-1 has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "start-3",
        end: "end-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  }
)

function BubbleReactions({
  side = "bottom",
  align = "end",
  reactions,
  showCount = "hover",
  onReact,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  side?: "top" | "bottom"
  reactions?: {
    emoji: React.ReactNode
    count: number
    label: string
    mine?: boolean
  }[]
  showCount?: "hover" | "always"
  onReact?: (label: string) => void
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    >
      {reactions
        ? reactions.map((r) => (
            <button
              key={r.label}
              type="button"
              data-slot="bubble-reaction"
              data-mine={r.mine || undefined}
              // An unpressed toggle must still expose aria-pressed=false.
              aria-pressed={r.mine ?? false}
              onClick={() => onReact?.(r.label)}
              className={cn(
                // An optical sm pill (28): emoji and count clear the cap evenly.
                "group/reaction press optical optical-sm optical-pill inline-flex items-center type-small",
                "outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40",
                r.mine
                  ? "bg-action text-action-foreground"
                  : "bg-muted text-foreground hover:bg-accent active:bg-accent"
              )}
            >
              <span aria-hidden>{r.emoji}</span>
              <span
                aria-hidden
                className={cn(
                  "type-number-sm inline-block overflow-hidden text-right",
                  showCount === "always"
                    ? "w-4 opacity-100"
                    : cn(
                        // Hidden, the count also gives back the gap, so the pill
                        // stays even round the emoji alone.
                        "-ms-(--pad) w-0 opacity-0 transition-[width,opacity,margin] duration-fast ease-enter",
                        "group-hover/reaction:ms-0 group-hover/reaction:w-4 group-hover/reaction:opacity-100",
                        "group-focus-visible/reaction:ms-0 group-focus-visible/reaction:w-4 group-focus-visible/reaction:opacity-100"
                      )
                )}
              >
                {r.count}
              </span>
              <span className="sr-only">
                {r.count} reacted with {r.label}
              </span>
            </button>
          ))
        : children}
    </div>
  )
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions }
