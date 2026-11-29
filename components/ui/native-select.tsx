import * as React from "react"

import { cn } from "@/lib/utils"
import { ChevronDownIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"
import { CONTROL_SIZE, fieldBoxClassName, type ControlSize } from "@/components/ui/input"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: ControlSize
}

// The field box (optical-lg, or optical-md when sm) with the chevron in the
// trailing icon slot. The select cannot hold an svg, so its end keeps one slot
// free (`optical-reserve-end`, 2·py + 1lh) and the chevron sits in a box of
// that same optical size laid over it: a lone glyph in an `optical` box is the
// square the reserve left, so the chevron clears the end by what it clears
// the top, with no hand offset.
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
          "optical optical-reserve-end appearance-none select-none",
          CONTROL_SIZE[size],
          fieldBoxClassName,
          "placeholder:text-muted-foreground"
        )}
        {...props}
      />
      <span
        aria-hidden="true"
        className={cn(
          "optical pointer-events-none absolute inset-y-0 end-0 flex items-center type-control text-muted-foreground select-none group-has-[select:disabled]/native-select:dim",
          CONTROL_SIZE[size]
        )}
      >
        <Icon icon={ChevronDownIcon} data-slot="native-select-icon" />
      </span>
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
