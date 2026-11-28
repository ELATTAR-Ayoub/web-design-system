import { Meta, Note, Row } from "@/components/ds/kit";
import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import { meta } from "./meta";

function SurfaceSpecimen() {
  return (
    <Row className="w-full items-start">
      <div className="flex w-full max-w-xs flex-col gap-3 rounded-xl bg-muted p-5">
        <p className="type-label text-muted-foreground">Group</p>
        <div className="rounded-lg bg-background px-4 py-3">
          <p className="type-nav text-foreground">Tile on the group</p>
          <p className="type-xsmall text-muted-foreground">bg-background, rounded-lg</p>
        </div>
        <div className="rounded-lg bg-background px-4 py-3">
          <p className="type-nav text-foreground">A second tile</p>
          <p className="type-xsmall text-muted-foreground">A gap separates them</p>
        </div>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-1.5">
        <div className="rounded-lg bg-muted px-4.5 py-3.5 transition-colors duration-fast ease-enter hover:bg-accent">
          <p className="type-small text-foreground">A row that can be hovered</p>
        </div>
        <div className="rounded-lg bg-muted px-4.5 py-3.5 transition-colors duration-fast ease-enter hover:bg-accent">
          <p className="type-small text-foreground">Another row, no rule between</p>
        </div>
      </div>
      <div className="w-full max-w-56 rounded-xl bg-popover p-2 shadow-lg">
        <p className="rounded-md px-2.5 py-1.75 type-small text-muted-foreground">Floating surface</p>
        <p className="rounded-md bg-accent px-2.5 py-1.75 type-nav text-foreground">shadow-lg only here</p>
      </div>
    </Row>
  );
}

export const spec: ComponentDocSpec = {
  name: "surface",
  omitted: {
    api: "Surface is a set of fill, radius and shadow utilities from styles/tokens.css, not a component with props. Classes below is the whole API: a class name and when to reach for it.",
    states: "A fill has no states of its own. The one change it takes, `hover:bg-accent` on a row that can be chosen, belongs to that row and is documented on its own page.",
    keyboard: "A fill is never focused. Keyboard behaviour belongs to the control that sits on the surface.",
    responsive: "Fills, radii and the two shadows are fixed values with no breakpoint. Only the element wearing them reflows.",
  },
  sections: [
    {
      kind: "effect",
      id: "preview",
      title: "Effect",
      description:
        "Three surfaces, none of them bordered. A muted group holds background tiles; a stack of muted rows is separated by a gap; a popover floats with shadow-lg. Nothing else in the system casts a shadow.",
      appliedAs: "bg-muted · bg-background · rounded-xl · shadow-lg",
      render: <SurfaceSpecimen />,
      source: `<div className="flex flex-col gap-3 rounded-xl bg-muted p-5">
  <div className="rounded-lg bg-background px-4 py-3">Tile on the group</div>
  <div className="rounded-lg bg-background px-4 py-3">A second tile</div>
</div>

<div className="flex flex-col gap-1.5">
  <div className="rounded-lg bg-muted px-4.5 py-3.5 hover:bg-accent">A row</div>
  <div className="rounded-lg bg-muted px-4.5 py-3.5 hover:bg-accent">Another row</div>
</div>

<div className="rounded-xl bg-popover p-2 shadow-lg">Floating surface</div>`,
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
        "Reach for a fill when content needs to read as one group. Separate items with a gap, never a rule. An input or tile placed on a muted surface takes bg-background so it still reads as its own thing.",
      language: "tsx",
      code: `// A card is a filled group, not a bordered box
<section className="rounded-xl bg-muted p-5">
  <Input className="bg-background" />
</section>

// Only a surface that floats above the page casts a shadow
<div className="rounded-xl bg-popover p-2 shadow-lg">{/* menu */}</div>`,
    },
    {
      kind: "disclosure",
      id: "classes",
      title: "Classes",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "bg-muted", v: "The group fill: a card, a callout, an accordion, a list row, a code-free preview. Paired with rounded-xl and p-5 (or p-4.5)." },
                { k: "bg-background", v: "A tile, input or row sitting inside a muted group, at rounded-lg. The step back to the page colour is what separates it." },
                { k: "bg-accent", v: "The hover fill of anything that can be chosen, and the current item in a list or nav." },
                { k: "bg-popover", v: "Menus, popovers, dialogs and sheets. The only surfaces that take shadow-lg." },
                { k: "shadow-sm", v: "A thumb on a track, or a node lifted off its fill. Never a card." },
                { k: "shadow-lg", v: "Popover, tooltip, menu, dialog and the ink figure: things that float above the page." },
                { k: "rounded-xl / rounded-lg", v: "14px for a group, 10px for a tile inside it. rounded-2xl (18px) for a dialog, a figure or a drop zone." },
                { k: "No border", v: "A border survives only where it is the control itself: a focus ring, the dashed inferred mark, a selection ring." },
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
              A fill is a visual grouping only. Give the group a real structure
              too: a heading, a list, or a landmark, so a screen reader hears
              the same grouping a sighted reader sees. Under forced colours the
              fills drop out; the gaps and headings still carry the grouping.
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
            <Note tone="action">
              Fills do not move. The hover colour change on a row runs at
              duration-fast and is shortened by the reduced-motion rule in
              motion.css like every other transition.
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
