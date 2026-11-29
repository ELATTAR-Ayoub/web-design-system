import * as React from "react"

import { cn } from "@/lib/utils"

// The field: a muted box on the shared control scale (`optical-*` at the
// control role's 14/20, with the control corner), so a field and a button of
// one size are the same height, text and corner. A hover fill, a focus outline offset
// from the box, a destructive ring when invalid and a success ring once a
// caller marks the value good (`data-valid`). Textarea, InputGroup,
// NativeSelect and the questionnaire input share it.
const fieldStateClassName =
  "transition-[background-color,box-shadow] duration-fast ease-enter hover:bg-accent invalid-ring data-[valid=true]:ring-[1.5px] data-[valid=true]:ring-success-ink"

const fieldBoxClassName = cn(
  "w-full min-w-0 optical-rounded control-edge bg-muted type-control text-foreground",
  fieldStateClassName,
  "focus-ring disabled-dim"
)

// What the text inside a field looks like, with or without the box.
const fieldTextClassName =
  "placeholder:text-muted-foreground file:inline-flex file:border-0 file:bg-transparent file:type-nav file:text-foreground"

// The shared control scale, a height and the text that fits it, the same per
// size as Button, Select and the rest: xs 28 · 12/16, sm 32 · 14/20,
// default 40 · 14/20, lg 44 · 16/24, xl 48 · 16/24.
const CONTROL_SIZE = {
  xs: "control-xs",
  sm: "control-sm",
  default: "control-md",
  lg: "control-lg",
  xl: "control-xl",
} as const

type ControlSize = keyof typeof CONTROL_SIZE

function Input({
  className,
  type,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"input">, "size"> & { size?: ControlSize }) {
  return (
    <input
      type={type}
      data-slot="input"
      data-size={size}
      className={cn(
        "optical",
        CONTROL_SIZE[size],
        fieldBoxClassName,
        fieldTextClassName,
        className
      )}
      {...props}
    />
  )
}

export {
  Input,
  CONTROL_SIZE,
  fieldBoxClassName,
  fieldStateClassName,
  fieldTextClassName,
}
export type { ControlSize }
