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
import { Disabled } from "@/components/ui/disabled"
import {
  InputGroup,
  InputGroupAddon,
} from "@/components/ui/input-group"
import { SearchIcon, CheckIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"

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
        "flex size-full flex-col overflow-hidden rounded-xl bg-popover p-2 text-popover-foreground",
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
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn(
          "top-1/3 translate-y-0 overflow-hidden rounded-2xl p-0",
          className
        )}
        showCloseButton={showCloseButton}
      >
        <Command>{children}</Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="p-2 pb-0">
      {/* The input owns data-slot, so the group's own focus selector never matches. */}
      <InputGroup className="min-h-10 rounded-lg *:data-[slot=input-group-addon]:pl-3">
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "w-full type-small disabled:cursor-not-allowed disabled:opacity-40",
            className
          )}
          {...props}
        />
        <InputGroupAddon>
          <Icon icon={SearchIcon} className="size-4 shrink-0 text-muted-foreground" />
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
      className={cn("py-6 text-center type-small text-muted-foreground", className)}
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
        "overflow-hidden p-2 text-foreground **:[[cmdk-group-heading]]:px-2.5 **:[[cmdk-group-heading]]:pt-1 **:[[cmdk-group-heading]]:pb-2 **:[[cmdk-group-heading]]:type-xsmall **:[[cmdk-group-heading]]:text-muted-foreground",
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
      className={cn("pt-2", className)}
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
        "group/command-item relative flex min-h-(--size-target-min) cursor-default items-center gap-2 rounded-md px-2.5 py-1.75 type-small text-muted-foreground outline-hidden select-none transition-colors duration-fast ease-enter data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40 data-selected:bg-accent data-selected:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-selected:*:[svg]:text-foreground",
        className
      )}
      {...props}
    >
      {children}
      <Icon icon={CheckIcon} className="ml-auto text-action-ink opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
    </CommandPrimitive.Item>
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

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto type-xsmall text-muted-foreground",
        className
      )}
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
