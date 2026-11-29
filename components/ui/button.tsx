import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { Icon } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"

// One corner, one type and one height per size, shared with every other
// control (inputs, selects, comboboxes, toggles, tabs): the control corner
// (`optical-rounded`, half the half-height: 8 at 32, 10 at 40), the control
// type role (`type-control`, 14/20) and the optical size scale. Placed in a row
// beside a field of the same size, a button lines up exactly.
//
// No border on the filled variants, no shadow. The primary dims slightly on
// hover; nothing moves or shrinks. A toggle
// button (`aria-pressed`) holds the hover fill while on. Focus is the ring
// offset from the box (`focus-ring`), invalid the destructive ring.
//
// Spacing is optical (styles/utilities.css): each size sets one `--py` and the
// side padding, gap, icon inset and corner are derived from it, so a label, a
// label with an icon on either side, and an icon alone all have equal visible
// space on every side. An icon-only size is the same class as its text size:
// with nothing but a glyph inside, the box comes out square.
// The filled primary pill: `default` and its retired alias `premium`.
const primaryPill =
  "optical optical-rounded bg-action text-action-foreground hover:brightness-[.92] aria-expanded:brightness-[.92] disabled-fill"

const buttonStyles = cva(
  // A caller's `hit-area` reaches past the box, so it must not be clipped.
  "group/button relative isolate inline-flex min-w-0 max-w-full shrink-0 items-center justify-center overflow-hidden [&.hit-area]:overflow-visible border-0 whitespace-nowrap outline-none select-none focus-ring invalid-ring disabled-dim [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: primaryPill,
        // No look of its own any more: `premium` is the primary pill.
        premium: primaryPill,
        secondary:
          "optical optical-rounded bg-muted text-foreground hover:bg-accent aria-expanded:bg-accent aria-pressed:bg-accent",
        // The quiet `.btn`: the one hairline a button may own.
        outline:
          "optical optical-rounded optical-bordered border border-border bg-transparent text-foreground hover:bg-accent aria-expanded:bg-accent aria-pressed:bg-accent",
        // `.icon-btn` and its text sibling: no fill at rest.
        ghost:
          "optical optical-rounded bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground aria-expanded:bg-accent aria-expanded:text-foreground aria-pressed:bg-accent aria-pressed:text-foreground",
        // A quiet glyph button on the ink surface (code, terminal, stack
        // trace): ink greys in both themes, an ink-raised fill on hover.
        ink: "optical optical-rounded bg-transparent text-ink-muted hover:bg-ink-raised hover:text-ink-foreground aria-expanded:bg-ink-raised aria-expanded:text-ink-foreground",
        destructive:
          "optical optical-rounded bg-destructive text-destructive-foreground hover:brightness-[.92] disabled-fill",
        link: "bg-transparent text-action-ink underline underline-offset-[0.2em] hover:text-foreground",
      },
      // The shared control scale: a height and the text that fits it,
      // xs 28 · 12/16, sm 32 · 14/20, default 40 · 14/20, lg 44 · 16/24,
      // xl 48 · 16/24. An icon size is the square of the text size beside it.
      size: {
        xs: "control-xs",
        sm: "control-sm",
        default: "control-md",
        lg: "control-lg",
        xl: "control-xl",
        "icon-xs": "control-xs",
        "icon-sm": "control-sm",
        icon: "control-md",
        "icon-lg": "control-lg",
        "icon-xl": "control-xl",
      },
      emphasis: {
        none: "",
        caps: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      emphasis: "none",
    },
  }
)

type ButtonStyleProps = VariantProps<typeof buttonStyles>

// Every button sets the control role: the same 14/20 text as the field or
// select it sits beside. `emphasis` is kept for callers and no longer changes
// the type.
function buttonVariants({ className, ...props }: ButtonStyleProps & { className?: string } = {}) {
  return cn(buttonStyles(props), "type-control", className)
}

// A glyph child: an `<Icon>`, a raw svg, or anything marked as an optical icon.
function isGlyph(child: React.ReactNode) {
  if (!React.isValidElement(child)) return false
  if (child.type === Icon || child.type === "svg") return true
  return (child.props as Record<string, unknown>)["data-optical-icon"] !== undefined
}

function ButtonLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="button-label"
      className={cn("min-w-0 truncate", className)}
      {...props}
    />
  )
}

function Button({
  className,
  variant = "default",
  size = "default",
  emphasis = "none",
  asChild = false,
  loading = false,
  children,
  disabled,
  ...props
}: React.ComponentProps<"button"> &
  ButtonStyleProps & {
    asChild?: boolean
    loading?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"
  const nativeDisabled = asChild ? undefined : disabled || loading
  const content = asChild ? (
    children
  ) : (
    <>
      {loading && <Spinner aria-hidden />}
      {React.Children.map(children, (child, index) => {
        // Loading takes the leading glyph's slot rather than adding a second
        // one, so an icon button stays square and an icon + label pill keeps
        // its width.
        if (loading && index === 0 && isGlyph(child)) return null
        return (typeof child === "string" && child.trim()) || typeof child === "number" ? (
          <ButtonLabel>{child}</ButtonLabel>
        ) : (
          child
        )
      })}
    </>
  )

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={nativeDisabled}
      className={cn(buttonVariants({ variant, size, emphasis, className }))}
      {...props}
    >
      {content}
    </Comp>
  )
}

export { Button, ButtonLabel, buttonVariants }
