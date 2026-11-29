import * as React from "react"

import { cn } from "@/lib/utils"
import { ChevronDownIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"
import { fieldBoxClassName } from "@/components/ui/input"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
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
          "optical optical-reserve-end appearance-none select-none data-[size=default]:optical-lg data-[size=sm]:optical-md data-[size=sm]:rounded-md",
          fieldBoxClassName,
          "placeholder:text-muted-foreground"
        )}
        {...props}
      />
      <span
        aria-hidden="true"
        className="optical pointer-events-none absolute inset-y-0 end-0 flex items-center type-small text-muted-foreground select-none group-data-[size=default]/native-select:optical-lg group-data-[size=sm]/native-select:optical-md group-has-[select:disabled]/native-select:opacity-40"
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
