"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { CheckIcon, DownloadIcon, XIcon } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Icon } from "@/components/ui/icon"
import { IconSwap } from "@/components/ui/icon-swap"

// Concentric: the media well's radius is the chip's (`--att-r`) minus the
// padding round it (`--att-pad`), at every size.
const attachmentVariants = cva(
  "group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-(--att-r) bg-muted [--att-r:var(--radius-xl)] text-foreground transition-colors duration-fast ease-enter has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-[>a,>button]:hover:bg-accent data-[state=error]:bg-destructive/8",
  {
    variants: {
      size: {
        default:
          "type-small gap-2 has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 [--att-pad:--spacing(2)] has-data-[slot=attachment-media]:p-(--att-pad)",
        sm: "type-small gap-2.5 has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 [--att-pad:--spacing(1.5)] has-data-[slot=attachment-media]:p-(--att-pad)",
        xs: "type-small gap-1.5 [--att-r:var(--radius-lg)] has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 [--att-pad:--spacing(1)] has-data-[slot=attachment-media]:p-(--att-pad)",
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
  "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-[calc(var(--att-r)-var(--att-pad))] bg-background text-muted-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[state=error]/attachment:text-destructive-ink group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5",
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
      <DialogContent
        data-slot="attachment-preview"
        showCloseButton={false}
        className="max-w-3xl overflow-hidden p-0 sm:max-w-3xl"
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

        <DialogClose asChild>
          <Button
            type="button"
            variant="secondary"
            size="icon"
            className="absolute top-3 end-3"
            aria-label="Close"
          >
            <Icon icon={XIcon} size="md" tone="inherit" />
          </Button>
        </DialogClose>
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
        "max-w-full min-w-0 flex-1 group-data-[orientation=vertical]/attachment:px-1",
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
        "type-xsmall mt-0.5 block min-w-0 truncate text-muted-foreground group-data-[state=error]/attachment:text-destructive-ink",
        "max-w-full",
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
        "relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:end-3 group-data-[orientation=vertical]/attachment:gap-1",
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

  if (!href) {
    return (
      <Button
        data-slot="attachment-action"
        variant={variant ?? "ghost"}
        size={size}
        className={cn(className)}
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
      className={cn(className)}
      onClick={(event) => {
        if (download) {
          setSaving(true)
          toast(`Saving ${name}`, {
            description: "Your browser is handling the download.",
          })
          window.setTimeout(() => setSaving(false), 1600)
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
