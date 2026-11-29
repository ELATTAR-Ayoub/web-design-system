"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

import { useTokenValue } from "@/components/ds/token-swatch";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

/* The motion page's only client parts. The page itself is a server component;
   each section's animated stages sit inside one `Replayable`, which remounts
   them on Replay so their CSS animations run again from the start. */

export function Replayable({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [run, setRun] = useState(0);
  return (
    <div className={className}>
      {/* `contents`: the stages stay items of the caller's own layout. */}
      <div key={run} className="contents">
        {children}
      </div>
      <Button variant="secondary" size="sm" onClick={() => setRun((n) => n + 1)} className="self-start">
        <Icon icon={RotateCcw} size="sm" tone="inherit" />
        Replay
      </Button>
    </div>
  );
}

function points(curve: string | null): number[] | null {
  if (!curve) return null;
  const m = /cubic-bezier\(([^)]+)\)/.exec(curve);
  if (!m) return null;
  const parts = m[1].split(",").map((n) => Number(n.trim()));
  return parts.length === 4 && parts.every(Number.isFinite) ? parts : null;
}

/** The curve the browser resolved for `token`, drawn on a 100×100 square. */
export function CurveGraph({ token }: { token: string }) {
  const pts = points(useTokenValue(token));
  const d = pts
    ? `M 0 100 C ${pts[0] * 100} ${100 - pts[1] * 100} ${pts[2] * 100} ${100 - pts[3] * 100} 100 0`
    : undefined;
  return (
    <svg viewBox="-6 -6 112 112" className="h-32 w-full" role="img" aria-label={`Curve ${token}`}>
      <rect x="0" y="0" width="100" height="100" rx="6" fill="var(--background)" />
      <path d={d} fill="none" stroke="var(--color-action-ink)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** The travelling thumb: it starts on the first segment and moves to the
 *  second one frame after it mounts, so every replay shows the travel. */
export function ToggleSlideDemo() {
  const [moved, setMoved] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMoved(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <span className="segmented-track relative inline-flex bg-background">
      <span
        aria-hidden
        className="toggle-slide segmented-thumb absolute inset-y-0.75 start-0.75 w-16 bg-muted shadow-sm"
        // `toggle-slide` transitions `transform`, so the travel is written as one.
        style={{ transform: moved ? "translateX(100%)" : undefined }}
      />
      {["All", "Ranked"].map((label) => (
        <span
          key={label}
          className="type-nav segmented-thumb relative z-10 grid h-7 w-16 place-items-center text-foreground"
        >
          {label}
        </span>
      ))}
    </span>
  );
}
