import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Disabled } from "@/components/ui/disabled"
import { CheckIcon, ChevronRightIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"

/* ── Menu geometry ────────────────────────────────────────────────────────────
   One set of classes for every list of choices in a floating panel: dropdown,
   context menu, menubar, select, combobox and command import these.

   Panel  rounded-xl (14) with p-1.5 (6): the item radius is 14 − 6 = 8
          (rounded-md), so a highlighted row is concentric with the panel. The
          same 6 plus the row's own optical padding means a label clears the
          panel side by exactly what the first label clears the top.
   Item   an `optical-md` row (32 at 14/20). A leading svg is the icon slot,
          inset like any optical icon; a trailing shortcut or indicator takes
          the free space with an auto start margin.
   Inset  an item with no icon lines its text up with items that have one:
          `optical-reserve-start` keeps one icon slot (2·py + 1lh) free.
   State  the highlight is `data-highlighted` (Radix and Base UI both set it
          on the active row, pointer or keyboard); cmdk is `data-selected`. */
const menuSurfaceClassName =
  "rounded-xl bg-popover text-popover-foreground shadow-lg"

const menuPanelClassName = cn(menuSurfaceClassName, "p-1.5")

// The row without its state selectors: cmdk writes every data attribute as
// "true" | "false", so `disabled-dim` (which keys on a bare `[data-disabled]`,
// as Radix and Base UI write it) would dim every cmdk row. The menus add it in
// `menuItemClassName`; CommandItem dims on `data-[disabled=true]` instead.
const menuRowClassName =
  "group/menu-row optical optical-md relative flex w-full cursor-default items-center rounded-md type-small text-muted-foreground outline-hidden transition-colors duration-fast ease-enter select-none [&_svg]:pointer-events-none"

const menuItemClassName = cn(
  menuRowClassName,
  "data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:*:[svg]:text-foreground disabled-dim data-inset:optical-reserve-start"
)

const menuItemDestructiveClassName =
  "data-[variant=destructive]:text-destructive-ink data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive-ink data-[variant=destructive]:*:[svg]:text-destructive-ink"

// A label sits in the item's 14/20 box, so its text starts where an item's
// does; the words themselves are set small.
const menuLabelClassName =
  "optical-inline optical-md pt-2 pb-1 type-small text-muted-foreground data-inset:optical-reserve-start"

const menuSeparatorClassName = "pt-2"

const menuShortcutClassName =
  "ms-auto type-xsmall text-muted-foreground group-data-highlighted/menu-row:text-foreground"

// The check of a checkbox/radio row: a 16px slot that is always there, so the
// row keeps its width whether or not it is checked.
const menuIndicatorClassName =
  "pointer-events-none flex items-center justify-center text-action-ink"

// A checkbox / radio / select / combobox row: checked reads in the foreground.
const menuCheckableItemClassName = cn(
  menuItemClassName,
  "data-[state=checked]:text-foreground"
)

// A row that opens a submenu stays lit while the submenu is open.
const menuSubTriggerClassName = cn(
  menuItemClassName,
  "data-open:bg-accent data-open:text-foreground"
)

// The trailing check slot, at the row's end in the optical icon slot. Pass the
// library's ItemIndicator (with the check inside) as the child.
function MenuItemIndicator({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-optical-icon=""
      className={cn(menuIndicatorClassName, "ms-auto!", className)}
      {...props}
    />
  )
}

// The submenu chevron: the row's trailing optical icon, mirrored in RTL.
function MenuSubChevron() {
  return <Icon icon={ChevronRightIcon} className="ms-auto! rtl:rotate-180" />
}

// Every menu row that takes `disabledReason`: the reason is reachable by
// keyboard and pointer only when one is given; otherwise the row is returned
// untouched.
function withDisabledReason(
  item: React.ReactElement,
  disabled: boolean | undefined,
  reason: string | undefined
) {
  if (!reason) return item
  return (
    <Disabled disabled={!!disabled} reason={reason} mode="aria" className="w-full">
      {item}
    </Disabled>
  )
}

function MenuLabelText({ children }: { children?: React.ReactNode }) {
  return <span className="type-xsmall">{children}</span>
}

function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}

function DropdownMenuContent({
  className,
  align = "start",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        align={align}
        className={cn(
          menuPanelClassName,
          "z-50 max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) min-w-40 origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto data-[state=closed]:overflow-hidden data-open:anim-open data-closed:anim-close",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  disabled,
  disabledReason,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
  disabledReason?: string
}) {
  const item = (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      disabled={disabled}
      className={cn(menuItemClassName, menuItemDestructiveClassName, className)}
      {...props}
    />
  )
  return withDisabledReason(item, disabled, disabledReason)
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  disabled,
  disabledReason,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & {
  inset?: boolean
  disabledReason?: string
}) {
  const item = (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      disabled={disabled}
      className={cn(menuCheckableItemClassName, className)}
      checked={checked}
      {...props}
    >
      {children}
      <MenuItemIndicator data-slot="dropdown-menu-checkbox-item-indicator">
        <DropdownMenuPrimitive.ItemIndicator>
          <Icon icon={CheckIcon} />
        </DropdownMenuPrimitive.ItemIndicator>
      </MenuItemIndicator>
    </DropdownMenuPrimitive.CheckboxItem>
  )
  return withDisabledReason(item, disabled, disabledReason)
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  disabled,
  disabledReason,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & {
  inset?: boolean
  disabledReason?: string
}) {
  const item = (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      disabled={disabled}
      className={cn(menuCheckableItemClassName, className)}
      {...props}
    >
      {children}
      <MenuItemIndicator data-slot="dropdown-menu-radio-item-indicator">
        <DropdownMenuPrimitive.ItemIndicator>
          <Icon icon={CheckIcon} />
        </DropdownMenuPrimitive.ItemIndicator>
      </MenuItemIndicator>
    </DropdownMenuPrimitive.RadioItem>
  )
  return withDisabledReason(item, disabled, disabledReason)
}

function DropdownMenuLabel({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(menuLabelClassName, className)}
      {...props}
    >
      <MenuLabelText>{children}</MenuLabelText>
    </DropdownMenuPrimitive.Label>
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(menuSeparatorClassName, className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(menuShortcutClassName, className)}
      {...props}
    />
  )
}

function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(menuSubTriggerClassName, className)}
      {...props}
    >
      {children}
      <MenuSubChevron />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

function DropdownMenuSubContent({
  className,
  // A panel-padding gap from the parent, and the first row level with the
  // row that opened it.
  sideOffset = 6,
  alignOffset = -6,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    // In a portal: rendered inside its parent the submenu was positioned
    // against the parent's opening transform and clipped by its overflow.
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.SubContent
          sideOffset={sideOffset}
          alignOffset={alignOffset}
        data-slot="dropdown-menu-sub-content"
        className={cn(
          menuPanelClassName,
          "z-50 min-w-24 origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden data-open:anim-open data-closed:anim-close",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

export {
  MenuItemIndicator,
  MenuLabelText,
  MenuSubChevron,
  menuCheckableItemClassName,
  menuIndicatorClassName,
  menuItemClassName,
  menuItemDestructiveClassName,
  menuLabelClassName,
  menuPanelClassName,
  menuRowClassName,
  menuSeparatorClassName,
  menuSubTriggerClassName,
  menuSurfaceClassName,
  menuShortcutClassName,
  withDisabledReason,
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
