import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

// Space, never lines: the members of a group keep their own pill shapes and
// sit a small gap apart, rather than being fused along a shared border.
const buttonGroupVariants = cva(
  "group/button-group flex w-fit items-stretch gap-1 *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal: "flex-row",
        vertical: "flex-col",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

// A label pill beside buttons: the same optical box as the button size it
// sits with, so the text clears its edges by what a button's label does.
const BUTTON_GROUP_TEXT_SIZE = {
  xs: "control-xs",
  sm: "control-sm",
  default: "control-md",
  lg: "control-lg",
  xl: "control-xl",
} as const

function ButtonGroupText({
  className,
  asChild = false,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
  /** Match the buttons in the group: xs 28 · sm 32 · default 40. */
  size?: keyof typeof BUTTON_GROUP_TEXT_SIZE
}) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="button-group-text"
      data-size={size}
      className={cn(
        "optical optical-rounded flex items-center bg-muted type-control text-muted-foreground tabular [&_svg]:pointer-events-none",
        BUTTON_GROUP_TEXT_SIZE[size],
        className
      )}
      {...props}
    />
  )
}

// No visible rule: a separator inside a group is a little more space.
function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn("self-stretch", className)}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
