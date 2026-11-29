"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { selectionControlStates } from "@/components/ui/checkbox"
import { Disabled } from "@/components/ui/disabled"

const radioControlClassName =
  "relative flex aspect-square size-5 shrink-0 items-center justify-center rounded-full control-edge bg-muted transition-[background-color,box-shadow] duration-fast ease-enter"

function RadioIndicator({ className }: { className?: string }) {
  return (
    <span
      data-slot="radio-group-indicator"
      className={cn("flex items-center justify-center", className)}
    >
      <span className="anim-change block size-2 rounded-full bg-current" />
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

  const item = (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      disabled={disabled}
      className={cn(
        "group/radio-group-item peer",
        radioControlClassName,
        selectionControlStates,
        "data-[state=checked]:bg-action data-[state=checked]:text-action-foreground data-[state=checked]:border-transparent enabled:data-[state=checked]:hover:brightness-[.92]",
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
