import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-20 w-full rounded-lg border-0 bg-muted px-3 py-2.5 type-small text-foreground",
        "transition-[background-color,box-shadow] duration-fast ease-enter",
        "placeholder:text-muted-foreground",
        "hover:bg-accent",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "aria-invalid:ring-[1.5px] aria-invalid:ring-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
