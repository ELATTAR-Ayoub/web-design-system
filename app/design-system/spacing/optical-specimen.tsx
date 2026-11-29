"use client";

import * as React from "react";
import { ArrowRightIcon, BellIcon, InfoIcon, PlusIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/* The optical-spacing specimen, in the reels' order (DS Information, reels
   02, 05, 08): the hand-padded pill, its measurements, then the real
   components with theirs. Every number on this page is read from the
   rendered box, not typed: change a token and the read-outs follow. */

type Reading = { top: number; side: number; text: number | null; box: string };

const round = (n: number) => Math.round(n * 2) / 2;

/** Reads the first icon of the control in `host`: how far it sits from the
 *  top, from the nearer inline edge, and from the text beside it. */
function read(host: HTMLElement): Reading | null {
  const control = host.firstElementChild as HTMLElement | null;
  if (!control) return null;
  const icon = control.querySelector<Element>(":scope > svg, :scope > [data-optical-icon]");
  if (!icon) return null;
  const box = control.getBoundingClientRect();
  const glyph = icon.getBoundingClientRect();

  // The text beside the icon: a wrapped label, or a bare text node.
  let text: DOMRect | null = null;
  for (const node of Array.from(control.childNodes)) {
    if (node === icon) continue;
    if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
      const range = document.createRange();
      range.selectNodeContents(node);
      text = range.getBoundingClientRect();
      break;
    }
    if (node instanceof HTMLElement && node.textContent?.trim() && !node.classList.contains("sr-only")) {
      text = node.getBoundingClientRect();
      break;
    }
  }

  const leading = glyph.left - box.left < box.right - glyph.right;
  const side = leading ? glyph.left - box.left : box.right - glyph.right;
  const gap = text ? (leading ? text.left - glyph.right : glyph.left - text.right) : null;

  return {
    top: round(glyph.top - box.top),
    side: round(side),
    text: gap === null ? null : round(gap),
    box: `${round(box.width)}×${round(box.height)}`,
  };
}

function Measured({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [reading, setReading] = React.useState<Reading | null>(null);

  React.useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const update = () => setReading(read(host));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(host);
    void document.fonts?.ready.then(update);
    return () => observer.disconnect();
  }, []);

  const even =
    reading !== null &&
    Math.abs(reading.top - reading.side) <= 0.5 &&
    (reading.text === null || Math.abs(reading.text - reading.top) <= 0.5);

  return (
    <div className={cn("flex min-w-0 flex-col items-start gap-2", className)}>
      <div ref={ref} className="flex min-w-0 max-w-full">
        {children}
      </div>
      <p className="type-xsmall tabular text-muted-foreground" aria-live="off">
        {reading ? (
          <>
            top {reading.top} · side {reading.side}
            {reading.text !== null && <> · text {reading.text}</>} · {reading.box}{" "}
            <span className={even ? "text-success-ink" : "text-destructive-ink"}>
              {even ? "even" : "uneven"}
            </span>
          </>
        ) : (
          "measuring…"
        )}
      </p>
    </div>
  );
}

const EQUATIONS = [
  { k: "Inline padding", v: "px = py + (1lh − 1cap) / 2. The text already carries half-leading above and below its capitals, so the side gets it back." },
  { k: "Icon inset", v: "inset = py + (1lh − icon) / 2, from the top, the side and the text alike. An icon alone comes out square." },
  { k: "Pill end", v: "end = px + r(1 − π/4), r = py + lh / 2. The round cap takes that much area from the text end." },
];

/** Broken → measured → fixed, then every shape at three sizes. */
export function OpticalSpecimen() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-xl bg-muted p-5">
          <p className="type-label text-muted-foreground">Broken · hand padding</p>
          <Measured>
            {/* What the reels start from: px-4 py-2, gap-2, a 999px radius. */}
            <span className="type-cta inline-flex items-center gap-2 rounded-full bg-action px-4 py-2 text-action-foreground">
              <Icon icon={BellIcon} size="md" />
              <span>Notify me</span>
            </span>
          </Measured>
          <p className="type-small text-muted-foreground">
            The icon sits 16 from the side and 10 from the top, off the cap&rsquo;s centre, and the text end looks cramped.
          </p>
        </div>
        <div className="flex flex-col gap-4 rounded-xl bg-muted p-5">
          <p className="type-label text-muted-foreground">Fixed · optical</p>
          <Measured>
            <Button>
              <Icon icon={BellIcon} size="md" />
              Notify me
            </Button>
          </Measured>
          <p className="type-small text-muted-foreground">
            One input, the block padding. The icon is concentric with the cap: the same space above it, beside it and before the text.
          </p>
        </div>
      </div>

      <dl className="grid gap-2">
        {EQUATIONS.map((e) => (
          <div key={e.k} className="grid gap-1 rounded-lg bg-muted p-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
            <dt className="type-nav text-foreground">{e.k}</dt>
            <dd className="type-small text-muted-foreground">{e.v}</dd>
          </div>
        ))}
      </dl>

      {/* Open columns, not filled panels: a callout nested 20px inside a
          14px panel corner could only be concentric at radius 0, so the
          alerts sit on the page ground with their own corner. */}
      <div className="grid gap-x-6 gap-y-10 lg:grid-cols-3">
        {SIZES.map((size) => (
          <div key={size.label} className="flex min-w-0 flex-col gap-5">
            <p className="type-label text-muted-foreground">{size.label}</p>
            <Measured>
              <Button size={size.button}>
                <Icon icon={PlusIcon} size="md" />
                New pack
              </Button>
            </Measured>
            <Measured>
              <Button size={size.button} variant="secondary">
                Continue
                <Icon icon={ArrowRightIcon} size="md" />
              </Button>
            </Measured>
            <Measured>
              <Button size={size.icon} variant="outline" aria-label="Notifications">
                <Icon icon={BellIcon} size="md" />
              </Button>
            </Measured>
            <Measured>
              <Badge variant="success" size={size.badge}>
                <Icon icon={BellIcon} size="xs" />
                Live
              </Badge>
            </Measured>
            <Measured className="items-stretch">
              <Alert size={size.alert}>
                <Icon icon={InfoIcon} size="md" />
                <AlertTitle>Drops open at noon</AlertTitle>
                <AlertDescription>The bell sits on the title&rsquo;s first line, however far this wraps.</AlertDescription>
              </Alert>
            </Measured>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Each component's own size prop, never an optical class through className:
   the heights stay on the ladder (badge 22 · 22 · 28, alert 32 · 32 · 44). */
const SIZES = [
  { label: "Small · 28", button: "xs", icon: "icon-xs", badge: "default", alert: "sm" },
  { label: "Medium · 32", button: "sm", icon: "icon-sm", badge: "default", alert: "sm" },
  { label: "Large · 40", button: "default", icon: "icon", badge: "lg", alert: "default" },
] as const;
