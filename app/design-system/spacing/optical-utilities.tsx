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
import { Checkbox } from "@/components/ui/checkbox";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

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
    name: "glyph-fit",
    note: "Sizes an svg child from --icon-size where there is no optical box: an avatar badge, a well.",
    example: (
      <span className="glyph-fit glyph-lg grid size-10 place-items-center rounded-lg bg-muted text-muted-foreground">
        <Icon icon={BellIcon} />
      </span>
    ),
  },
  {
    name: "optical-vars",
    note: "The optical lengths without the box: a parent hands --px down, so a caption lines up with the bubble text.",
    example: (
      <div className="optical-vars optical-md flex flex-col gap-1">
        <span className="type-xsmall px-(--px) text-muted-foreground">Agent · 09:41</span>
        <span className={`${BOX} optical-md type-small`}>Three packs ranked.</span>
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
    name: "concentric · rounded-inner",
    note: "The container sets --inner-r from --outer-r − --inset; the nested surface reads it. Only while inset < outer.",
    example: (
      <div className="concentric w-48 rounded-(--outer-r) bg-muted p-(--inset) [--inset:--spacing(2)] [--outer-r:var(--radius-2xl)]">
        <div className="rounded-inner type-small bg-background p-3 text-foreground">18 − 8 = 10</div>
      </div>
    ),
  },
  {
    name: "current-bar",
    note: "The current item's accent bar, --bar-gap outside the fill on the inline-start side.",
    example: (
      <ul className="type-small flex w-40 flex-col ps-3">
        <li className="optical optical-md rounded-md text-muted-foreground">Overview</li>
        <li aria-current="true" className="current-bar optical optical-md relative rounded-md bg-accent type-nav text-foreground">
          Spacing
        </li>
        <li className="optical optical-md rounded-md text-muted-foreground">Motion</li>
      </ul>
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
    name: "disclosure-row-inset",
    note: "A flush row in a panel that clips: the focus ring drawn inside the row. Drawn at rest here.",
    example: (
      <div className="w-56 overflow-hidden rounded-xl bg-muted">
        <span className="disclosure-row-inset optical optical-md type-small flex justify-between inset-ring-2 inset-ring-ring text-foreground">
          Tool call: search
          <Icon icon={ChevronDownIcon} />
        </span>
      </div>
    ),
  },
  {
    name: "disclosure-body",
    note: "The body under a disclosure row in a card: 8 in at the sides and bottom, and --inner-r for what it holds.",
    example: (
      <div className="w-56 rounded-2xl bg-muted">
        <p className="optical optical-md type-small text-foreground">Tool call: search</p>
        <div className="disclosure-body">
          <p className="rounded-inner type-small bg-background p-3 text-muted-foreground">Three results.</p>
        </div>
      </div>
    ),
  },
  {
    name: "inline-code",
    note: "Code in running text: a faint foreground tint and a small corner, never a border.",
    example: (
      <p className="type-small max-w-56 text-muted-foreground">
        Run <code className="inline-code type-code text-foreground">npm run build</code> before you publish.
      </p>
    ),
  },
  {
    name: "Button variant=\"ink\"",
    note: "A quiet glyph button on the ink surface: code, a terminal, a stack trace. A Button variant, not a utility, so its ink greys win over every other variant's colour.",
    example: (
      // Concentric: the button sits 6 in from the 14 corner, so it takes 8.
      <div className="concentric flex items-center gap-3 rounded-(--outer-r) bg-ink p-(--inset) ps-4 [--inset:--spacing(1.5)] [--outer-r:var(--radius-xl)]">
        <span className="type-code text-ink-foreground">npm run build</span>
        <Button variant="ink" size="icon-sm" className="rounded-inner" aria-label="Copy command">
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
    note: "An invalid control: a 1.5px ring in the destructive hue, from aria-invalid or data-invalid. Input carries it.",
    example: (
      // Input carries invalid-ring itself, as every form control does.
      <Input aria-label="Card code" aria-invalid="true" readOnly defaultValue="ZZ-0000" className="w-40" />
    ),
  },
  {
    name: "focus-ring-within",
    note: "The focus ring on a container whose control has keyboard focus: a chip, a field label. Drawn at rest here.",
    example: (
      <Label className={`${BOX} optical-md type-small focus-ring-within ${FORCED.focus}`}>
        <Checkbox defaultChecked />
        Ranked only
      </Label>
    ),
  },
  {
    name: "invalid-ring-within",
    note: "The invalid ring on a container whose control is aria-invalid: an input group, a choice.",
    example: (
      <span className={`${BOX} optical-md type-small invalid-ring-within`}>
        {/* Any descendant with aria-invalid lights the container. */}
        <span role="textbox" aria-readonly="true" aria-label="Card code" aria-invalid="true">
          ZZ-0000
        </span>
      </span>
    ),
  },
  {
    name: "focus-ring-active",
    note: "The ring for focus that lives elsewhere: an OTP slot over a hidden input, from data-active.",
    example: (
      <div className="flex gap-2">
        <span className="type-small grid size-10 place-items-center rounded-lg bg-muted text-foreground">4</span>
        <span data-active="true" className="focus-ring-active grid size-10 place-items-center rounded-lg bg-muted" />
      </div>
    ),
  },
  {
    name: "focus-ring-inset",
    note: "The ring drawn inside the edge, for a region that clips: a scroll viewport. Drawn at rest here.",
    example: (
      <div className="focus-ring-inset type-small h-16 w-48 rounded-lg bg-muted p-3 text-muted-foreground outline-2 outline-solid -outline-offset-2 outline-ring">
        A scrollable region
      </div>
    ),
  },
  {
    name: "disabled-dim · disabled-dim-within",
    note: "40% and no pointer on :disabled, aria-disabled or data-disabled; -within dims a group around one.",
    example: (
      <div className="flex items-center gap-2">
        {/* Button carries disabled-dim itself; InputOTP's group carries -within. */}
        <Button size="sm" variant="secondary" disabled>
          Publish
        </Button>
        <InputOTP maxLength={2} disabled defaultValue="42" aria-label="Code">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
        </InputOTP>
      </div>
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
    name: "hit-area-block",
    note: "A row that already meets 44 across: hit-area reaches only above and below. Dashed: the target.",
    example: (
      <span className="hit-area hit-area-block relative block h-4 w-40 rounded-sm bg-action after:rounded-md after:outline-1 after:outline-muted-foreground after:outline-dashed" />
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
