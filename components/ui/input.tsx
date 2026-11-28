import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "min-h-10 w-full min-w-0 rounded-lg border-0 bg-muted px-3 py-1 type-small text-foreground",
        "transition-[background-color,box-shadow] duration-fast ease-enter",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:type-nav file:text-foreground",
        "placeholder:text-muted-foreground",
        "hover:bg-accent",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40",
        "aria-invalid:ring-[1.5px] aria-invalid:ring-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
