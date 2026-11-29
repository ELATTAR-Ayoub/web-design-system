"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { CheckIcon, DownloadIcon } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Icon } from "@/components/ui/icon"
import { IconSwap } from "@/components/ui/icon-swap"

// An optical box: one `--py` per size. Text alone gets the optical inset
// (py above, px beside, px between). With a media well the chip pads the well
// by `--py` on every side, so the well's radius is the chip's minus `--py` and
// the two curves share a centre at every size.
const attachmentVariants = cva(
  "group/attachment optical relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-(--att-r) bg-muted [--att-r:var(--radius-xl)] type-small text-foreground transition-colors duration-fast ease-enter focus-ring-within has-[>a,>button]:hover:bg-accent has-data-[slot=attachment-media]:p-(--py) data-[state=error]:bg-destructive/8",
  {
    variants: {
      size: {
        default: "optical-lg",
        sm: "optical-md",
        xs: "optical-sm [--att-r:var(--radius-lg)]",
      },
      orientation: {
        horizontal: "min-w-40 items-center",
        vertical: "w-24 flex-col has-data-[slot=attachment-content]:w-30",
      },
    },
  }
)

function Attachment({
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof attachmentVariants> & {
    state?: "idle" | "uploading" | "processing" | "error" | "done"
  }) {
  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      aria-busy={state === "uploading" || state === "processing" || undefined}
      className={cn(attachmentVariants({ size, orientation }), className)}
      {...props}
    />
  )
}

const attachmentMediaVariants = cva(
  "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-[calc(var(--att-r)-var(--py))] bg-background glyph-md text-muted-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[orientation=vertical]/attachment:glyph-xl group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:glyph-sm group-data-[state=error]/attachment:text-destructive-ink glyph-fit [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        icon: "",
        image:
          "opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "icon",
    },
  }
)

function AttachmentMedia({
  className,
  variant = "icon",
  src,
  preview = true,
  previewName,
  previewVideo = false,
  previewDescription,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof attachmentMediaVariants> & {
    src?: string
    preview?: boolean
    previewName?: string
    previewVideo?: boolean
    previewDescription?: React.ReactNode
  }) {
  const well = (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cn(attachmentMediaVariants({ variant }), className)}
      {...props}
    >
      {children}
      {src && preview ? (
        <DialogTrigger asChild>
          <AttachmentTrigger
            aria-label={`Open ${previewName ?? src.split("/").pop() ?? "media"} full size`}
            className="cursor-zoom-in"
          />
        </DialogTrigger>
      ) : null}
    </div>
  )

  if (!src || !preview) return well

  const name = previewName ?? src.split("/").pop() ?? "media"

  return (
    <Dialog>
      {well}
      {/* The media panel: flush, and its close button is the panel's own,
          inset concentrically with the corner. */}
      <DialogContent
        data-slot="attachment-preview"
        variant="media"
        className="max-w-3xl sm:max-w-3xl"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{name}</DialogTitle>
          {previewDescription ? (
            <DialogDescription>{previewDescription}</DialogDescription>
          ) : null}
        </DialogHeader>

        {previewVideo ? (
          <video src={src} controls className="max-h-[70vh] w-full bg-muted" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={name} className="max-h-[70vh] w-full bg-muted object-contain" />
        )}

      </DialogContent>
    </Dialog>
  )
}

function AttachmentContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-content"
      className={cn(
        "max-w-full min-w-0 flex-1",
        className
      )}
      {...props}
    />
  )
}

function AttachmentTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-title"
      className={cn(
        "type-nav block max-w-full min-w-0 truncate group-data-[state=processing]/attachment:anim-shimmer-text group-data-[state=uploading]/attachment:anim-shimmer-text",
        className
      )}
      {...props}
    />
  )
}

function AttachmentDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-description"
      className={cn(
        "type-xsmall mt-0.5 block max-w-full min-w-0 truncate text-muted-foreground group-data-[state=error]/attachment:text-destructive-ink",
        className
      )}
      {...props}
    />
  )
}

function AttachmentActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn(
        // Stacked, the actions sit over the well's corner, `--py` in from its edge:
        // their corners are the well's radius minus that inset, clamped at 0
        // (concentric, never a curve that overruns the well's).
        "relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-[calc(2*var(--py))] group-data-[orientation=vertical]/attachment:end-[calc(2*var(--py))] group-data-[orientation=vertical]/attachment:gap-1 group-data-[orientation=vertical]/attachment:*:rounded-[max(0px,calc(var(--att-r)-2*var(--py)))]",
        className
      )}
      {...props}
    />
  )
}

function AttachmentAction({
  className,
  variant,
  size = "icon-xs",
  href,
  download = true,
  downloadName,
  children,
  onClick,
  ...props
}: React.ComponentProps<typeof Button> & {
  href?: string
  download?: boolean
  downloadName?: string
}) {
  const [saving, setSaving] = React.useState(false)

  // The confirmation holds for a beat, and the timer dies with the control.
  React.useEffect(() => {
    if (!saving) return
    const timer = window.setTimeout(() => setSaving(false), 1600)
    return () => window.clearTimeout(timer)
  }, [saving])

  if (!href) {
    return (
      <Button
        data-slot="attachment-action"
        variant={variant ?? "ghost"}
        size={size}
        className={className}
        onClick={onClick}
        {...props}
      >
        {children}
      </Button>
    )
  }

  const name = downloadName ?? href.split("/").pop() ?? "file"

  return (
    <Button
      asChild
      data-slot="attachment-action"
      data-download={download ? "" : undefined}
      variant={variant ?? "ghost"}
      size={size}
      aria-label={props["aria-label"] ?? (download ? `Download ${name}` : `Open ${name}`)}
      className={className}
      onClick={(event) => {
        if (download) {
          setSaving(true)
          toast(`Saving ${name}`, {
            description: "Your browser is handling the download.",
          })
        }
        onClick?.(event)
      }}
      {...props}
    >
      <a href={href} download={download ? name : undefined}>
        {children ?? (
          <IconSwap
            active={saving ? "saving" : "idle"}
            icons={{
              idle: <Icon icon={DownloadIcon} size="xs" tone="inherit" />,
              saving: <Icon icon={CheckIcon} size="xs" tone="inherit" />,
            }}
          />
        )}
      </a>
    </Button>
  )
}

function AttachmentTrigger({
  className,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="attachment-trigger"
      type={asChild ? undefined : (type ?? "button")}
      className={cn("absolute inset-0 z-10 outline-none", className)}
      {...props}
    />
  )
}

function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-group"
      className={cn(
        "flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1 scrollbar-none gap-3 overflow-x-auto overscroll-x-contain py-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start",
        className
      )}
      {...props}
    />
  )
}

export {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentTrigger,
}
