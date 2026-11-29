"use client"

import * as React from "react"
import { Command as CommandPrimitive, useCommandState } from "cmdk"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  InputGroup,
  InputGroupAddon,
} from "@/components/ui/input-group"
import { SearchIcon, CheckIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import {
  menuRowClassName,
  menuSeparatorClassName,
  menuShortcutClassName,
  withDisabledReason,
} from "@/components/ui/dropdown-menu"

function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  const ref = React.useRef<HTMLDivElement>(null)
  // cmdk scrolls its auto-selected first item into view on mount, which scrolls the
  // whole page when the command sits below the fold. Put the page back unless the
  // command already has focus.
  const [scrollAtMount] = React.useState(() =>
    typeof window === "undefined" ? null : { x: window.scrollX, y: window.scrollY }
  )
  React.useEffect(() => {
    if (!scrollAtMount) return
    // A frame later: cmdk selects and scrolls only after its items register.
    const frame = requestAnimationFrame(() => {
      if (ref.current?.contains(document.activeElement)) return
      window.scrollTo(scrollAtMount.x, scrollAtMount.y)
    })
    return () => cancelAnimationFrame(frame)
  }, [scrollAtMount])

  return (
    <CommandPrimitive
      ref={ref}
      data-slot="command"
      className={cn(
        // The menu panel: 14 radius, 6 inset, so rows (rounded-md) are
        // concentric with it.
        "flex size-full flex-col overflow-hidden rounded-xl bg-popover p-1.5 text-popover-foreground",
        className
      )}
      {...props}
    />
  )
}

type CommandOwnProps = Pick<
  React.ComponentProps<typeof CommandPrimitive>,
  | "filter"
  | "shouldFilter"
  | "loop"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "label"
  | "vimBindings"
  | "disablePointerSelection"
>

/* A palette has no trigger in the page (a shortcut opens it), and Radix hands
   focus back to a trigger only, so on close it would fall to <body>. It
   remembers what had focus when it opened and returns there, unless the
   caller's `onCloseAutoFocus` prevents the default and decides itself. The
   Command props (`filter`, `shouldFilter`, `value`…) reach the palette. */
function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  onOpenAutoFocus,
  onCloseAutoFocus,
  filter,
  shouldFilter,
  loop,
  value,
  defaultValue,
  onValueChange,
  label,
  vimBindings,
  disablePointerSelection,
  ...props
}: React.ComponentProps<typeof Dialog> &
  CommandOwnProps &
  Pick<React.ComponentProps<typeof DialogContent>, "onOpenAutoFocus" | "onCloseAutoFocus"> & {
    title?: string
    description?: string
    className?: string
    showCloseButton?: boolean
  }) {
  const openerRef = React.useRef<HTMLElement | null>(null)

  return (
    <Dialog {...props}>
      <DialogContent
        className={cn(
          "top-1/3 translate-y-0 overflow-hidden rounded-2xl p-0",
          className
        )}
        showCloseButton={showCloseButton}
        onOpenAutoFocus={(event) => {
          // Still the element focused before the palette: the focus scope
          // moves focus only after this event.
          const active = document.activeElement
          openerRef.current = active instanceof HTMLElement && active !== document.body ? active : null
          onOpenAutoFocus?.(event)
        }}
        onCloseAutoFocus={(event) => {
          onCloseAutoFocus?.(event)
          if (event.defaultPrevented) return
          const opener = openerRef.current
          openerRef.current = null
          if (!opener?.isConnected) return
          event.preventDefault()
          opener.focus()
        }}
      >
        {/* Inside the content, so the dialog is named by it and nothing
            renders into the page while the palette is closed. */}
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {/* In the 2xl dialog the inset is 10, so rows stay 18 − 10 = 8. */}
        <Command
          className="rounded-2xl p-2.5"
          filter={filter}
          shouldFilter={shouldFilter}
          loop={loop}
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          label={label}
          vimBindings={vimBindings}
          disablePointerSelection={disablePointerSelection}
        >
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function defaultResultsLabel(count: number) {
  if (count === 0) return "No results"
  return count === 1 ? "1 result" : `${count} results`
}

// What a search found, said once the typing settles into a new count. The
// input is a combobox whose active option is read as it moves, but an empty
// result moves nothing, so without this "no results" is never heard. Always
// mounted (a live region must be), silent while the query is empty or the
// list is loading.
function CommandResultsStatus({
  label,
  silent,
}: {
  label: (count: number) => string
  silent: boolean
}) {
  const search = useCommandState((state) => state.search)
  const count = useCommandState((state) => state.filtered.count)
  return (
    <span role="status" data-slot="command-status" className="sr-only">
      {search && !silent ? label(count) : null}
    </span>
  )
}

function CommandInput({
  className,
  loading = false,
  resultsLabel = defaultResultsLabel,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input> & {
  /** Results are still arriving: a spinner takes the search glyph's slot. */
  loading?: boolean
  /** What a screen reader hears for a result count (default "No results" / "1 result" / "n results"). */
  resultsLabel?: (count: number) => string
}) {
  return (
    <div data-slot="command-input-wrapper" className="pb-1.5">
      {/* On the panel's 6px inset the field's corner is 14 − 6 = 8. The input
          owns data-slot, so the group's own focus selector never matches. */}
      <InputGroup className="[--slot-radius:var(--radius-md)]" aria-busy={loading || undefined}>
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "w-full min-w-0 flex-1 bg-transparent type-small outline-none placeholder:text-muted-foreground disabled-dim",
            className
          )}
          {...props}
        />
        <InputGroupAddon>
          {loading ? (
            <Spinner aria-hidden className="text-muted-foreground" />
          ) : (
            <Icon icon={SearchIcon} className="text-muted-foreground" />
          )}
        </InputGroupAddon>
      </InputGroup>
      <CommandResultsStatus label={resultsLabel} silent={loading} />
    </div>
  )
}

const commandListClassName =
  "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none"

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(commandListClassName, className)}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("optical optical-xl justify-center text-center type-small text-muted-foreground", className)}
      {...props}
    />
  )
}

// Varied, deterministic label widths, so the rows read as a list and the
// server and client render the same thing.
const LOADING_WIDTHS = ["w-3/5", "w-2/5", "w-3/4", "w-1/2", "w-2/3"] as const

/* The list while its items are still arriving: skeleton rows on the item's
   own footprint (an `optical-md` row, 32 at 14/20, icon in the icon slot), so
   nothing jumps when the real rows land. It IS the list, busy: render it
   instead of `CommandList`, so the search field still controls a listbox and
   assistive tech hears the list named by what is loading. */
function CommandLoading({
  rows = 3,
  icon = false,
  label = "Loading",
  className,
  ...props
}: Omit<React.ComponentProps<typeof CommandPrimitive.List>, "children"> & {
  /** How many rows to hold (default 3). */
  rows?: number
  /** Hold the leading icon slot too, for lists whose items start with a glyph. */
  icon?: boolean
  /** What is loading, for assistive tech ("Loading models"). */
  label?: string
}) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      aria-busy="true"
      label={label}
      className={cn(commandListClassName, className)}
      {...props}
    >
      <div data-slot="command-loading" aria-hidden className="flex flex-col">
        {Array.from({ length: rows }, (_, row) => (
          <div
            key={row}
            data-slot="command-loading-row"
            className="optical optical-md flex items-center rounded-md type-small"
          >
            {icon && <Skeleton data-optical-icon="" className="rounded-sm" />}
            <Skeleton className={cn("h-4", LOADING_WIDTHS[row % LOADING_WIDTHS.length])} />
          </div>
        ))}
      </div>
    </CommandPrimitive.List>
  )
}

/* The list could not load: what happened, and the way forward, on the empty
   state's band. Like `CommandLoading` it takes the list's place; the listbox
   stays mounted but hidden, so the search field never points at nothing. */
function CommandError({
  onRetry,
  retryLabel = "Try again",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Offer a retry; without it the message stands alone. */
  onRetry?: () => void
  retryLabel?: string
}) {
  return (
    <>
      <CommandPrimitive.List data-slot="command-list" hidden />
      <div
        role="alert"
        data-slot="command-error"
        className={cn(
          "optical-band optical-xl flex flex-col items-center text-center type-small text-muted-foreground prose-links",
          className
        )}
        {...props}
      >
        {children}
        {onRetry && (
          <Button onClick={onRetry} size="sm" type="button" variant="secondary">
            {retryLabel}
          </Button>
        )}
      </div>
    </>
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        // The heading is the menu label: the row's inline inset, small words.
        "overflow-hidden text-foreground not-first:pt-1.5 **:[[cmdk-group-heading]]:optical-inline **:[[cmdk-group-heading]]:optical-md **:[[cmdk-group-heading]]:pt-2 **:[[cmdk-group-heading]]:pb-1 **:[[cmdk-group-heading]]:type-xsmall **:[[cmdk-group-heading]]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn(menuSeparatorClassName, className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  children,
  disabled,
  disabledReason,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item> & {
  disabledReason?: string
}) {
  const item = (
    <CommandPrimitive.Item
      data-slot="command-item"
      disabled={disabled}
      className={cn(
        menuRowClassName,
        // cmdk writes data-selected / data-disabled as "true" | "false" on
        // every row, so the dim keys on "true" (a bare `disabled-dim` would
        // match `[data-disabled="false"]` and dim every row).
        "group/command-item data-[selected=true]:bg-accent data-[selected=true]:text-foreground data-[selected=true]:*:[svg]:text-foreground data-[disabled=true]:disabled-dim",
        className
      )}
      {...props}
    >
      {children}
      <Icon icon={CheckIcon} className="ms-auto! text-action-ink opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
    </CommandPrimitive.Item>
  )
  return withDisabledReason(item, disabled, disabledReason)
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(menuShortcutClassName, "group-data-[selected=true]/command-item:text-foreground", className)}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandError,
  CommandGroup,
  CommandItem,
  CommandLoading,
  CommandShortcut,
  CommandSeparator,
}
