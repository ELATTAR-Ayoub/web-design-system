"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"
import { Icon } from "@/components/ui/icon"

function Dialog({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(panelOverlayClassName, className)}
      {...props}
    />
  )
}

// Toasts sit outside the dialog; a click on one must not dismiss it.
function keepOpenForToasts(
  handler: React.ComponentProps<typeof DialogPrimitive.Content>["onInteractOutside"]
): React.ComponentProps<typeof DialogPrimitive.Content>["onInteractOutside"] {
  return (event) => {
    const target = event.target
    if (target instanceof Element && target.closest("[data-sonner-toaster]")) event.preventDefault()
    handler?.(event)
  }
}

/* ── Panel bands ──────────────────────────────────────────────────────────────
   Shared by dialog, alert-dialog, sheet and drawer: the header and footer of
   every panel are the same two optical bands.

   Header: an `optical-row` set in the TITLE's metrics (type-h4), so the title's
   capitals clear the side by exactly what they clear the top, and a leading
   icon (raw svg = glyph-lg, or any `data-optical-icon`) sits on the title's
   first line with the same space on every side. The text column resets to the
   panel's 14/20 so anything a caller drops in keeps its own size.

   Footer: an `optical-band` — `--py-lg` (10 at 14px) on every side and
   between buttons. A button's own padding already carries the half-leading
   its text needs, so a button label clears the side by what it clears the
   top. It is also the concentric step: a panel corner of radius-2xl (18)
   minus 10 is radius-md (8), the outline button's corner.

   Body: the header's text inset, so body text and the title share one edge.
   The panel sets the title's metrics (20/28) with `optical-vars optical-lg`,
   so its registered `--px` resolves exactly as the header's does (21.4), and
   `PanelText` (display: contents, so the panel's own layout still sees each
   child) sets everything inside back on 14/20. A dialog pads by `--px` and
   its bands bleed by it; a sheet's or drawer's body pads by it.

   Close: inset `--spacing(3)` from the corner with radius 2xl − that inset, so
   its hover fill is concentric with the panel; its 32px box centres on the
   header title's first line (14.3 + 28/2 ≈ 12 + 32/2). */
const panelInsetClassName =
  "optical-vars optical-lg [font-size:var(--text-h4)] [line-height:var(--leading-h4)]"
const panelHeaderClassName = "optical-row optical-lg glyph-lg shrink-0 type-h4"
const panelHeaderTextClassName = "flex min-w-0 flex-1 flex-col gap-1 type-small"
const panelFooterClassName = "optical-band flex shrink-0 type-small"
const panelOverlayClassName =
  "fixed inset-0 isolate z-50 bg-scrim data-open:anim-enter data-closed:anim-exit [--enter-y:0px] [--enter-scale:1]"
const panelTitleClassName = "type-h4 text-foreground"
const panelDescriptionClassName =
  "type-small text-muted-foreground prose-links"
// A scrolling body between a sheet's or drawer's header and footer, inset by
// the header's `--px` on every side.
const panelBodyClassName = "min-h-0 flex-1 overflow-y-auto p-(--px)"
const panelCloseClassName =
  // 32 + 2 × 6 = the 44 target.
  "absolute end-3 top-3 rounded-[calc(var(--radius-2xl)-(--spacing(3)))] hit-area [--hit-block:--spacing(1.5)] [--hit-inline:--spacing(1.5)]"

function PanelClose({
  close: Close,
  slot,
  className,
}: {
  close: React.ElementType
  slot: string
  className?: string
}) {
  return (
    <Close data-slot={slot} asChild>
      <Button variant="ghost" size="icon-sm" className={cn(panelCloseClassName, className)}>
        <Icon icon={XIcon} />
        <span className="sr-only">Close</span>
      </Button>
    </Close>
  )
}

// Everything a panel holds, back on the panel's 14/20 (see Body above).
function PanelText({ children }: { children?: React.ReactNode }) {
  return (
    <div data-slot="panel-text" className="contents type-small">
      {children}
    </div>
  )
}

function PanelHeaderBody({
  icon,
  children,
}: {
  icon?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <>
      {icon}
      <div data-slot="panel-header-text" className={panelHeaderTextClassName}>
        {children}
      </div>
    </>
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  variant = "default",
  onInteractOutside,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
  variant?: "default" | "media"
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        data-close-button={showCloseButton || undefined}
        data-variant={variant}
        className={cn(
          "group/dialog-content fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-2xl bg-popover p-(--px) text-popover-foreground shadow-lg outline-none sm:max-w-sm data-open:anim-open data-closed:anim-close",
          panelInsetClassName,
          variant === "media" && "gap-0 overflow-hidden p-0 sm:max-w-md",
          className
        )}
        {...props}
        onInteractOutside={keepOpenForToasts(onInteractOutside)}
      >
        <PanelText>{children}</PanelText>
        {showCloseButton && (
          <PanelClose
            close={DialogPrimitive.Close}
            slot="dialog-close"
            className={variant === "media" ? "bg-popover" : undefined}
          />
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

function DialogMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-media"
      className={cn("relative aspect-video overflow-hidden bg-muted", className)}
      {...props}
    />
  )
}

function DialogHeader({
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
      data-slot="dialog-header"
      className={cn(
        panelHeaderClassName,
        // Bleeds to the panel edge; the 56px end reserve is the close button's
        // inset + box + the same inset again.
        "-mx-(--px) -mt-(--px) rounded-t-2xl bg-muted group-data-[close-button]/dialog-content:pe-14",
        "group-data-[variant=media]/dialog-content:mx-0 group-data-[variant=media]/dialog-content:mt-0 group-data-[variant=media]/dialog-content:rounded-none group-data-[variant=media]/dialog-content:bg-transparent group-data-[variant=media]/dialog-content:pb-0",
        className
      )}
      {...props}
    >
      <PanelHeaderBody icon={icon}>{children}</PanelHeaderBody>
    </div>
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        panelFooterClassName,
        "-mx-(--px) -mb-(--px) flex-col-reverse rounded-b-2xl bg-muted sm:flex-row sm:justify-end",
        "group-data-[variant=media]/dialog-content:mx-0 group-data-[variant=media]/dialog-content:mb-0 group-data-[variant=media]/dialog-content:rounded-none group-data-[variant=media]/dialog-content:bg-transparent",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="secondary">Close</Button>
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(panelTitleClassName, className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(panelDescriptionClassName, className)}
      {...props}
    />
  )
}

export {
  PanelClose,
  PanelHeaderBody,
  PanelText,
  keepOpenForToasts,
  panelBodyClassName,
  panelDescriptionClassName,
  panelFooterClassName,
  panelHeaderClassName,
  panelInsetClassName,
  panelOverlayClassName,
  panelTitleClassName,
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
