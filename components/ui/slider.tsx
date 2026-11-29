"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  thumbLabels,
  "aria-label": rootLabel,
  "aria-labelledby": labelledBy,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  thumbLabels?: string[]
}) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  )

  const thumbName = (index: number) =>
    thumbLabels?.[index] ??
    (rootLabel
      ? _values.length > 1
        ? `${rootLabel} ${index + 1}`
        : rootLabel
      : undefined)

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none disabled-dim data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative grow overflow-hidden rounded-full bg-muted data-horizontal:h-2.5 data-horizontal:w-full data-vertical:h-full data-vertical:w-2.5"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute rounded-full bg-action-ink select-none data-disabled:bg-muted-foreground data-horizontal:h-full data-vertical:w-full"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          aria-label={thumbName(index)}
          aria-labelledby={thumbName(index) ? undefined : labelledBy}
          className={cn(
            "relative block size-4.5 shrink-0 rounded-full bg-action-ink ring-4 ring-background select-none data-disabled:bg-muted-foreground",
            "transition-[background-color,box-shadow,scale] duration-fast ease-enter",
            "hover:ring-accent active:scale-110",
            // 18 drawn, 44 to press: 13 more on every side.
            "hit-area [--hit-inline:--spacing(3.25)] [--hit-block:--spacing(3.25)]",
            // Clear of the 4px background ring round the thumb.
            "focus-ring focus-visible:outline-offset-4"
          )}
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
