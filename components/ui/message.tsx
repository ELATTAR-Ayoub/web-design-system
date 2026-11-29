import * as React from "react"

import { cn } from "@/lib/utils"

function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

function Message({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "group/message relative flex w-full min-w-0 gap-2 type-small data-[align=end]:flex-row-reverse",
        className
      )}
      {...props}
    />
  )
}

// The avatar sits level with the bubble's last line. A footer under the bubble
// is one 12/16 line plus the content gap, and the avatar clears exactly that,
// by layout, not a nudge.
function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-avatar"
      className={cn(
        "flex w-fit min-w-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted text-muted-foreground group-has-data-[slot=message-footer]/message:mb-[calc(var(--leading-xsmall)+--spacing(2.5))]",
        className
      )}
      {...props}
    />
  )
}

// The content column resolves the bubble's inset once (optical lg on the
// message's 14/20 text): `--py` and `--px` are registered lengths, so they
// reach the 12px header and footer as pixels and line their text up with the
// bubble's, whatever the size of their own text.
function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "flex w-full min-w-0 flex-col gap-2.5 wrap-break-word [--py:var(--py-lg)] [--px:calc(var(--py)+(var(--lh)-var(--cap))/2)] group-data-[align=end]/message:*:data-slot:self-end",
        className
      )}
      {...props}
    />
  )
}

// Header and footer text starts level with the bubble's text (the content
// column's `--px`, above), and flush on a ghost bubble, which has no fill to
// inset from.
const MESSAGE_META =
  "flex max-w-full min-w-0 items-center gap-2 px-(--px) type-xsmall text-muted-foreground group-has-data-[variant=ghost]/message:px-0"

function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-header"
      className={cn(MESSAGE_META, className)}
      {...props}
    />
  )
}

function MessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-footer"
      className={cn(
        MESSAGE_META,
        "group-data-[align=end]/message:justify-end",
        className
      )}
      {...props}
    />
  )
}

export {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
}
