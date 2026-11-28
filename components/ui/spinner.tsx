import { cn } from "@/lib/utils"
import { Loader2Icon } from "lucide-react"
import { Icon } from "@/components/ui/icon"

// Sized from `--icon-size` and marked `data-optical-icon`, so inside any
// optical box (a button, a badge, a row) it takes the slot an icon would: same
// size, same inset. Elsewhere it is the 16px default.
function Spinner({
  className,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  ...props
}: React.ComponentProps<"span">) {
  const decorative = ariaHidden === true || ariaHidden === "true"
  const label = ariaLabel ?? "Loading"

  return (
    <span
      data-slot="spinner"
      data-optical-icon=""
      role={decorative ? undefined : "status"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      className={cn(
        "inline-flex size-(--icon-size) shrink-0 items-center justify-center",
        className,
      )}
      {...props}
    >
      <Icon icon={Loader2Icon} className="size-full anim-spin" />
      {!decorative && <span className="sr-only">{label}</span>}
    </span>
  )
}

export { Spinner }
