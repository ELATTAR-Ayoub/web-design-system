import { CheckIcon, CopyIcon, XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";

// The landed glyph settles once the roll has carried it in.
const LANDING_DELAY: React.CSSProperties = { animationDelay: "var(--duration-fast)" };

export function IconSwap({
  active,
  icons,
  className,
}: {
  active: string;
  icons: Record<string, React.ReactNode>;
  className?: string;
}) {
  const keys = Object.keys(icons);
  const activeIdx = Math.max(0, keys.indexOf(active));

  return (
    // An optical icon: inside any `optical` box it takes the glyph slot and
    // inset, sized from the box's `--icon-size`, so no wrapper is needed.
    <span
      data-optical-icon
      className={cn(
        "relative inline-grid size-(--icon-size) shrink-0 place-items-center overflow-hidden",
        className,
      )}
    >
      {keys.map((key, i) => {
        const offset = i - activeIdx;
        const isActive = offset === 0;
        return (
          <span
            key={key}
            aria-hidden={!isActive}
            className={cn(
              "col-start-1 row-start-1 inline-flex items-center justify-center swap-roll",
              isActive ? "opacity-100" : "opacity-0",
            )}
            style={{ "--swap-offset": offset } as React.CSSProperties}
          >
            <span
              key={isActive ? `landed-${activeIdx}` : "waiting"}
              className={cn("inline-flex", isActive && "anim-change")}
              style={isActive ? LANDING_DELAY : undefined}
            >
              {icons[key]}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** `useCopyToClipboard().status` (hooks/use-copy-to-clipboard.ts), spelled
 *  here so the glyph needs no hook to install. */
export type CopyStatus = "idle" | "copied" | "failed";

// The glyph box each copy size takes, so the swap is exactly its glyph's size.
const COPY_GLYPH = { xs: "glyph-xs", sm: "glyph-sm", md: "glyph-md" } as const;

/** The default tones: the -ink end of the state hues, for a light ground. */
const COPY_TONES: Record<Exclude<CopyStatus, "idle">, string> = {
  copied: "text-success-ink",
  failed: "text-destructive-ink",
};

/** The tones for a copy button on the ink surface (code, terminal). */
export const INK_COPY_TONES: Record<Exclude<CopyStatus, "idle">, string> = {
  copied: "text-ink-success",
  failed: "text-ink-signal",
};

/**
 * The one copy glyph: copy at rest, a check once copied, a cross when the
 * clipboard refused. Pair it with `useCopyToClipboard().status`; it is an
 * optical icon, so a Button around it stays square.
 */
export function CopyStatusIcon({
  status,
  size = "sm",
  tones = COPY_TONES,
  className,
}: {
  status: CopyStatus;
  size?: keyof typeof COPY_GLYPH;
  /** The copied and failed colours; idle inherits the button's. */
  tones?: Partial<Record<Exclude<CopyStatus, "idle">, string>>;
  className?: string;
}) {
  return (
    <IconSwap
      active={status}
      className={cn(COPY_GLYPH[size], className)}
      icons={{
        idle: <Icon icon={CopyIcon} size={size} />,
        copied: <Icon icon={CheckIcon} size={size} className={tones.copied} />,
        failed: <Icon icon={XIcon} size={size} className={tones.failed} />,
      }}
    />
  );
}
