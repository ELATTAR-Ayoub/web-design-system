"use client";

import { AlertDialogConfirm } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Icon, type IconSize } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import type { FileUIPart, SourceDocumentUIPart } from "ai";
import {
  CircleAlertIcon,
  FileTextIcon,
  GlobeIcon,
  ImageIcon,
  Music2Icon,
  PaperclipIcon,
  VideoIcon,
  XIcon,
} from "lucide-react";
import type { ComponentProps, HTMLAttributes, ReactNode } from "react";
import { createContext, useCallback, useContext, useMemo, useRef } from "react";

export type AttachmentData =
  | (FileUIPart & { id: string })
  | (SourceDocumentUIPart & { id: string });

export type AttachmentMediaCategory =
  | "image"
  | "video"
  | "audio"
  | "document"
  | "source"
  | "unknown";

export type AttachmentVariant = "grid" | "inline" | "list";

const mediaCategoryIcons: Record<AttachmentMediaCategory, typeof ImageIcon> = {
  audio: Music2Icon,
  document: FileTextIcon,
  image: ImageIcon,
  source: GlobeIcon,
  unknown: PaperclipIcon,
  video: VideoIcon,
};

export const getMediaCategory = (
  data: AttachmentData
): AttachmentMediaCategory => {
  if (data.type === "source-document") {
    return "source";
  }

  const mediaType = data.mediaType ?? "";

  if (mediaType.startsWith("image/")) {
    return "image";
  }
  if (mediaType.startsWith("video/")) {
    return "video";
  }
  if (mediaType.startsWith("audio/")) {
    return "audio";
  }
  if (mediaType.startsWith("application/") || mediaType.startsWith("text/")) {
    return "document";
  }

  return "unknown";
};

export const getAttachmentLabel = (data: AttachmentData): string => {
  if (data.type === "source-document") {
    return data.title || data.filename || "Source";
  }

  const category = getMediaCategory(data);
  return data.filename || (category === "image" ? "Image" : "Attachment");
};

const renderAttachmentImage = (
  url: string,
  filename: string | undefined,
  isGrid: boolean
) =>
  isGrid ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={filename || "Image"}
      className="size-full object-cover"
      height={96}
      src={url}
      width={96}
    />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={filename || "Image"}
      className="size-full object-cover"
      height={20}
      src={url}
      width={20}
    />
  );

interface AttachmentsContextValue {
  variant: AttachmentVariant;
}

const AttachmentsContext = createContext<AttachmentsContextValue | null>(null);

interface AttachmentContextValue {
  data: AttachmentData;
  mediaCategory: AttachmentMediaCategory;
  onRemove?: () => void;
  variant: AttachmentVariant;
  loading: boolean;
  invalid: boolean;
}

const AttachmentContext = createContext<AttachmentContextValue | null>(null);

export const useAttachmentsContext = () =>
  useContext(AttachmentsContext) ?? { variant: "grid" as const };

export const useAttachmentContext = () => {
  const ctx = useContext(AttachmentContext);
  if (!ctx) {
    throw new Error("Attachment components must be used within <Attachment>");
  }
  return ctx;
};

export type AttachmentsProps = HTMLAttributes<HTMLDivElement> & {
  variant?: AttachmentVariant;
};

export const Attachments = ({
  variant = "grid",
  className,
  children,
  ...props
}: AttachmentsProps) => {
  const contextValue = useMemo(() => ({ variant }), [variant]);

  return (
    <AttachmentsContext.Provider value={contextValue}>
      <div
        className={cn(
          "flex items-start",
          variant === "list" ? "flex-col gap-2" : "flex-wrap gap-2",
          variant === "grid" && "ms-auto w-fit",
          className
        )}
        data-slot="attachments"
        {...props}
      >
        {children}
      </div>
    </AttachmentsContext.Provider>
  );
};

export type AttachmentProps = HTMLAttributes<HTMLDivElement> & {
  data: AttachmentData;
  onRemove?: () => void;
  /** Still uploading or processing: the preview shows a spinner and the item is `aria-busy`. */
  loading?: boolean;
  /** The upload failed or the file was rejected: the item is tinted and marked `aria-invalid`. */
  invalid?: boolean;
};

// Spacing is optical (styles/utilities.css). The inline chip is a 28px control
// on the 14/20 nav role whose preview and remove control are its icons (20px
// boxes, `glyph-lg`), so both ends sit as far from the edge as from the top.
// The list row is a card row whose thumbnail is concentric with its corners.
export const Attachment = ({
  data,
  onRemove,
  loading = false,
  invalid = false,
  className,
  children,
  ...props
}: AttachmentProps) => {
  const { variant } = useAttachmentsContext();
  const mediaCategory = getMediaCategory(data);

  const contextValue = useMemo<AttachmentContextValue>(
    () => ({ data, invalid, loading, mediaCategory, onRemove, variant }),
    [data, invalid, loading, mediaCategory, onRemove, variant]
  );

  return (
    <AttachmentContext.Provider value={contextValue}>
      <div
        aria-busy={loading || undefined}
        aria-invalid={invalid || undefined}
        className={cn(
          "group relative",
          variant === "grid" &&
            "invalid-ring size-24 overflow-hidden rounded-xl",
          variant === "inline" && [
            "optical optical-sm glyph-lg flex cursor-pointer select-none items-center",
            // Vendored change: a filled chip, so it reads as a thing in the message box rather than an outline drawn on the box's own surface.
            "rounded-md bg-muted text-foreground",
            "type-nav transition-colors duration-fast ease-enter",
            "hover:bg-accent aria-invalid:bg-destructive/8 aria-invalid:text-destructive-ink",
          ],
          variant === "list" && [
            // An even band (`--py` on every side and between): the 40px
            // thumbnail is taller than a line, so it sits 10 from the top, the
            // side and the text alike, and its corner is concentric (below).
            "optical-band optical-lg flex w-full items-center rounded-2xl bg-background type-nav shadow-sm",
            // Hover rises 1px, the only movement the system allows.
            "transition-transform duration-fast ease-enter hover:-translate-y-px",
            "aria-invalid:bg-destructive/8",
          ],
          className
        )}
        data-slot="attachment"
        data-variant={variant}
        {...props}
      >
        {children}
      </div>
    </AttachmentContext.Provider>
  );
};

export type AttachmentPreviewProps = HTMLAttributes<HTMLDivElement> & {
  fallbackIcon?: ReactNode;
};

export const AttachmentPreview = ({
  fallbackIcon,
  className,
  ...props
}: AttachmentPreviewProps) => {
  const { data, invalid, loading, mediaCategory, variant } =
    useAttachmentContext();

  const iconSize: IconSize = variant === "inline" ? "xs" : "md";

  const renderIcon = (IconGlyph: typeof ImageIcon) => (
    <Icon icon={IconGlyph} size={iconSize} tone="muted" />
  );

  const renderContent = () => {
    if (loading) {
      return <Spinner aria-label="Uploading" />;
    }

    if (invalid) {
      return <Icon icon={CircleAlertIcon} label="Upload failed" size={iconSize} tone="error" />;
    }

    if (mediaCategory === "image" && data.type === "file" && data.url) {
      return renderAttachmentImage(data.url, data.filename, variant === "grid");
    }

    if (mediaCategory === "video" && data.type === "file" && data.url) {
      return <video className="size-full object-cover" muted src={data.url} />;
    }

    return fallbackIcon ?? renderIcon(mediaCategoryIcons[mediaCategory]);
  };

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden",
        variant === "grid" && "size-full bg-muted",
        // Inline, the preview is the chip's icon, sized by the chip's
        // `glyph-lg` and `--py` in from its 8px corner: 8 − py.
        variant === "inline" && "rounded-[calc(var(--radius-md)-var(--py))] bg-background",
        // Concentric inside the list card: its 18px corner less the band's py.
        variant === "list" && "size-10 rounded-[calc(var(--radius-2xl)-var(--py))] bg-muted",
        className
      )}
      data-optical-icon={variant === "inline" ? "" : undefined}
      data-slot="attachment-preview"
      {...props}
    >
      {renderContent()}
    </div>
  );
};

export type AttachmentInfoProps = HTMLAttributes<HTMLDivElement> & {
  showMediaType?: boolean;
};

export const AttachmentInfo = ({
  showMediaType = false,
  className,
  ...props
}: AttachmentInfoProps) => {
  const { data, variant } = useAttachmentContext();
  const label = getAttachmentLabel(data);

  if (variant === "grid") {
    return null;
  }

  return (
    <div className={cn("min-w-0 flex-1", className)} {...props}>
      <span className="block truncate type-small">{label}</span>
      {showMediaType && data.mediaType && (
        <span className="block truncate type-small text-muted-foreground">
          {data.mediaType}
        </span>
      )}
    </div>
  );
};

export type AttachmentRemoveProps = ComponentProps<typeof Button> & {
  label?: string;
};

// Inline, the remove control is the chip's trailing icon: a 20px glyph box
// placed by the chip's optical rule (reel 02: the same space on every side as
// the preview opposite it), its hit area stretched to 40px by `hit-area`.
// It is the `link` Button, the one variant with no optical box of its own, so
// the chip's rule sizes it; only its colour and the hit area are set here.
const inlineRemoveClass =
  "cursor-pointer overflow-visible rounded-[calc(var(--radius-md)-var(--py))] text-muted-foreground no-underline transition-colors duration-fast ease-enter hit-area [--hit-block:--spacing(2.5)] [--hit-inline:--spacing(2.5)] hover:bg-accent hover:text-foreground";

// After a removal the control that was focused is gone, so focus would fall to
// the page. It moves to the next attachment's remove control (or the previous
// one), and when none is left, to the message field of the form around it.
const focusAfterRemove = (from: HTMLElement | null) => {
  const item = from?.closest<HTMLElement>('[data-slot="attachment"]');
  const list = item?.closest<HTMLElement>('[data-slot="attachments"]');
  if (!(item && list)) {
    return;
  }
  const items = [...list.querySelectorAll<HTMLElement>('[data-slot="attachment"]')];
  const index = items.indexOf(item);
  const neighbour = items[index + 1] ?? items[index - 1];
  const form = list.closest("form");
  requestAnimationFrame(() => {
    const target =
      (neighbour?.isConnected &&
        neighbour.querySelector<HTMLElement>('[data-slot="attachment-remove"]')) ||
      form?.querySelector<HTMLElement>("textarea, [data-slot=input-group-control]");
    target?.focus();
  });
};

export const AttachmentRemove = ({
  label,
  className,
  children,
  size,
  variant: buttonVariant,
  emphasis,
  asChild,
  loading,
  ...props
}: AttachmentRemoveProps) => {
  const { data, onRemove, variant } = useAttachmentContext();
  const triggerRef = useRef<HTMLButtonElement>(null);
  // Named by what it removes, so a row of remove buttons is not a row of
  // identical "Remove"s to a screen reader.
  const name = label ?? `Remove ${getAttachmentLabel(data)}`;

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
  }, []);

  const handleConfirm = useCallback(() => {
    const trigger = triggerRef.current;
    onRemove?.();
    focusAfterRemove(trigger);
  }, [onRemove]);

  if (!onRemove) {
    return null;
  }

  const glyph = children ?? (
    <Icon icon={XIcon} size={variant === "list" ? "md" : "sm"} />
  );

  // Vendored change: removing asks first, through AlertDialogConfirm, and the
  // control is always visible: a destructive action is never hidden behind
  // hover (upstream faded it in on hover only).
  return (
    <AlertDialogConfirm
      action="Remove"
      description={getAttachmentLabel(data)}
      onConfirm={handleConfirm}
      title="Remove this attachment?"
    >
      {variant === "inline" ? (
        <Button
          aria-label={name}
          className={cn(inlineRemoveClass, className)}
          data-optical-icon=""
          data-slot="attachment-remove"
          ref={triggerRef}
          onClick={handleClick}
          type="button"
          variant="link"
          {...props}
        >
          {glyph}
        </Button>
      ) : (
        <Button
          aria-label={name}
          asChild={asChild}
          className={cn(
            // A 22px circle 4 in from the tile's 14px corner: its 11px radius
            // is within a pixel of the concentric 14 − 4 = 10, so it stays a pill.
            variant === "grid" && "absolute end-1 top-1 shadow-sm",
            className
          )}
          data-slot="attachment-remove"
          ref={triggerRef}
          emphasis={emphasis}
          loading={loading}
          onClick={handleClick}
          size={size ?? (variant === "grid" ? "icon-xs" : "icon-sm")}
          type="button"
          variant={buttonVariant ?? (variant === "grid" ? "secondary" : "ghost")}
          {...props}
        >
          {glyph}
        </Button>
      )}
    </AlertDialogConfirm>
  );
};

export type AttachmentHoverCardProps = ComponentProps<typeof HoverCard>;

export const AttachmentHoverCard = ({
  openDelay = 0,
  closeDelay = 0,
  ...props
}: AttachmentHoverCardProps) => (
  <HoverCard closeDelay={closeDelay} openDelay={openDelay} {...props} />
);

export type AttachmentHoverCardTriggerProps = ComponentProps<
  typeof HoverCardTrigger
>;

export const AttachmentHoverCardTrigger = (
  props: AttachmentHoverCardTriggerProps
) => <HoverCardTrigger {...props} />;

export type AttachmentHoverCardContentProps = ComponentProps<
  typeof HoverCardContent
>;

export const AttachmentHoverCardContent = ({
  align = "start",
  className,
  ...props
}: AttachmentHoverCardContentProps) => (
  <HoverCardContent
    align={align}
    // A media preview: 8 in from the panel's own 14px corner, so what it
    // shows (an Image, a CodeBlock) takes 14 − 8 = 6 through `--inner-r`.
    className={cn("w-auto p-2 [--inner-r:calc(var(--radius-xl)-var(--spacing)*2)]", className)}
    {...props}
  />
);

export type AttachmentEmptyProps = HTMLAttributes<HTMLDivElement>;

export const AttachmentEmpty = ({
  className,
  children,
  ...props
}: AttachmentEmptyProps) => (
  <div
    className={cn(
      "flex items-center justify-center p-4 type-small text-muted-foreground",
      className
    )}
    data-slot="attachment-empty"
    {...props}
  >
    {children ?? "No attachments"}
  </div>
);
