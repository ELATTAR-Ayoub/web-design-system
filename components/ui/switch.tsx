"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { useReplayOnStateChange } from "@/components/ui/content-change"

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  const ref = useReplayOnStateChange<HTMLButtonElement>()

  return (
    <SwitchPrimitive.Root
      ref={ref}
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full p-0.5",
        "transition-[background-color,box-shadow] duration-normal ease-enter",
        "after:absolute after:-inset-x-3 after:-inset-y-2",
        "data-[size=default]:h-6 data-[size=default]:w-11 data-[size=sm]:h-5 data-[size=sm]:w-9",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "aria-invalid:ring-[1.5px] aria-invalid:ring-destructive",
        "data-[state=unchecked]:bg-chart-track",
        "data-[state=checked]:bg-action",
        "enabled:hover:brightness-[.92]",
        "data-disabled:cursor-not-allowed data-disabled:opacity-40",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full bg-background shadow-sm",
          "transition-transform duration-normal ease-enter",
          "group-data-[size=default]/switch:size-5 group-data-[size=sm]/switch:size-4",
          "data-[state=unchecked]:translate-x-0",
          "group-data-[size=default]/switch:data-[state=checked]:translate-x-5",
          "group-data-[size=sm]/switch:data-[state=checked]:translate-x-4",
          // Logical travel: the thumb ends at the inline end in RTL too.
          "rtl:group-data-[size=default]/switch:data-[state=checked]:-translate-x-5",
          "rtl:group-data-[size=sm]/switch:data-[state=checked]:-translate-x-4"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
