import { cn } from "@/lib/utils"

// A key cap, not an icon-and-label pill: a fixed 20px glyph box (square for a
// single key, wider for a word) so it sits inside a 16–20px line without
// raising it. At 12/16 text, 2px above plus the half-leading equals the 6px
// beside the text, so the space already reads even. glyph-xs sizes a raw svg.
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex min-h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1.5 glyph-xs type-xsmall text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-ink-raised in-data-[slot=tooltip-content]:text-ink-muted [&>svg]:size-(--icon-size)",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
