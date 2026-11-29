"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { useReplayOnStateChange } from "@/components/ui/content-change"

const checkboxControlClassName =
  "relative flex size-5 shrink-0 items-center justify-center rounded-sm bg-muted ring-1 ring-inset ring-border transition-[background-color,box-shadow,color] duration-fast ease-enter"

// The states a checkbox and a radio share: a 44px press target round the
// 20px drawing, the focus and invalid rings, the disabled dim, and hover and
// press on the hairline and the fill.
const selectionControlStates = cn(
  // 20 drawn, 44 to press: 12 more on every side.
  "hit-area [--hit-block:--spacing(3)]",
  "focus-ring invalid-ring",
  "disabled:cursor-not-allowed disabled:opacity-40",
  "enabled:hover:ring-ring enabled:active:bg-accent"
)

function CheckboxMark({ indeterminate = false }: { indeterminate?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-3.5" aria-hidden>
      <path
        className="anim-change"
        d={indeterminate ? "M6 12h12" : "M5 12.5 10 17.5 19 7"}
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  const ref = useReplayOnStateChange<HTMLButtonElement>()

  return (
    <CheckboxPrimitive.Root
      ref={ref}
      data-slot="checkbox"
      className={cn(
        "group/checkbox peer",
        checkboxControlClassName,
        selectionControlStates,
        "group-has-disabled/field:opacity-40",
        "data-[state=checked]:bg-action data-[state=checked]:text-action-foreground data-[state=checked]:ring-0 enabled:data-[state=checked]:hover:brightness-[.92]",
        "data-[state=indeterminate]:bg-action data-[state=indeterminate]:text-action-foreground data-[state=indeterminate]:ring-0 enabled:data-[state=indeterminate]:hover:brightness-[.92]",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current"
      >
        <span className="group-data-[state=indeterminate]/checkbox:hidden">
          <CheckboxMark />
        </span>
        <span className="hidden group-data-[state=indeterminate]/checkbox:block">
          <CheckboxMark indeterminate />
        </span>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox, CheckboxMark, checkboxControlClassName, selectionControlStates }
