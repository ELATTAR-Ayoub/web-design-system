import { Code, DoDont, DsPageHeader, DsSection, Meta, PageFootNav } from "@/components/ds/kit";

import { ControlRows } from "./control-rows";

const SCALE = [
  { k: "xs · 28 · 12/16", v: "control-xs. Button xs, Input, Select, NativeSelect, InputGroup, Combobox, Badge lg." },
  { k: "sm · 32 · 14/20", v: "control-sm. Every control, plus Toggle and ToggleGroup sm: a toolbar, a dense row." },
  { k: "default · 40 · 14/20", v: "control-md. Every control, Toggle, ToggleGroup and Tabs: the size to reach for." },
  { k: "lg · 44 · 16/24", v: "control-lg. The touch floor. Every control, Toggle and ToggleGroup lg." },
  { k: "xl · 48 · 16/24", v: "control-xl. A hero action and the field beside it." },
];

export default function ControlsPage() {
  return (
    <>
      <DsPageHeader
        eyebrow="Foundations"
        title="Controls"
        blurb="Every control of one size has one height, one text and one corner, so a button, a field, a select and a segmented control placed in a row line up exactly. The rows below are measured live."
        meta={[
          { k: "Sizes", v: "28 · 32 · 40 · 44 · 48" },
          { k: "Text", v: "12 · 14 · 16, by size" },
          { k: "Corner", v: "half the half-height" },
          { k: "Spacing", v: "optical" },
        ]}
      />

      <DsSection
        id="rows"
        toc="Side by side"
        title="Every control in a row is one height, one text and one corner"
        description="Each row renders the real components at one size and reads them back from the browser. A row is matched when every control in it measures the same height, the same corner and the same text. Switch the theme or resize the window and the numbers follow."
      >
        <ControlRows />
      </DsSection>

      <DsSection
        id="scale"
        toc="The scale"
        title="One scale for every control"
        description={
          <>
            A size is a height and the text that fits it: the small size sets smaller text, the large
            sizes larger, and the block padding is derived from the height, so the height holds whatever
            the text (see Spacing, Icon and label). Every control takes the same <Code>size</Code> names,
            so <Code>size=&quot;sm&quot;</Code> means 32 and 14/20 on a Button, an Input, a Select or a
            Toggle alike.
          </>
        }
      >
        <Meta items={SCALE} />
      </DsSection>

      <DsSection
        id="corner"
        toc="The corner"
        title="The corner is half the half-height"
        description={
          <>
            <Code>optical-rounded</Code> sets the radius to <Code>--corner-ratio</Code> (0.5) of the real
            half-height, so it is 8 at 32 and 10 at 40, the ladder&apos;s md and lg, and every other height
            follows. The text end gets back the area the corner takes, r²(1 − π/4) / half-height, about 1px
            here. A segmented control&apos;s track takes the corner of its size; the segments and the thumb
            inside it are concentric with it.
          </>
        }
      >
        <Meta
          items={[
            { k: "Radius", v: "(py + lh / 2) × 0.5" },
            { k: "Text end", v: "px + r²(1 − π/4) / (py + lh / 2)" },
            { k: "Segment", v: "track corner − track inset (3px)" },
          ]}
        />
      </DsSection>

      <DsSection id="rules" toc="Do and don't" title="Pick a size, never a height">
        <DoDont
          dos={[
            "Give controls placed in one row the same size prop.",
            "Use the control's own size prop to make it larger or smaller.",
            "Let a segmented control size its track; the segments follow.",
          ]}
          donts={[
            "Set h-*, min-h-*, px-* or rounded-* on a control.",
            "Mix a 32 button with a 40 field in one row.",
            "Give a control its own text role in place of type-control.",
          ]}
        />
      </DsSection>

      <PageFootNav groupId="foundations" slug="controls" />
    </>
  );
}
