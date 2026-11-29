"use client";

import { Item } from "@/components/ui/item";
import { Stat } from "@/components/ui/stat";

/**
 * The strip of series tiles above an interactive chart (`BarInteractive`,
 * `LineInteractive`): a segmented control whose items are stat tiles. One
 * implementation, so the two pickers cannot drift.
 *
 * Geometry: the strip is the system `segmented-track` and the tiles take
 * `segmented-thumb`, so the radii stay concentric (track = tile + track
 * padding) exactly as in every other segmented control. Each tile is the system
 * `Item` (an optical row): the series swatch is its marker, centred on the
 * first line, as far from the edge as from the text. The selected tile is
 * raised (`bg-background shadow-sm` on the muted strip) and holds that fill
 * through hover and press.
 */
const TILE =
  "segmented-thumb relative text-start data-[state=on]:bg-background data-[state=on]:shadow-sm data-[state=on]:hover:bg-background data-[state=on]:active:bg-background";

export function SeriesToggle<K extends string>({
  slot,
  series,
  active,
  onChange,
  label,
  value,
  swatch,
  groupLabel = "Series",
}: {
  /** `data-slot` on each tile. */
  slot: string;
  series: readonly K[];
  active: K;
  onChange: (key: K) => void;
  label: (key: K) => string;
  value: (key: K) => string;
  /** The colour the plot paints this series with. */
  swatch: (key: K) => string;
  /** The strip's accessible name: a screen reader hears it before the tiles. */
  groupLabel?: string;
}) {
  return (
    <div
      role="group"
      aria-label={groupLabel}
      className="segmented-track relative mb-5 grid grid-cols-2 gap-1 bg-muted"
    >
      {series.map((key) => (
        <Item key={key} asChild className={TILE}>
          <button
            type="button"
            data-slot={slot}
            data-state={active === key ? "on" : "off"}
            aria-pressed={active === key}
            onClick={() => onChange(key)}
          >
            {/* Every tile says what colour it is, selected or not, so the strip
                reads before either is clicked. `aria-hidden`: the label and
                `aria-pressed` carry the meaning, never the hue. */}
            <span
              aria-hidden
              data-optical-icon=""
              className="glyph-xs rounded-sm"
              style={{ backgroundColor: swatch(key) }}
            />
            <Stat className="min-w-0 flex-1" label={label(key)} value={value(key)} />
          </button>
        </Item>
      ))}
    </div>
  );
}
