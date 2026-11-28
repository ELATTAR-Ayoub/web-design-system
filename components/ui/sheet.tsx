"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import {
  PanelClose,
  PanelHeaderBody,
  panelFooterClassName,
  panelHeaderClassName,
} from "@/components/ui/dialog"
import "./sheet.css"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-scrim data-open:anim-enter data-closed:anim-exit [--enter-y:0px] [--enter-scale:1]",
        className
      )}
      {...props}
    />
  )
}

// Toasts sit outside the sheet; a click on one must not dismiss it.
function keepOpenForToasts(
  handler: React.ComponentProps<typeof SheetPrimitive.Content>["onInteractOutside"]
): React.ComponentProps<typeof SheetPrimitive.Content>["onInteractOutside"] {
  return (event) => {
    const target = event.target
    if (target instanceof Element && target.closest("[data-sonner-toaster]")) event.preventDefault()
    handler?.(event)
  }
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  onInteractOutside,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        // sheet.css keys on this, not data-slot (the sidebar renames the slot).
        data-sheet=""
        data-side={side}
        data-close-button={showCloseButton || undefined}
        className={cn(
          "group/sheet-content fixed z-50 flex flex-col gap-4 overflow-hidden bg-popover type-small text-popover-foreground shadow-lg outline-none data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:rounded-t-2xl data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:rounded-r-2xl data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:rounded-l-2xl data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:rounded-b-2xl data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
          className
        )}
        {...props}
        onInteractOutside={keepOpenForToasts(onInteractOutside)}
      >
        {children}
        {showCloseButton && <PanelClose close={SheetPrimitive.Close} slot="sheet-close" />}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({
  className,
  icon,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** A leading glyph, centred on the title's first line. */
  icon?: React.ReactNode
}) {
  return (
    <div
      data-slot="sheet-header"
      className={cn(
        panelHeaderClassName,
        // The end reserve is the close button's inset + box + the inset again.
        "bg-muted group-data-[close-button]/sheet-content:pe-14",
        className
      )}
      {...props}
    >
      <PanelHeaderBody icon={icon}>{children}</PanelHeaderBody>
    </div>
  )
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn("min-h-0 flex-1 overflow-y-auto p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(panelFooterClassName, "mt-auto flex-col bg-muted", className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "type-h4 text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("type-small text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
