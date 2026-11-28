"use client";

import { useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

type Rgba = { r: number; g: number; b: number; a: number };

function resolve(value: string): Rgba | null {
  if (typeof document === "undefined") return null;
  const probe = document.createElement("div");
  probe.style.color = value;
  probe.style.display = "none";
  document.body.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();
  const m = computed.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  const [r, g, b, a = 1] = parts;
  return { r, g, b, a };
}

function composite(fg: Rgba, bg: Rgba): Rgba {
  return {
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1,
  };
}

function luminance({ r, g, b }: Rgba): number {
  const f = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(fg: Rgba, bg: Rgba): number {
  const a = luminance(fg.a < 1 ? composite(fg, bg) : fg);
  const b = luminance(bg);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

const valueCache = new Map<string, string | null>();
const ratioCache = new Map<string, number | null>();

const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

function subscribe(onChange: () => void) {
  listeners.add(onChange);

  if (!observer) {
    observer = new MutationObserver(() => {
      valueCache.clear();
      ratioCache.clear();
      for (const l of listeners) l();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
  }

  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0) {
      observer?.disconnect();
      observer = null;
    }
  };
}

function readValue(token: string): string | null {
  if (!valueCache.has(token)) {
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue(token)
      .trim();
    valueCache.set(token, raw || null);
  }
  return valueCache.get(token) ?? null;
}

function readRatio(token: string, against: string): number | null {
  const key = `${token}|${against}`;
  if (!ratioCache.has(key)) {
    const cs = getComputedStyle(document.documentElement);
    const fg = resolve(cs.getPropertyValue(token).trim());
    const bg = resolve(cs.getPropertyValue(against).trim());
    ratioCache.set(key, fg && bg ? contrast(fg, bg) : null);
  }
  return ratioCache.get(key) ?? null;
}

export function useTokenValue(token: string) {
  return useSyncExternalStore(
    subscribe,
    () => readValue(token),
    () => null,
  );
}

export function useContrast(token: string, against = "--background") {
  return useSyncExternalStore(
    subscribe,
    () => readRatio(token, against),
    () => null,
  );
}

export function SpacingStep({
  steps,
  className,
}: {
  steps: number;
  className?: string;
}) {
  const base = useTokenValue("--spacing");
  const px = base ? Number.parseFloat(base) * 16 * steps : null;
  return (
    <span className={cn("type-number-sm text-foreground", className)}>
      {px === null || Number.isNaN(px) ? "" : `${px}px`}
    </span>
  );
}

/** A token's value as the browser resolves it, in the current theme. */
export function TokenValue({
  token,
  className,
}: {
  token: string;
  className?: string;
}) {
  const value = useTokenValue(token);
  return <span className={cn("type-xsmall text-muted-foreground", className)}>{value ?? ""}</span>;
}

/** Contrast of a text token on a surface token, measured in the current theme. */
export function ContrastBadge({
  token,
  against = "--background",
  className,
}: {
  token: string;
  against?: string;
  className?: string;
}) {
  const ratio = useContrast(token, against);
  if (ratio === null) return <span className={cn("type-small text-muted-foreground", className)} />;

  const verdict =
    ratio >= 7
      ? { label: "AAA", tone: "text-success-ink" }
      : ratio >= 4.5
        ? { label: "AA", tone: "text-success-ink" }
        : ratio >= 3
          ? { label: "Large text and graphics only", tone: "text-warning-ink" }
          : { label: "Fails", tone: "text-destructive-ink" };

  return (
    <span className={cn("type-small tabular text-muted-foreground", className)}>
      <span className="type-nav text-foreground">{ratio.toFixed(1)}:1</span>{" "}
      <span className={verdict.tone}>{verdict.label}</span>
    </span>
  );
}

/** The lightness of a neutral step, read from the live value. */
function Lightness({ token }: { token: string }) {
  const value = useTokenValue(token);
  const l = value ? /oklch\(\s*([\d.]+)/.exec(value)?.[1] : null;
  return <span className="type-xsmall text-muted-foreground">{l ? `L ${l}` : ""}</span>;
}

export const NEUTRAL_STEPS = [
  { step: "50", token: "--neutral-50" },
  { step: "100", token: "--neutral-100" },
  { step: "200", token: "--neutral-200" },
  { step: "300", token: "--neutral-300" },
  { step: "400", token: "--neutral-400" },
  { step: "500", token: "--neutral-500" },
  { step: "600", token: "--neutral-600" },
  { step: "700", token: "--neutral-700" },
  { step: "800", token: "--neutral-800" },
  { step: "900", token: "--neutral-900" },
  { step: "950", token: "--neutral-950" },
] as const;

/** The shadcn neutral scale, 50 to 950: eleven swatches, each labelled with its
 *  step and the lightness the stylesheet gives it. */
export function NeutralRamp() {
  return (
    <div className="grid grid-cols-6 gap-1 sm:grid-cols-11">
      {NEUTRAL_STEPS.map(({ step, token }) => (
        <div key={step} className="flex min-w-0 flex-col gap-1">
          <i
            className="block h-16 rounded-sm ring-1 ring-foreground/10 ring-inset"
            style={{ background: `var(${token})` }}
          />
          <span className="type-nav text-foreground">{step}</span>
          <Lightness token={token} />
        </div>
      ))}
    </div>
  );
}

/** A small square painted with a token, resolved inside one theme block. */
export function ThemeSwatch({
  token,
  theme,
  label,
}: {
  token: string;
  theme: "light" | "dark";
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className={cn(theme, "inline-flex")}>
        <i
          className="block size-4 rounded-sm ring-1 ring-foreground/20 ring-inset"
          style={{ background: `var(${token})` }}
        />
      </span>
      <span className="type-xsmall text-foreground">{label}</span>
    </span>
  );
}
