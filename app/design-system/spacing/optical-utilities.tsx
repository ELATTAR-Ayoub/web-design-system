import {
  BellIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  GlobeIcon,
  InfoIcon,
  PlayIcon,
  PlusIcon,
} from "lucide-react";

import { FORCED, StateCell, StateGrid } from "@/components/ds/kit";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";

import { DisclosureDemo } from "./disclosure-demo";

/* Every utility in the optical block of styles/utilities.css, each drawn once
   with the class doing the work. A server component: the markup is static,
   and only the disclosure row (which has to open) is a client island. Each
   glyph is a direct child, because that is what the optical box insets. */

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const SIZE_CLASS = {
  xs: "optical-xs type-xsmall",
  sm: "optical-sm type-small",
  md: "optical-md type-small",
  lg: "optical-lg type-small",
  xl: "optical-xl type-small",
} as const;
const GLYPHS = ["glyph-xs", "glyph-sm", "glyph-md", "glyph-lg", "glyph-xl"] as const;

/** A filled box on the system: the shape most examples start from. */
const BOX = "optical inline-flex items-center rounded-md bg-muted text-foreground";

type Utility = { name: string; note: string; example: React.ReactNode };

const UTILITIES: Utility[] = [
  {
    name: "optical",
    note: "The box: padding, gap and icon inset from one --py. Icon only is a square.",
    example: (
      <div className="flex items-center gap-2">
        <span className={`${BOX} type-small`}>
          <Icon icon={PlusIcon} />
          Add card
        </span>
        <span className={`${BOX} type-small`} aria-label="Add card" role="img">
          <Icon icon={PlusIcon} />
        </span>
      </div>
    ),
  },
  {
    name: "optical-xs … optical-xl",
    note: "The one knob. 22 (xs on 12px text), 28, 32, 40, 44 tall.",
    example: (
      <div className="flex flex-wrap items-center justify-center gap-2">
        {SIZES.map((size) => (
          <span key={size} className={`${BOX} ${SIZE_CLASS[size]}`}>
            <Icon icon={PlusIcon} />
            {size}
          </span>
        ))}
      </div>
    ),
  },
  {
    name: "optical-pill",
    note: "Radius is the real half-height, and the text end gets back what the cap takes.",
    example: (
      <span className="optical inline-flex items-center optical-md optical-pill type-small bg-muted text-foreground">
        <Icon icon={BellIcon} />
        Notify me
      </span>
    ),
  },
  {
    name: "optical-bordered",
    note: "Takes the 1px hairline out of the padding: as tall as the filled box beside it.",
    example: (
      <div className="flex items-center gap-2">
        <span className="optical inline-flex items-center optical-md optical-bordered type-small rounded-md border border-border text-foreground">
          Outline
        </span>
        <span className={`${BOX} optical-md type-small`}>Filled</span>
      </div>
    ),
  },
  {
    name: "glyph-xs … glyph-xl",
    note: "The --icon-size a container gives its raw glyphs: 12, 14, 16, 20, 24.",
    example: (
      <div className="flex items-end gap-3">
        {GLYPHS.map((glyph) => (
          // Anything sized from --icon-size follows the container's glyph-*.
          <span key={glyph} className={`${glyph} block size-(--icon-size) rounded-sm bg-action-ink`} />
        ))}
      </div>
    ),
  },
  {
    name: "optical-row",
    note: "A marker beside text that wraps: the glyph stays on the first line, equal space all round.",
    example: (
      <div className="optical-row optical-md type-small max-w-56 rounded-lg bg-muted text-muted-foreground">
        <Icon icon={InfoIcon} />
        <span>The run stopped at the ranking stage. Nothing was charged.</span>
      </div>
    ),
  },
  {
    name: "optical-mark",
    note: "The same first-line mark inside a container that owns its own padding.",
    example: (
      <p className="optical-mark type-small max-w-56 text-muted-foreground">
        <Icon icon={CheckIcon} tone="success" />
        <span>Every card in the pack was rated before the reveal.</span>
      </p>
    ),
  },
  {
    name: "optical-marker",
    note: "A lone first-line marker with no box: a dot, a glyph, an avatar.",
    example: (
      <p className="type-small flex max-w-56 items-start gap-2 text-muted-foreground">
        <span aria-hidden className="optical-marker glyph-xs rounded-full bg-success" />
        <span>Live: the agent is reading the third source.</span>
      </p>
    ),
  },
  {
    name: "optical-slot",
    note: "An icon slot inside a larger optical box, such as a select value.",
    example: (
      <span className={`${BOX} optical-md type-small justify-between`}>
        <span className="optical-slot">
          <Icon icon={GlobeIcon} />
          English
        </span>
        <Icon icon={ChevronDownIcon} />
      </span>
    ),
  },
  {
    name: "optical-reserve-start",
    note: "Reserves one icon square, so a row without a glyph lines up with one that has it.",
    example: (
      <div className="type-small flex flex-col text-foreground">
        <span className="optical flex items-center optical-sm rounded-md bg-muted">
          <Icon icon={CheckIcon} />
          Ranked
        </span>
        <span className="optical flex items-center optical-sm optical-reserve-start">Unranked</span>
      </div>
    ),
  },
  {
    name: "optical-reserve-end",
    note: "Reserves the trailing square, as a native select does for its chevron.",
    example: (
      <span className={`${BOX} optical-md optical-reserve-end type-small relative`}>
        Weekly
        <span aria-hidden className="absolute inset-y-0 end-0 grid aspect-square place-items-center">
          <Icon icon={ChevronDownIcon} />
        </span>
      </span>
    ),
  },
  {
    name: "optical-band",
    note: "An even band: the same --py on every side and between children. A dialog footer.",
    example: (
      <div className="optical-band flex justify-end rounded-xl bg-muted">
        <Button variant="outline" size="sm">
          Keep editing
        </Button>
        <Button size="sm">Publish</Button>
      </div>
    ),
  },
  {
    name: "optical-inline",
    note: "Inline padding only: a band whose height is set elsewhere clears the edge by --px.",
    example: (
      <div className="optical-inline optical-sm type-small flex h-10 w-48 items-center rounded-md bg-muted text-foreground">
        Section header
      </div>
    ),
  },
  {
    name: "optical-square",
    note: "Forces the square when the glyph sits where the box cannot see it.",
    example: (
      <span className={`${BOX} optical-md optical-square`} role="img" aria-label="Play">
        <span className="flex">
          <Icon icon={PlayIcon} />
        </span>
      </span>
    ),
  },
  {
    name: "segmented-track · segmented-thumb",
    note: "A segmented control with concentric radii: the track adds its padding to the thumb's.",
    example: (
      <span className="segmented-track type-nav inline-flex bg-muted">
        <span className="optical inline-flex items-center optical-sm optical-pill segmented-thumb bg-background text-foreground shadow-sm">
          All
        </span>
        <span className="optical inline-flex items-center optical-sm optical-pill text-muted-foreground">Ranked</span>
      </span>
    ),
  },
  {
    name: "disclosure-row",
    note: "A collapsible header: hover fill, focus ring, the trailing chevron turns when open.",
    example: (
      <div className="w-56">
        <DisclosureDemo />
      </div>
    ),
  },
  {
    name: "disclosure-row-quiet",
    note: "Muted text that brightens on hover, no fill, a hit area 8px taller.",
    example: (
      <div className="w-56">
        <DisclosureDemo quiet />
      </div>
    ),
  },
  {
    name: "ink-icon-button",
    note: "A quiet glyph button on the ink surface: code, a terminal, a stack trace.",
    example: (
      // Concentric: the 8 button in the 14 corner, 6 in (14 − 6 = 8).
      <div className="flex items-center gap-3 rounded-xl bg-ink p-1.5 ps-4">
        <span className="type-code text-ink-foreground">npm run build</span>
        <Button variant="ghost" size="icon-sm" className="ink-icon-button" aria-label="Copy command">
          <Icon icon={CopyIcon} />
        </Button>
      </div>
    ),
  },
  {
    name: "focus-ring",
    note: "The keyboard focus ring: 2px in the ring colour, 2px off the edge.",
    example: (
      <a href="#optical-utilities" className={`${BOX} optical-md type-small focus-ring ${FORCED.focus}`}>
        Focused link
      </a>
    ),
  },
  {
    name: "invalid-ring",
    note: "An invalid control: a 1.5px ring in the destructive hue, from aria-invalid. Input carries it.",
    example: (
      // Input carries invalid-ring itself, as every form control does.
      <Input aria-label="Card code" aria-invalid="true" readOnly defaultValue="ZZ-0000" className="w-40" />
    ),
  },
  {
    name: "hit-area",
    note: "A small control reaches the 44px target without drawing larger. Dashed: the target.",
    example: (
      <span className="hit-area relative block size-4 rounded-sm bg-action after:rounded-md after:outline-1 after:outline-muted-foreground after:outline-dashed" />
    ),
  },
  {
    name: "prose-links",
    note: "Links inside a description or a hint: the accent ink and a 1px underline.",
    example: (
      <p className="prose-links type-small max-w-56 text-muted-foreground">
        Ratings come from the <a href="#optical-utilities">scoring rubric</a>, applied per card.
      </p>
    ),
  },
  {
    name: "dot-grid",
    note: "The ground under a node graph or a drop zone: an 18px grid of held-back dots.",
    example: <div className="dot-grid h-20 w-full rounded-md" />,
  },
  {
    name: "mark-inferred",
    note: "Dashed means inferred: the one dashed outline in the system.",
    example: (
      <span className="mark-inferred optical inline-flex items-center optical-xs optical-pill type-xsmall text-muted-foreground">
        Inferred
      </span>
    ),
  },
];

export function OpticalUtilities() {
  return (
    <StateGrid cols={3}>
      {UTILITIES.map((utility) => (
        <StateCell key={utility.name} label={utility.name} note={utility.note}>
          {utility.example}
        </StateCell>
      ))}
    </StateGrid>
  );
}
