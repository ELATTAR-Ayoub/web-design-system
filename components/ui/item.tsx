import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

function ItemGroup({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(
        "group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2",
        className
      )}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (child == null || typeof child === "boolean") return child

        if (React.isValidElement(child) && child.type === ItemSeparator) {
          return child
        }

        return (
          <div role="listitem" data-slot="item-wrapper" className="w-full">
            {child}
          </div>
        )
      })}
    </div>
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-1", className)}
      {...props}
    />
  )
}

// An optical row: an icon marker (ItemMedia variant="icon") is centred on
// the title's first line and sits as far from the edge as from the text,
// however far the description wraps. Larger media, the content and the actions
// centre on the row instead. One size class sets every space:
// xl (default) · lg (sm) · md (xs).
const itemVariants = cva(
  "group/item optical-row flex-wrap rounded-(--item-r) [--item-r:var(--radius-lg)] type-small transition-colors duration-fast ease-enter focus-ring disabled-dim aria-busy:cursor-progress invalid-ring aria-[current=page]:bg-muted aria-selected:bg-muted [a]:hover:bg-accent [a]:active:bg-accent [button]:cursor-pointer [button]:hover:bg-accent [button]:active:bg-accent",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        // Filled, never outlined: an "outline" row is a muted row.
        outline: "bg-muted",
        muted: "bg-muted",
      },
      size: {
        default: "optical-xl",
        sm: "optical-lg",
        // Inside a menu the menu row owns the padding.
        xs: "optical-md in-data-[slot=dropdown-menu-content]:p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Item({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={cn(itemVariants({ variant, size, className }))}
      {...props}
    />
  )
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default:
          "self-center bg-transparent group-has-data-[slot=item-description]/item:self-start",
        // The marker: `--icon-size` (glyph-* on the media) sizes the slot and
        // the glyph inside it.
        icon: "glyph-md text-muted-foreground *:[svg]:size-full",
        // Concentric with the row: the row's radius minus its `--py` inset,
        // clamped at 0 (square once the inset passes the corner).
        image:
          "self-center group-has-data-[slot=item-description]/item:self-start size-10 overflow-hidden rounded-[max(0px,calc(var(--item-r)-var(--py)))] group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function ItemMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      data-optical-icon={variant === "icon" ? "" : undefined}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex flex-1 flex-col gap-1 self-center group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
        className
      )}
      {...props}
    />
  )
}

// One line, clamped. The clamp needs a block box (`line-clamp` is its own
// display), so a badge or glyph in the title flows inline, centred on the text.
function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "line-clamp-1 w-fit max-w-full type-nav text-foreground underline-offset-[0.2em] *:align-middle",
        className
      )}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-start type-small text-muted-foreground prose-links",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex items-center gap-2 self-center", className)}
      {...props}
    />
  )
}

// A full-width band above or below the row's media and content.
const ITEM_BAND = "flex basis-full items-center justify-between gap-2"

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(ITEM_BAND, className)}
      {...props}
    />
  )
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(ITEM_BAND, className)}
      {...props}
    />
  )
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
}
