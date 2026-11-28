"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Disabled } from "@/components/ui/disabled"
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"
import {
  MenuLabelText,
  menuIndicatorClassName,
  menuItemClassName,
  menuLabelClassName,
  menuSeparatorClassName,
  menuSurfaceClassName,
  opticalSlotClassName,
} from "@/components/ui/dropdown-menu"

function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroup({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-2", className)}
      {...props}
    />
  )
}

function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

// The field box: `optical-lg` (40 at 14/20), `optical-md` (32) when sm. The
// chevron is the trailing optical icon, so it clears the end by what it clears
// the top; a glyph inside the value takes the leading slot the same way.
function SelectTrigger({
  className,
  size = "default",
  loading = false,
  children,
  disabled,
  disabledReason,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
  /** Options are still arriving: the chevron becomes a spinner and the field is busy. */
  loading?: boolean
  disabledReason?: string
}) {
  const trigger = (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled}
      className={cn(
        "optical flex w-fit max-w-full min-w-0 items-center justify-between border-0 bg-muted type-small text-foreground whitespace-nowrap transition-[background-color,box-shadow] duration-fast ease-enter outline-none select-none hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:bg-accent disabled:cursor-not-allowed disabled:opacity-40 aria-invalid:ring-[1.5px] aria-invalid:ring-destructive data-placeholder:text-muted-foreground data-[size=default]:optical-lg data-[size=default]:rounded-lg data-[size=sm]:optical-md data-[size=sm]:rounded-md *:data-[slot=select-value]:min-w-0 *:data-[slot=select-value]:truncate [&_svg]:pointer-events-none",
        className
      )}
      {...props}
    >
      {children}
      {loading ? (
        <Spinner aria-hidden className="text-muted-foreground" />
      ) : (
        <SelectPrimitive.Icon asChild>
          <Icon icon={ChevronDownIcon} className="text-muted-foreground" />
        </SelectPrimitive.Icon>
      )}
    </SelectPrimitive.Trigger>
  )

  if (!disabledReason) return trigger

  return (
    <Disabled disabled={!!disabled} reason={disabledReason}>
      {trigger}
    </Disabled>
  )
}

function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        className={cn(
          menuSurfaceClassName,
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-36 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto data-[align-trigger=true]:animate-none data-open:anim-open data-closed:anim-close",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          className
        )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          data-position={position}
          // The menu panel's padding (14 − 6 = the item's 8 radius).
          className="p-1.5 data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)"
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(menuLabelClassName, className)}
      {...props}
    >
      <MenuLabelText>{children}</MenuLabelText>
    </SelectPrimitive.Label>
  )
}

function SelectItem({
  className,
  children,
  disabled,
  disabledReason,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item> & {
  disabledReason?: string
}) {
  const item = (
    <SelectPrimitive.Item
      data-slot="select-item"
      disabled={disabled}
      className={cn(menuItemClassName, "data-[state=checked]:text-foreground", className)}
      {...props}
    >
      {/* ItemText wraps the label (the trigger copies its children), so its
          glyphs take the row's icon slot through the slot class. */}
      <SelectPrimitive.ItemText className={opticalSlotClassName}>{children}</SelectPrimitive.ItemText>
      <span data-optical-icon="" className={cn(menuIndicatorClassName, "ms-auto!")}>
        <SelectPrimitive.ItemIndicator>
          <Icon icon={CheckIcon} />
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  )

  if (!disabledReason) return item

  return (
    <Disabled
      disabled={!!disabled}
      reason={disabledReason}
      mode="aria"
      className="w-full"
    >
      {item}
    </Disabled>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none", menuSeparatorClassName, className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "optical optical-sm z-10 flex cursor-default items-center justify-center bg-popover text-muted-foreground hover:text-foreground",
        className
      )}
      {...props}
    >
      <Icon icon={ChevronUpIcon}
      />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "optical optical-sm z-10 flex cursor-default items-center justify-center bg-popover text-muted-foreground hover:text-foreground",
        className
      )}
      {...props}
    >
      <Icon icon={ChevronDownIcon}
      />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
