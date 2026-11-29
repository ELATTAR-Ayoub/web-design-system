import * as React from "react"

import { cn } from "@/lib/utils"
import { ChevronDownIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"
import { fieldBoxClassName } from "@/components/ui/input"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

// The field box (optical-lg, or optical-md when sm) with the chevron in the
// trailing icon slot. The select cannot hold an svg, so the end keeps one slot
// free (`optical-reserve-end`, 2·py + 1lh) and the chevron is laid over it,
// py + (lh − 16)/2 from the end: 10 + 2 = 12 (end-3) at default, 6 + 2 = 8
// (end-2) at sm.
function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn("group/native-select relative w-fit", className)}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "optical optical-reserve-end appearance-none select-none data-[size=default]:optical-lg data-[size=sm]:optical-md data-[size=sm]:rounded-md",
          fieldBoxClassName,
          "placeholder:text-muted-foreground"
        )}
        {...props}
      />
      <Icon
        icon={ChevronDownIcon}
        className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground select-none group-data-[size=sm]/native-select:end-2 group-has-[select:disabled]/native-select:opacity-40"
        aria-hidden="true"
        data-slot="native-select-icon"
      />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
