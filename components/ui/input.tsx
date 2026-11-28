import * as React from "react"

import { cn } from "@/lib/utils"

// The field: a muted 40px box (`optical-lg` at 14/20, so the text clears the
// side by exactly what it clears the top), a hover fill, a focus outline offset
// from the box, a destructive ring when invalid and a success ring once a
// caller marks the value good (`data-valid`). Textarea, InputGroup,
// NativeSelect and the questionnaire input share it.
const fieldStateClassName =
  "transition-[background-color,box-shadow] duration-fast ease-enter hover:bg-accent aria-invalid:ring-[1.5px] aria-invalid:ring-destructive data-[valid=true]:ring-[1.5px] data-[valid=true]:ring-success-ink"

const fieldBoxClassName = cn(
  "w-full min-w-0 rounded-lg border-0 bg-muted type-small text-foreground",
  fieldStateClassName,
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40"
)

// What the text inside a field looks like, with or without the box.
const fieldTextClassName =
  "placeholder:text-muted-foreground file:inline-flex file:border-0 file:bg-transparent file:type-nav file:text-foreground"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "optical optical-lg",
        fieldBoxClassName,
        fieldTextClassName,
        className
      )}
      {...props}
    />
  )
}

export { Input, fieldBoxClassName, fieldStateClassName, fieldTextClassName }
