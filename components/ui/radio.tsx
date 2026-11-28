"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { useReplayOnStateChange } from "@/components/ui/content-change"
import { Disabled } from "@/components/ui/disabled"

const radioControlClassName =
  "relative flex aspect-square size-5 shrink-0 items-center justify-center rounded-full bg-muted ring-1 ring-inset ring-border transition-[background-color,box-shadow] duration-fast ease-enter"

function RadioIndicator({ className }: { className?: string }) {
  return (
    <span
      data-slot="radio-group-indicator"
      className={cn("flex items-center justify-center", className)}
    >
      <span className="anim-change block size-2 rounded-full bg-action-foreground" />
    </span>
  )
}

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid w-full gap-2", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  disabled,
  disabledReason,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  disabledReason?: string
}) {
  const ref = useReplayOnStateChange<HTMLButtonElement>()

  const item = (
    <RadioGroupPrimitive.Item
      ref={ref}
      data-slot="radio-group-item"
      disabled={disabled}
      className={cn(
        "group/radio-group-item peer",
        radioControlClassName,
        "after:absolute after:-inset-x-3 after:-inset-y-2",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "aria-invalid:ring-[1.5px] aria-invalid:ring-destructive",
        "enabled:hover:ring-ring enabled:active:bg-accent",
        "data-[state=checked]:bg-action data-[state=checked]:ring-0 enabled:data-[state=checked]:hover:brightness-[.92]",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator asChild>
        <RadioIndicator />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )

  if (!disabledReason) return item

  return (
    <Disabled disabled={!!disabled} reason={disabledReason}>
      {item}
    </Disabled>
  )
}

export { RadioGroup, RadioGroupItem, RadioIndicator, radioControlClassName }
