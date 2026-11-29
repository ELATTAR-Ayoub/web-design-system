import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { Icon } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"

// Pills, no border, no shadow. The primary pill rises 1px and dims slightly on
// hover and settles back on press; nothing shrinks. A toggle button
// (`aria-pressed`) holds the hover fill while on. Focus is the ring offset from the pill
// (`focus-ring`), invalid the destructive ring (`invalid-ring`).
//
// Spacing is optical (styles/utilities.css): each size sets one `--py` and the
// side padding, gap, icon inset and pill radius are derived from it, so a
// label, a label with an icon on either side, and an icon alone all have equal
// visible space on every side. An icon-only size is the same class as its
// text size: with nothing but a glyph inside, the box comes out square.
// The filled primary pill: `default` and its retired alias `premium`.
const primaryPill =
  "optical optical-pill bg-action text-action-foreground hover:-translate-y-px hover:brightness-[.92] active:translate-y-0 aria-expanded:brightness-[.92]"

const buttonStyles = cva(
  // A caller's `hit-area` reaches past the box, so it must not be clipped.
  "group/button relative isolate inline-flex min-w-0 max-w-full shrink-0 items-center justify-center overflow-hidden [&.hit-area]:overflow-visible border-0 whitespace-nowrap outline-none select-none press focus-ring invalid-ring disabled-dim [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: primaryPill,
        // No look of its own any more: `premium` is the primary pill.
        premium: primaryPill,
        secondary:
          "optical optical-pill bg-muted text-foreground hover:bg-accent aria-expanded:bg-accent aria-pressed:bg-accent",
        // The quiet `.btn`: 8px corners and the one hairline a control may own.
        outline:
          "optical optical-bordered rounded-md border border-border bg-transparent text-foreground hover:bg-accent aria-expanded:bg-accent aria-pressed:bg-accent",
        // `.icon-btn` and its text sibling: 8px corners, no fill at rest.
        ghost:
          "optical rounded-md bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground aria-expanded:bg-accent aria-expanded:text-foreground aria-pressed:bg-accent aria-pressed:text-foreground",
        destructive:
          "optical optical-pill bg-destructive text-destructive-foreground hover:-translate-y-px hover:brightness-[.92] active:translate-y-0",
        link: "bg-transparent text-action-ink underline underline-offset-[0.2em] hover:text-foreground",
      },
      // One `--py` per size. Heights at 14/20 text: xs 28 · sm 32 · default
      // 40 · icon-lg 44; lg and xl set 18/28 text and land at 43 and 54.
      size: {
        xs: "optical-sm",
        sm: "optical-md",
        default: "optical-lg",
        lg: "optical-md",
        xl: "optical-lg",
        "icon-xs": "optical-sm",
        "icon-sm": "optical-md",
        icon: "optical-lg",
        "icon-lg": "optical-xl",
      },
      emphasis: {
        none: "",
        caps: "",
      },
    },
    compoundVariants: [
      // `.btn` is 32px tall at the default size.
      { variant: "outline", size: "default", className: "optical-md" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      emphasis: "none",
    },
  }
)

type ButtonStyleProps = VariantProps<typeof buttonStyles>

// One role per button: caps takes the CTA role, the large sizes take Large, a
// filled pill takes the CTA role (14/600, `.btn-primary`), everything else
// the 14/500 nav role.
function buttonRole({ variant, size, emphasis }: ButtonStyleProps) {
  if (emphasis === "caps") return "type-cta"
  if (size === "lg" || size === "xl") return "type-h5"
  if (
    variant == null ||
    variant === "default" ||
    variant === "premium" ||
    variant === "destructive"
  )
    return "type-cta"
  return "type-nav"
}

function buttonVariants({ className, ...props }: ButtonStyleProps & { className?: string } = {}) {
  return cn(buttonStyles(props), buttonRole(props), className)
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
