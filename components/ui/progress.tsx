"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const progressIndicatorVariants = cva(
  "h-full w-full flex-1 rounded-full transition-transform duration-slow ease-enter",
  {
    variants: {
      tone: {
        default: "bg-action-ink",
        value: "bg-action-ink",
        success: "bg-success-ink",
        warning: "bg-warning-ink",
        destructive: "bg-destructive-ink",
      },
    },
    defaultVariants: {
      tone: "default",
    },
  }
)

function Progress({
  className,
  value,
  tone = "default",
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressIndicatorVariants>) {
  const indeterminate = value === null || value === undefined

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-tone={tone}
      value={value}
      className={cn(
        // Mirrored in RTL so the fill grows from the inline start.
        "relative flex h-2.5 w-full items-center overflow-hidden rounded-full bg-muted rtl:-scale-x-100",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          progressIndicatorVariants({ tone }),
          indeterminate
            ? "anim-progress-indeterminate w-1/3 flex-none transition-none"
            : "anim-grow-x",
        )}
        style={
          indeterminate
            ? undefined
            : { transform: `translateX(-${100 - (value || 0)}%)` }
        }
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress, progressIndicatorVariants }
