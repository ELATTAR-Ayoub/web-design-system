"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { fieldStateClassName, fieldTextClassName } from "@/components/ui/input"

/* The group IS the field box, on the shared control scale with the control
   corner (its radius is the corner of its own size), so
   the control inside carries no padding and an addon's glyph is the box's
   optical icon: as far from the side and from the text as from the top.

   A button in an addon is placed so its glyph lands in that same icon slot:
   its edge margin is  group py − group pad − button py,  and its corner is
   concentric with the field's,  field radius − (group py − button py).
   `--slot-py` / `--slot-pad` / `--slot-radius` carry the group's values past
   the button, which has a --py of its own. */
const inputGroupVariants = cva(
  "group/input-group optical relative flex w-full min-w-0 items-center rounded-(--slot-radius) control-edge bg-muted type-control [--slot-pad:var(--pad)] [--slot-py:var(--py)] [--slot-radius:calc((var(--py)+var(--lh)/2)*var(--corner-ratio))] has-[[data-slot=input-group-control]:disabled]:dim has-[[data-slot=input-group-control]:focus-visible]:outline-2 has-[[data-slot=input-group-control]:focus-visible]:outline-offset-2 has-[[data-slot=input-group-control]:focus-visible]:outline-ring in-data-[slot=combobox-content]:has-[[data-slot=input-group-control]:focus-visible]:outline-0 invalid-ring-within has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-end]]:items-stretch has-[>[data-align=block-start]]:items-stretch has-[>[data-align^=block]]:gap-y-(--py)",
  {
    variants: {
      size: {
        xs: "control-xs",
        sm: "control-sm",
        default: "control-md",
        lg: "control-lg",
        xl: "control-xl",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

function InputGroup({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupVariants>) {
  return (
    <div
      data-slot="input-group"
      data-size={size}
      role="group"
      className={cn(inputGroupVariants({ size }), fieldStateClassName, className)}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "optical-slot cursor-text type-nav text-muted-foreground select-none group-data-[disabled=true]/input-group:dim",
  {
    variants: {
      align: {
        "inline-start": "order-first",
        "inline-end": "order-last",
        "block-start": "order-first w-full justify-start",
        "block-end": "order-last w-full justify-start",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus()
      }}
      {...props}
    />
  )
}

// In an addon: the edge buttons take the icon slot (see the group), and on a
// block row they sit the same inset from the top or bottom edge. On an inline
// row a button gives back its own block padding (`-my-(--py)`), so it takes
// one line, like the text beside it, and never makes the field taller.
const inputGroupButtonClassName =
  "shadow-none in-data-[align=inline-start]:-my-(--py) in-data-[align=inline-end]:-my-(--py) in-data-[slot=input-group-addon]:rounded-[calc(var(--slot-radius)-var(--slot-py)+var(--py))] in-data-[slot=input-group-addon]:first:ms-[calc(var(--slot-py)-var(--slot-pad)-var(--py))] in-data-[slot=input-group-addon]:last:me-[calc(var(--slot-py)-var(--slot-pad)-var(--py))] in-data-[align=block-start]:-mt-(--py) in-data-[align=block-end]:-mb-(--py)"

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> & {
  size?: "xs" | "sm" | "icon-xs" | "icon-sm" | null
}) {
  return (
    <Button
      type={type}
      variant={variant}
      size={size ?? "xs"}
      className={cn(inputGroupButtonClassName, className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "optical-slot type-small text-muted-foreground [&_svg]:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

// The bare control: the group already carries the box, fill, hover and focus.
const inputGroupControlClassName =
  "min-w-0 flex-1 border-0 bg-transparent p-0 type-control text-foreground outline-none disabled:cursor-not-allowed"

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input-group-control"
      className={cn(inputGroupControlClassName, fieldTextClassName, className)}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="input-group-control"
      className={cn(
        inputGroupControlClassName,
        "field-sizing-content min-h-16 w-full resize-none placeholder:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
