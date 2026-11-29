"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"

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

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        className={cn(
          "top-1/3 translate-y-0 overflow-hidden rounded-2xl p-0",
          className
        )}
        showCloseButton={showCloseButton}
      >
        {/* Inside the content, so the dialog is named by it and nothing
            renders into the page while the palette is closed. */}
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {/* In the 2xl dialog the inset is 10, so rows stay 18 − 10 = 8. */}
        <Command className="rounded-2xl p-2.5">{children}</Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  loading = false,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input> & {
  /** Results are still arriving: a spinner takes the search glyph's slot. */
  loading?: boolean
}) {
  return (
    <div data-slot="command-input-wrapper" className="pb-1.5">
      {/* On the panel's 6px inset the field's corner is 14 − 6 = 8. The input
          owns data-slot, so the group's own focus selector never matches. */}
      <InputGroup className="[--slot-radius:var(--radius-md)]" aria-busy={loading || undefined}>
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "w-full min-w-0 flex-1 bg-transparent type-small outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-40",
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
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
        className
      )}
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
        // cmdk writes data-selected / data-disabled as "true" | "false".
        "group/command-item data-[selected=true]:bg-accent data-[selected=true]:text-foreground data-[selected=true]:*:[svg]:text-foreground data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40",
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
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
