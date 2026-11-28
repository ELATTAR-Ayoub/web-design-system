import * as React from "react"

import { cn } from "@/lib/utils"
import { fieldBoxClassName, fieldTextClassName } from "@/components/ui/input"

// The input's box (optical-lg), grown to its content: the first line sits
// exactly where a one-line input puts its text.
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "optical optical-lg flex field-sizing-content min-h-20",
        fieldBoxClassName,
        fieldTextClassName,
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
