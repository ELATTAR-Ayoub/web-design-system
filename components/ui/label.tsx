import * as React from "react"
import { Label as LabelPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 type-nav text-foreground select-none group-data-[disabled=true]:dim peer-disabled:dim",
        className
      )}
      {...props}
    />
  )
}

export { Label }
