import { Meta, Note } from "@/components/ds/kit";
import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import { ReplayGridSpecimen } from "./replay-grid-specimen";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "keyframes",
  omitted: {
    api: "A @keyframes block is a CSS timeline, never applied to an element directly and never exported as a component, hook or prop — its only interface is the anim-* (or component-specific) utility that spends it, and those are catalogued in Classes above.",
    states: "A keyframes timeline is not a component with interaction or async states of its own — it is motion an anim-* utility triggers on mount, a state change, or an interval, and the state that triggers it belongs to that utility's caller, documented there.",
    keyboard: "No keyframes timeline binds a key or intercepts focus — motion here is triggered by mount, a state prop, or an interval on the consuming component, never by a keypress of its own.",
    responsive: "Every timeline plays at the same curve regardless of viewport — none is written with a breakpoint or container query, and 200% zoom, RTL or a narrow width change nothing about how a keyframe runs; only the element it decorates has a Responsive story of its own.",
  },
  sections: [
    {
      kind: "effect",
      id: "preview",
      title: "Effect",
      description:
        "The fourteen names in the vocabulary — the eleven system keyframes, each through its anim-* utility, plus the three transitions. Each played once on mount or on its own state change; press Replay to run it again.",
      appliedAs: "anim-enter · anim-exit · anim-open · anim-close · anim-expand · anim-change · anim-spin · anim-shimmer · anim-progress-indeterminate · anim-pulse · anim-caret · press · toggle-slide · swap-roll",
      render: <ReplayGridSpecimen />,
      source: `function ReplayTile({ className, label }: { className: string; label: string }) {
  const [run, setRun] = useState(0);

  return (
    <div className="flex flex-col items-center gap-2">
      <div key={run} className={\`\${className} rounded-lg bg-muted\`}>
        {label}
      </div>
      <Button variant="outline" size="sm" onClick={() => setRun((current) => current + 1)}>
        Replay
      </Button>
    </div>
  );
}

<div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
  <ReplayTile className="anim-enter" label="enter" />
  {/* …one tile per name in the vocabulary — see replay-grid-specimen.tsx */}
</div>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "Never reference a @keyframes name directly in a component — reach it through the anim-* (or named effect) utility that already spends it, so duration and easing stay on the shared scale.",
      language: "tsx",
      code: `// Right — through the utility, which already carries --duration-normal and --ease-enter
<div className="anim-open">…</div>

// Wrong — a hand-written animation shorthand bypasses the duration and easing scale entirely
<div style={{ animation: "ds-open var(--duration-normal) var(--ease-enter)" }}>…</div>`,
    },
    {
      kind: "disclosure",
      id: "classes",
      title: "Classes",
      description:
        "The fourteen names in the vocabulary — eleven system keyframes, each reached through its anim-* utility, plus the three transitions.",
      blocks: [
        {
          label: "Entrance and exit",
          body: (
            <Meta
              items={[
                {
                  k: "ds-enter → anim-enter",
                  v: "Opacity 0→1 plus a translateY rise, parameterised (--enter-y, default 14px) so a scrim can zero the travel, and staggered by --enter-stage ticks for a row in a list. Ten per-purpose arrivals merged into this one parameterised timeline on 2026-09-22.",
                },
                {
                  k: "ds-exit → anim-exit",
                  v: "The paired departure: opacity out with a sideways drift (--exit-x, default 12px) and scale 0.98 — three per-purpose exits merged into this one on 2026-09-22. EXIT in the vanishing-keyframe ledger.",
                },
                { k: "ds-open → anim-open", v: "Fade in rising 8px from scale 0.98, no overshoot — every overlay's entrance (dialogs, popovers, menus)." },
                { k: "ds-close → anim-close", v: "The exit: fades out dropping 6px to scale 0.98, on --duration-fast so it leaves faster than it arrived. EXIT in the ledger." },
              ]}
            />
          ),
        },
        {
          label: "State change, disclosure and progress",
          body: (
            <Meta
              items={[
                {
                  k: "ds-change → anim-change",
                  v: "The pop: fade in from scale 0.96. Four per-purpose reward timelines merged into this one on 2026-09-22 — IconSwap's landed icon, the checkbox tick, its indeterminate dash and the radio dot all replay this one shared keyframe now.",
                },
                { k: "ds-expand → anim-expand", v: "Height 0 to --unfold-h with a fade, no overshoot, filled backwards only so content added after opening is never cut off — Collapsible / Accordion content opening." },
                { k: "ds-expand → anim-collapse", v: "The reverse, held at height 0 (both fill mode) so the panel does not flash open before unmounting. Unchanged. EXIT in the ledger." },
                { k: "ds-spin → anim-spin", v: "A plain 360° rotation, linear — the loading spinner. Unchanged." },
                { k: "ds-shimmer → anim-shimmer, anim-shimmer-text", v: "The loading sweep. Renamed on 2026-09-22." },
                { k: "ds-progress-indeterminate → anim-progress-indeterminate", v: "A translateX sliver sweeping the channel, linear, infinite — HANDLED in the ledger (pinned visible, not frozen mid-channel). Unchanged." },
                { k: "ds-pulse → anim-pulse", v: "The live indicator's slow opacity breathe. Renamed on 2026-09-22." },
                { k: "ds-caret → anim-caret", v: "A hard on/off blink, steps(1, end) — the OTP caret. Unchanged. HANDLED: pinned visible under reduced motion, since it is the only mark distinguishing the active slot." },
              ]}
            />
          ),
        },
        {
          label: "Transitions",
          body: (
            <Meta
              items={[
                {
                  k: "press",
                  v: "The click feel: one transition (transform, colour, fill, shadow, filter, opacity on --ease-enter) for everything clickable. Colour moves at the hover step and a 1px rise on hover is the only movement — nothing shrinks on press. Five per-surface click feels merged into this one on 2026-09-22. See the press documentation page.",
                },
                { k: "toggle-slide", v: "The travelling selection pill's own transition. Renamed on 2026-09-22." },
                { k: "swap-roll", v: "Content replacing content in the same slot, via --swap-offset. Unchanged." },
              ]}
            />
          ),
        },
        {
          label: "Transitions for one job — composed from the vocabulary, not added to it",
          body: (
            <Meta
              items={[
                { k: "press-grow", v: "press, plus padding and gap on the same --ease-enter spring — for a control that changes SHAPE with its state (the Voice Pill growing from a 44px circle into a labelled pill while it listens). One utility, because two transition-owning utilities on one element fight (RULES §4)." },
                { k: "width-transition", v: "A machine-operated width change on --ease-enter, which does not overshoot — panels collapsing, a progress line filling in." },
                { k: "move-transition", v: "width-transition's sibling for something that travels: transform, left/right and background-colour on --ease-enter — the sidebar's resize rail following its panel." },
              ]}
            />
          ),
        },
        {
          label: "Surface timelines — not motion vocabulary",
          body: (
            <Meta
              items={[
                { k: "ds-sweep, ds-travel", v: "Used only by the Motion page's own duration/easing demos, not by a shipped component." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        {
          body: (
            <p className="type-body text-muted-foreground">
              No keyframe by itself carries required information — the utility
              spending it is what decides whether that is safely true (see each
              effect&rsquo;s own Accessibility section). A caret or an indeterminate
              sliver are the two cases in this system where the animation IS
              part of the information, and both are called out explicitly in
              motion.css&rsquo;s vanishing-keyframe ledger as HANDLED.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "reduced-motion",
      title: "Reduced motion",
      blocks: [
        {
          body: (
            <Note tone="action" title="The vanishing-keyframe ledger">
              motion.css&rsquo;s blanket prefers-reduced-motion rule collapses every
              animation to 0.01ms and one iteration, which freezes it at its
              final frame — correct for almost all of the timelines above, and
              wrong for any that end at opacity: 0. Every keyframe in the file
              that does is accounted for by name in the ledger comment directly
              above the media query, classified EXIT (the element is leaving
              anyway), DECORATIVE (its resting state is already invisible), or
              HANDLED (an explicit override restores it) — and a test,
              motion-contract.test.ts, fails the build on an unlisted one.
            </Note>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "source",
      title: "Source",
      blocks: [
        {
          body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} />,
        },
      ],
    },
  ],
};
