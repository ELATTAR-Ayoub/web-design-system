"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react"

import { cn } from "@/lib/utils"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { ChevronDownIcon, XIcon, CheckIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"
import type { ControlSize } from "@/components/ui/input"
import {
  menuItemClassName,
  MenuItemIndicator,
  menuLabelClassName,
  MenuLabelText,
  menuSeparatorClassName,
  menuSurfaceClassName,
  withDisabledReason,
} from "@/components/ui/dropdown-menu"

const Combobox = ComboboxPrimitive.Root

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />
}

function ComboboxTrigger({
  className,
  children,
  "aria-label": ariaLabel = "Show options",
  ...props
}: ComboboxPrimitive.Trigger.Props) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      aria-label={ariaLabel}
      className={cn(
        // 22 + 2 × 11 = the 44 target. A Button render lifts its own
        // overflow clip for `hit-area`.
        "relative hit-area [--hit-block:--spacing(2.75)] [--hit-inline:--spacing(2.75)]",
        className
      )}
      {...props}
    >
      {children}
      <Icon icon={ChevronDownIcon} className="pointer-events-none text-muted-foreground" />
    </ComboboxPrimitive.Trigger>
  )
}

function ComboboxClear({
  className,
  "aria-label": ariaLabel = "Clear selection",
  ...props
}: ComboboxPrimitive.Clear.Props) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      aria-label={ariaLabel}
      render={<InputGroupButton variant="ghost" size="icon-xs" />}
      // 22 + 2 × 11 = the 44 target.
      className={cn("hit-area [--hit-block:--spacing(2.75)] [--hit-inline:--spacing(2.75)]", className)}
      {...props}
    >
      <Icon icon={XIcon} className="pointer-events-none" />
    </ComboboxPrimitive.Clear>
  )
}

function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  loading = false,
  loadingLabel = "Loading options",
  size = "default",
  ...props
}: Omit<ComboboxPrimitive.Input.Props, "size"> & {
  /** The shared control scale: the height, text and corner of a Button or an
   *  Input of the same size. */
  size?: ControlSize
  showTrigger?: boolean
  showClear?: boolean
  /** Options are still arriving: a spinner takes the trigger's slot. */
  loading?: boolean
  /** What a screen reader hears while `loading` (default "Loading options"). */
  loadingLabel?: string
}) {
  return (
    <InputGroup
      size={size}
      className={cn("w-auto", className)}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
    >
      <ComboboxPrimitive.Input
        render={<InputGroupInput disabled={disabled} />}
        {...props}
      />
      <InputGroupAddon align="inline-end">
        {loading && <Spinner aria-hidden className="text-muted-foreground" />}
        {showTrigger && !loading && (
          <InputGroupButton
            size="icon-xs"
            variant="ghost"
            asChild
            data-slot="input-group-button"
            className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
            disabled={disabled}
          >
            <ComboboxTrigger />
          </InputGroupButton>
        )}
        {showClear && <ComboboxClear disabled={disabled} />}
      </InputGroupAddon>
      {/* Always mounted, so the change is announced: the spinner itself is
          silent and aria-busy on a group is not read. */}
      <span role="status" className="sr-only">
        {loading ? loadingLabel : null}
      </span>
      {children}
    </InputGroup>
  )
}

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-chips={!!anchor}
          className={cn(
            menuSurfaceClassName,
            // A search field inside the panel sits on the panel's 6px inset, so
            // its corner is 14 - 6 = 8, and takes the row size (32).
            "group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden data-[chips=true]:min-w-(--anchor-width) *:data-[slot=input-group]:m-1.5 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:w-auto *:data-[slot=input-group]:optical-md *:data-[slot=input-group]:[--slot-radius:var(--radius-md)] data-open:anim-open data-closed:anim-close",
            className
          )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        "no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5 data-empty:p-0",
        className
      )}
      {...props}
    />
  )
}

function ComboboxItem({
  className,
  children,
  disabled,
  disabledReason,
  ...props
}: ComboboxPrimitive.Item.Props & {
  disabledReason?: string
}) {
  const item = (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      disabled={disabled}
      className={cn(menuItemClassName, "data-selected:text-foreground", className)}
      {...props}
    >
      {children}
      {/* The check slot is always there, so a row keeps its width. */}
      <MenuItemIndicator>
        <ComboboxPrimitive.ItemIndicator>
          <Icon icon={CheckIcon} />
        </ComboboxPrimitive.ItemIndicator>
      </MenuItemIndicator>
    </ComboboxPrimitive.Item>
  )
  return withDisabledReason(item, disabled, disabledReason)
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn(className)}
      {...props}
    />
  )
}

function ComboboxLabel({
  className,
  children,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(menuLabelClassName, className)}
      {...props}
    >
      <MenuLabelText>{children as React.ReactNode}</MenuLabelText>
    </ComboboxPrimitive.GroupLabel>
  )
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
  return (
    <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
  )
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        // A row-sized message on the panel's inset: an empty list keeps the
        // footprint of one row. It is a live region, so it stays mounted and
        // in the accessibility tree (never display:none); Base UI renders its
        // children only when the list is empty, and until then it is sr-only.
        "optical optical-md m-1.5 flex justify-center text-center type-small text-muted-foreground empty:sr-only",
        className
      )}
      {...props}
    />
  )
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn(menuSeparatorClassName, className)}
      {...props}
    />
  )
}

function ComboboxChips({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn(
        // The field box (optical-lg, 40). A chip is 22 on a 20px line, so it
        // gives back 1px above and below and the field keeps its height.
        "optical control-md optical-rounded flex flex-wrap items-center gap-y-1 control-edge bg-muted type-control text-foreground transition-[background-color,box-shadow] duration-fast ease-enter hover:bg-accent focus-ring-within invalid-ring-within *:data-[slot=combobox-chip]:-my-px",
        className
      )}
      {...props}
    />
  )
}

// A chip is a badge-sized pill (optical-xs at 12/16 = 22). Its remove control
// is the chip's trailing icon: a bare 12px glyph button in the icon slot, its
// hit area grown past the chip by ::after.
function ComboboxChip({
  className,
  children,
  showRemove = true,
  removeLabel,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean
  /** The remove control's name. Default "Remove <chip text>" for a text chip, else "Remove". */
  removeLabel?: string
}) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "optical optical-xs optical-rounded flex w-fit items-center justify-center bg-background type-xsmall whitespace-nowrap text-foreground data-highlighted:ring-[1.5px] data-highlighted:ring-ring disabled-dim",
        className
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          data-optical-icon=""
          data-slot="combobox-chip-remove"
          aria-label={
            removeLabel ?? (typeof children === "string" ? `Remove ${children}` : "Remove")
          }
          className="relative flex items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-ring hit-area [--hit-block:--spacing(4)] [--hit-inline:--spacing(2)] [--icon-size:--spacing(3)]"
        >
          <Icon icon={XIcon} size="xs" className="pointer-events-none" />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  )
}

function ComboboxChipsInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn("min-w-16 flex-1 outline-none", className)}
      {...props}
    />
  )
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null)
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
}
