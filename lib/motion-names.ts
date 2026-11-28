export const RETIRED_MOTION_NAMES = [
  "anim-jelly-in", "anim-jelly-out", "anim-jelly", "anim-spring-up", "anim-pop-in",
  "anim-ratchet", "anim-sign-on", "anim-pulse-live", "anim-unfold", "anim-fold",
  "--duration-jelly", "--duration-base", "--duration-overlay", "--ease-spring",
  "anim-fade-up", "anim-entrance", "anim-spring-entrance", "anim-reveal", "anim-swap-in",
  "anim-row-in", "anim-row-out", "anim-panel-in", "anim-fade-in", "anim-confirm-in",
  "anim-confirm-out", "anim-blur-in", "anim-blur-out", "anim-state-change",
  "anim-check-draw", "anim-dash-draw", "anim-dot-pop", "anim-loading-shimmer",
  "anim-live-pulse", "anim-discrete-progress", "anim-text-reveal",
  "click-spring", "press-spring", "press-key", "btn-spring", "lift", "slide-pill",
  "ds-fade-up", "ds-entrance", "ds-spring-entrance", "ds-reveal", "ds-swap-in",
  "ds-row-in", "ds-row-out", "ds-panel-in", "ds-fade-in", "ds-confirm-in",
  "ds-confirm-out", "ds-blur-in", "ds-blur-out", "ds-state-change", "ds-collapse",
  "check-draw", "dash-draw", "dot-pop", "ds-loading-shimmer", "ds-live-pulse",
  "ds-discrete-progress", "ds-text-reveal",
  "--duration-pop-in", "--duration-spring-up", "--duration-sign-on",
  "--duration-check-draw", "--duration-dash-draw", "--duration-dot-pop",
  "--duration-ratchet", "--duration-press-spring-up", "--duration-reward",
] as const;

export const RETIRED_KEYFRAME_PREFIXES = ["pulls-"] as const;

export const MOTION_MERGES: ReadonlyArray<{ before: string; name: string }> = [
  { before: "anim-fade-up", name: "anim-enter" },
  { before: "anim-entrance", name: "anim-enter" },
  { before: "anim-spring-entrance", name: "anim-enter" },
  { before: "anim-reveal", name: "anim-enter" },
  { before: "anim-swap-in", name: "anim-enter" },
  { before: "anim-row-in", name: "anim-enter" },
  { before: "anim-panel-in", name: "anim-enter" },
  { before: "anim-fade-in", name: "anim-enter" },
  { before: "anim-confirm-in", name: "anim-enter" },
  { before: "anim-blur-in", name: "anim-enter" },
  { before: "anim-row-out", name: "anim-exit" },
  { before: "anim-confirm-out", name: "anim-exit" },
  { before: "anim-blur-out", name: "anim-exit" },
  { before: "anim-state-change", name: "anim-change" },
  { before: "anim-check-draw", name: "anim-change" },
  { before: "anim-dash-draw", name: "anim-change" },
  { before: "anim-dot-pop", name: "anim-change" },
  { before: "anim-loading-shimmer", name: "anim-shimmer" },
  { before: "anim-live-pulse", name: "anim-pulse" },
  { before: "click-spring", name: "press" },
  { before: "press-spring", name: "press" },
  { before: "press-key", name: "press" },
  { before: "btn-spring", name: "press" },
  { before: "lift", name: "press" },
  { before: "slide-pill", name: "toggle-slide" },
];

export interface MotionNameEntry {
  name: string;
  before?: string;
}

// The reading system's scale. Four steps on one ease-out (240 hover colour,
// 420 state, 700 data, 1100 entrance), one ease-in-out for travel, and the
// functional loops. `before` records the name a token replaced.
export const DURATION_TOKENS: ReadonlyArray<MotionNameEntry> = [
  { name: "--duration-tick" },
  { name: "--duration-fast" },
  { name: "--duration-normal", before: "--duration-base" },
  { name: "--duration-slow" },
  { name: "--duration-display" },
  { name: "--duration-spin" },
  { name: "--duration-caret" },
  { name: "--duration-pulse-live" },
  { name: "--duration-shimmer" },
  { name: "--duration-breathe" },
  { name: "--duration-flow" },
];

// Two curves. Tailwind's own `--ease-in`/`--ease-out`/`--ease-in-out` are no
// longer repointed: nothing in the system names them.
export const EASE_TOKENS: ReadonlyArray<MotionNameEntry> = [
  { name: "--ease-enter", before: "--ease-spring" },
  { name: "--ease-move", before: "--ease-in-out" },
];

// Every named animation feels like the reference's rise / pop / grow: one
// ease-out, no overshoot, no squash.
export const MOTION_UTILITIES: ReadonlyArray<MotionNameEntry> = [
  { name: "anim-enter" },
  { name: "anim-exit" },
  { name: "anim-open" },
  { name: "anim-close" },
  { name: "anim-expand" },
  { name: "anim-collapse" },
  { name: "anim-change" },
  { name: "anim-spin" },
  { name: "anim-shimmer" },
  { name: "anim-shimmer-text" },
  { name: "anim-progress-indeterminate" },
  { name: "anim-pulse" },
  { name: "anim-breathe" },
  { name: "anim-grow-x" },
  { name: "anim-caret" },
  { name: "anim-flow" },
  { name: "press" },
  { name: "press-grow" },
  { name: "toggle-slide" },
  { name: "width-transition" },
  { name: "move-transition" },
  { name: "swap-roll" },
  { name: "effort-glide" },
];

export const MOTION_KEYFRAMES: ReadonlyArray<MotionNameEntry> = [
  { name: "ds-enter" },
  { name: "ds-exit" },
  { name: "ds-open" },
  { name: "ds-close" },
  { name: "ds-expand" },
  { name: "ds-change" },
  { name: "ds-spin" },
  { name: "ds-shimmer" },
  { name: "ds-progress-indeterminate" },
  { name: "ds-pulse" },
  { name: "ds-breathe" },
  { name: "ds-grow-x" },
  { name: "ds-caret" },
  { name: "ds-flow" },
  { name: "orb-breathe" },
  { name: "orb-speak" },
  { name: "orb-ripple" },
];
