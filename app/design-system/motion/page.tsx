import { Badge } from "@/components/ui/badge";

import {
  Code,
  DoDont,
  DsPageHeader,
  DsSection,
  Meta,
  PageFootNav,
  StateCell,
  StateGrid,
} from "@/components/ds/kit";
import { TokenValue } from "@/components/ds/token-swatch";
import { cn } from "@/lib/utils";

import { CurveGraph, Replayable, ToggleSlideDemo } from "./motion-demos";
import { DOC_TILE } from "@/components/docs/layout/tile";

const DURATIONS = [
  { name: "--duration-fast", cls: "duration-fast", ms: "240", use: "Hover colour: a fill or a text grey changing under the pointer." },
  { name: "--duration-normal", cls: "duration-normal", ms: "420", use: "State: open, select, toggle, a chevron turning." },
  { name: "--duration-slow", cls: "duration-slow", ms: "700", use: "Data: a bar, a count, a panel, a travelling thumb." },
  { name: "--duration-display", cls: "duration-display", ms: "1100", use: "Entrance: the first paint of a figure, a meter filling." },
];

const EASINGS = [
  { name: "--ease-enter", cls: "ease-enter", label: "The one ease-out", use: "Everything that arrives or changes. Fast start, long settle, no overshoot." },
  { name: "--ease-move", cls: "ease-move", label: "Ease-in-out, for travel", use: "Things that travel or loop: a wire's energy, a live dot, a skeleton." },
];

/* A server page: the stages are static markup, and `Replayable` (the one
   client wrapper per section) remounts them so their animations run again. */

type Named = { name: string; use: string; stage: React.ReactNode };

const Bar = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <span className={cn("block h-2.5 rounded-full bg-action-ink", className)} style={style} />
);

const NAMED: Named[] = [
  {
    name: "anim-enter",
    use: "A row or a part rises 14px and fades in, staggered by --enter-stage.",
    stage: (
      <div className="flex w-full flex-col gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="anim-enter block h-5 rounded-md bg-background"
            style={{ "--enter-stage": i * 2 } as React.CSSProperties}
          />
        ))}
      </div>
    ),
  },
  {
    name: "anim-change",
    use: "A node or a chip arriving into a figure: a small scale and a fade.",
    stage: <Badge variant="action" className="anim-change">Rank 1</Badge>,
  },
  {
    name: "anim-grow-x",
    use: "A bar or a meter fills from the left on first paint.",
    stage: (
      <span className="block h-2.5 w-full overflow-hidden rounded-full bg-background">
        <Bar className="anim-grow-x w-3/4" />
      </span>
    ),
  },
  {
    name: "anim-open · anim-close",
    use: "Overlays rise 8px into place and fade out. No overshoot.",
    stage: (
      <span className="anim-open flex flex-col gap-1 rounded-xl bg-popover p-2 shadow-lg">
        <span className="type-small optical optical-sm rounded-md bg-accent text-foreground">Open the run</span>
        <span className="type-small optical optical-sm text-muted-foreground">Copy the link</span>
      </span>
    ),
  },
  {
    name: "anim-expand · anim-collapse",
    use: "A disclosure animates its height from the measured content.",
    stage: <span className="type-small text-muted-foreground">On every accordion and details panel</span>,
  },
  {
    name: "toggle-slide",
    use: "The travelling thumb: a segmented control, a tab, the on-this-page indicator.",
    stage: <ToggleSlideDemo />,
  },
  {
    name: "anim-pulse",
    use: "A live or checking dot. Opacity only, so it keeps its owner's hue.",
    stage: <span className="anim-pulse block size-2 rounded-full bg-success" />,
  },
  {
    name: "anim-breathe",
    use: "The ring around a changed node grows a soft halo and settles.",
    stage: <span className="anim-breathe type-nav optical optical-lg rounded-2xl bg-background text-foreground">Ranking</span>,
  },
  {
    name: "anim-flow",
    use: "Energy travelling down a wire. Gone under reduced motion.",
    stage: (
      <span className="relative block h-16 w-0.5 overflow-hidden rounded-full bg-chart-track">
        <span className="anim-flow absolute inset-x-0 top-0 block h-6 rounded-full bg-action-ink" />
      </span>
    ),
  },
  {
    name: "anim-spin",
    use: "A spinner. Linear, because an eased spin reads as a stutter.",
    stage: <span className="anim-spin block size-5 rounded-full border-2 border-chart-track border-t-action-ink" />,
  },
  {
    name: "anim-caret",
    use: "A typing caret. A mark, not a movement: it stays on under reduced motion.",
    stage: (
      <span className="type-body text-foreground">
        Rated by the LLM<span className="anim-caret ms-0.5 inline-block h-5 w-0.5 translate-y-1 bg-foreground" />
      </span>
    ),
  },
  {
    name: "anim-shimmer",
    use: "A skeleton's sweep, on a muted fill only. Never on a surface that carries content.",
    stage: <span className="anim-shimmer block h-5 w-full rounded-md" />,
  },
];

export default function MotionPage() {
  return (
    <>
      <DsPageHeader
        eyebrow="Foundations"
        title="Motion"
        blurb="Slow, smooth motion. 240 for a hover colour, 420 for state, 700 for data, 1100 for an entrance, on one ease-out curve. Off when the reader asks for reduced motion."
        meta={[
          { k: "Durations", v: "240 · 420 · 700 · 1100" },
          { k: "Curves", v: "ease-enter · ease-move" },
          { k: "Overshoot", v: "None" },
        ]}
      />

      <DsSection
        id="durations"
        toc="Durations"
        title="Four durations, each with one job"
        description="Every bar sweeps the same distance on its own token, so the difference is the speed alone."
      >
        <Replayable className="flex flex-col gap-2">
          {DURATIONS.map((d) => (
            <div key={d.name} className="flex flex-col gap-3 rounded-xl bg-muted px-4.5 py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="type-nav text-foreground">
                  {d.cls} <span className="text-muted-foreground">· {d.ms}ms</span>
                </span>
                <TokenValue token={d.name} />
              </div>
              <span className="block h-2.5 overflow-hidden rounded-full bg-background">
                <span
                  className="block h-full rounded-full bg-action-ink"
                  style={{
                    // allow-dynamic-motion: the token name is interpolated; the browser resolves the value.
                    animation: `ds-sweep var(${d.name}) var(--ease-enter) both`,
                  }}
                />
              </span>
              <p className="type-small text-muted-foreground">{d.use}</p>
            </div>
          ))}
        </Replayable>
      </DsSection>

      <DsSection
        id="easing"
        toc="Easing"
        title="One curve for arriving, one for travelling"
        description="Each graph is drawn from the curve the browser resolved. Nothing overshoots, squashes or bounces."
      >
        <Replayable className="flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            {EASINGS.map((e) => (
              <div key={e.name} className={DOC_TILE}>
                <span className="type-nav text-foreground">
                  {e.cls} <span className="text-muted-foreground">· {e.label}</span>
                </span>
                <CurveGraph token={e.name} />
                <span className="block h-6 rounded-full bg-background">
                  <span
                    className="block size-6 rounded-full bg-action-ink"
                    style={{
                      // allow-dynamic-motion: the token name is interpolated; the browser resolves the value.
                      animation: `ds-travel var(--duration-display) var(${e.name}) both`,
                    }}
                  />
                </span>
                <TokenValue token={e.name} />
                <p className="type-small text-muted-foreground">{e.use}</p>
              </div>
            ))}
          </div>
        </Replayable>
      </DsSection>

      <DsSection
        id="named"
        toc="Named animations"
        title="Every animation is one of these"
        description={
          <>
            They live in <Code>styles/motion.css</Code>. Use one; do not write a new keyframe.
          </>
        }
      >
        <Replayable className="flex flex-col gap-3">
          <StateGrid cols={2}>
            {NAMED.map((item) => (
              <StateCell key={item.name} label={item.name} note={item.use} className="overflow-hidden">
                {item.stage}
              </StateCell>
            ))}
          </StateGrid>
        </Replayable>
      </DsSection>

      <DsSection
        id="click"
        toc="The click feel"
        title="A control rises 1px on hover and never shrinks on press"
        description="press carries one transition for everything clickable: colour at the hover step, movement at the state step."
      >
        <Meta
          items={[
            { k: "press", v: "Transform, filter and shadow at 420; background, border and colour at 240. The primary button darkens and rises 1px on hover." },
            { k: "press-grow", v: "press, plus padding and gap, for a control that changes shape with its state." },
            { k: "swap-roll", v: "Two-state icon swap: the outgoing glyph rolls out as the incoming rolls in." },
          ]}
        />
      </DsSection>

      <DsSection
        id="reduced"
        toc="Reduced motion"
        title="Reduced motion turns movement off and keeps the marks"
        description="Under prefers-reduced-motion every animation and transition collapses to an instant."
      >
        <Meta
          items={[
            { k: "Entrances", v: "anim-enter, anim-change and anim-grow-x show their end state at once." },
            { k: "The caret", v: "Stays on, without blinking. It is a mark, not a movement." },
            { k: "A changed node", v: "Keeps its accent ring, without the halo." },
            { k: "Energy on a wire", v: "Removed. It is decoration." },
          ]}
        />
      </DsSection>

      <DsSection id="rules" toc="Do and don't" title="Slow and smooth">
        <DoDont
          dos={[
            "Use a named animation and a duration token.",
            "Use ease-enter for anything that arrives or changes.",
            "Use ease-move for anything that travels or loops.",
          ]}
          donts={[
            "Overshoot, squash or bounce.",
            "Shrink a control on press.",
            "Put a glow or a shimmer on a surface that carries content.",
          ]}
        />
      </DsSection>

      <PageFootNav groupId="foundations" slug="motion" />
    </>
  );
}
