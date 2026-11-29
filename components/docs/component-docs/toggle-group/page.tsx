import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import { Spinner } from "@/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Code, FORCED, Meta, Note, Panel, StateCell, StateGrid } from "@/components/ds/kit";

import { ToggleGroupSortSpecimen } from "./toggle-group-sort-specimen";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "toggle-group",
  omitted: {
    responsive:
      "ToggleGroup lays its items out with a plain flex row (or column, via orientation) and w-fit: there is no overflow-x-auto or wrap built into toggle-group.tsx, so a group with more items than a narrow container can hold simply overflows rather than reflowing. A caller with a long, viewport-sensitive group is responsible for wrapping it in its own scroll container; the component itself has no breakpoint logic.",
  },
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "A row of toggles acting as one control (the system segmented control): a muted pill track, pill segments, and a single background thumb that slides to the pressed item rather than each item lighting up its own background. Pick a key and the Stash below actually re-orders.",
      label: "Sort the Stash",
      render: <ToggleGroupSortSpecimen />,
      source: `"use client";

import { useMemo, useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const CARDS = [
  { name: "Voidwing Ascendant", pulledAgo: "2h ago", pulledAt: 2, price: 248 },
  { name: "Tidecaller", pulledAgo: "1d ago", pulledAt: 24, price: 12 },
  { name: "Emberlash Prime", pulledAgo: "5d ago", pulledAt: 120, price: 64 },
  { name: "Stonewarden", pulledAgo: "3w ago", pulledAt: 504, price: 4 },
];

const SORTERS = {
  newest: (a, b) => a.pulledAt - b.pulledAt,
  price: (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

export function StashSort() {
  const [sort, setSort] = useState("newest");
  const sorted = useMemo(() => [...CARDS].sort(SORTERS[sort]), [sort]);

  return (
    <div>
      <ToggleGroup type="single" value={sort} onValueChange={(v) => v && setSort(v)}>
        <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
        <ToggleGroupItem value="price">Price</ToggleGroupItem>
        <ToggleGroupItem value="name">Name</ToggleGroupItem>
      </ToggleGroup>
      <ul>
        {sorted.map((card) => (
          <li key={card.name}>{card.name} — \${card.price.toFixed(2)}</li>
        ))}
      </ul>
    </div>
  );
}`,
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
        "type=\"single\" for a three-or-more mutually exclusive choice. With exactly two states, use IconSwap on a single Button instead: a segmented control for a binary choice wastes space and reads as weaker than it is.",
      language: "tsx",
      code: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function SortGroup() {
  return (
    <ToggleGroup type="single" defaultValue="newest">
      <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
      <ToggleGroupItem value="price">Price</ToggleGroupItem>
      <ToggleGroupItem value="popular">Popular</ToggleGroupItem>
    </ToggleGroup>
  );
}`,
    },
    {
      kind: "showcase",
      id: "variants",
      title: "Variants",
      description:
        "orientation (like size and variant) flows down from the group to every item through context: set it once on ToggleGroup rather than on each ToggleGroupItem. A vertical group stacks its segments and aligns their labels to the start. variant is the track's look: default is a muted track with a raised thumb; outline is a clear track inside one hairline with a muted thumb, for a group set on a muted ground. Either way every segment is a borderless pill and the thumb is the only selection cue.",
      label: "Orientation and variant",
      render: (
        <div className="space-y-6">
          <div>
            <p className="type-label mb-3 text-muted-foreground">orientation=&quot;horizontal&quot; (default)</p>
            <ToggleGroup type="single" defaultValue="newest">
              <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
              <ToggleGroupItem value="price">Price</ToggleGroupItem>
              <ToggleGroupItem value="popular">Popular</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div>
            <p className="type-label mb-3 text-muted-foreground">variant=&quot;outline&quot;</p>
            <ToggleGroup type="single" variant="outline" defaultValue="newest">
              <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
              <ToggleGroupItem value="price">Price</ToggleGroupItem>
              <ToggleGroupItem value="popular">Popular</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div>
            <p className="type-label mb-3 text-muted-foreground">orientation=&quot;vertical&quot;</p>
            <ToggleGroup type="single" orientation="vertical" defaultValue="newest">
              <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
              <ToggleGroupItem value="price">Price</ToggleGroupItem>
              <ToggleGroupItem value="popular">Popular</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      ),
      source: `<ToggleGroup type="single" defaultValue="newest">…</ToggleGroup>
<ToggleGroup type="single" variant="outline" defaultValue="newest">…</ToggleGroup>
<ToggleGroup type="single" orientation="vertical" defaultValue="newest">…</ToggleGroup>`,
    },
    {
      kind: "showcase",
      id: "sizes",
      title: "Sizes",
      description:
        "Set once on ToggleGroup and inherited by every item. The same size class goes on the track and on each segment, so track, thumb and segment radii stay concentric at every size. Segment heights: sm 22 (optical-xs on 12/16 text, the badge step, 12px glyphs), default 28 (optical-sm on 14/20), lg 32 (optical-md on 14/20); the track adds its 3px padding around them. sm is for dense toolbars only: it is far under the 44px target floor.",
      label: "Sizes",
      render: (
        <div className="space-y-4">
          <ToggleGroup type="single" size="sm" defaultValue="newest">
            <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
            <ToggleGroupItem value="price">Price</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup type="single" defaultValue="newest">
            <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
            <ToggleGroupItem value="price">Price</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup type="single" size="lg" defaultValue="newest">
            <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
            <ToggleGroupItem value="price">Price</ToggleGroupItem>
          </ToggleGroup>
        </div>
      ),
      source: `<ToggleGroup type="single" size="sm" defaultValue="newest">…</ToggleGroup>
<ToggleGroup type="single" defaultValue="newest">…</ToggleGroup>
<ToggleGroup type="single" size="lg" defaultValue="newest">…</ToggleGroup>`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "type=\"multiple\" allows more than one item pressed at once, for a filter row rather than a single choice.",
      label: "Multiple selection",
      render: (
        <Panel label="type=&quot;multiple&quot;">
          <ToggleGroup type="multiple" defaultValue={["newest"]}>
            <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
            <ToggleGroupItem value="onSale">On sale</ToggleGroupItem>
            <ToggleGroupItem value="rare">Rare</ToggleGroupItem>
          </ToggleGroup>
        </Panel>
      ),
      source: `<ToggleGroup type="multiple" defaultValue={["newest"]}>
  <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
  <ToggleGroupItem value="onSale">On sale</ToggleGroupItem>
  <ToggleGroupItem value="rare">Rare</ToggleGroupItem>
</ToggleGroup>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      description: "ToggleGroup and ToggleGroupItem.",
      blocks: [
        {
          label: "ToggleGroup",
          body: (
            <Meta
              items={[
                {
                  k: "type",
                  v: "\"single\" · \"multiple\", from Radix ToggleGroup.Root. Required: decides one-of vs. many-of selection.",
                },
                {
                  k: "value / defaultValue",
                  v: "string (single) or string[] (multiple), from Radix ToggleGroup.Root. Controlled / uncontrolled selection.",
                },
                {
                  k: "onValueChange",
                  v: "(value) => void, from Radix ToggleGroup.Root.",
                },
                {
                  k: "variant",
                  v: "\"default\" · \"outline\". Default: \"default\". The track's look, not each segment's: default is a muted track with a raised bg-background thumb; outline is a clear track inside one ring-border hairline with a bg-muted thumb. Segments stay borderless pills in both (the item clears Toggle's outline ring).",
                },
                {
                  k: "size",
                  v: "\"sm\" · \"default\" · \"lg\". Default: \"default\". Segments of 22 / 28 / 32px (optical-xs on 12/16 text / optical-sm / optical-md); set on the track as well, which is what keeps the radii concentric. Flows to every ToggleGroupItem through context.",
                },
                {
                  k: "spacing",
                  v: "number. Default: 0.5 (2px). Gap between segments inside the track, in the spacing scale's step unit. Every segment stays a full pill at any spacing: there is no joined-seam treatment.",
                },
                {
                  k: "orientation",
                  v: "\"horizontal\" · \"vertical\". Default: \"horizontal\".",
                },
              ]}
            />
          ),
        },
        {
          label: "ToggleGroupItem",
          body: (
            <Meta
              items={[
                {
                  k: "value",
                  v: "string, from Radix ToggleGroup.Item. Required: identifies this item within the group's value.",
                },
                {
                  k: "variant / size",
                  v: "Same option names as Toggle, but a segment's size is its own (the 22 / 28 / 32 ladder above, not Toggle's 28 / 32 / 40). The group's variant and size (via context) win; an item's own only applies when the group leaves that prop unset.",
                },
                {
                  k: "Box",
                  v: "optical optical-pill at the group's size; a glyph or Spinner placed as a direct child takes the optical icon slot (see the loading state). Never pass padding, gap, height or rounded-*: pick a size.",
                },
                {
                  k: "...props",
                  v: "Every other prop Radix ToggleGroup.Item accepts, forwarded directly.",
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description:
        "Per-item focus, disabled and invalid match Toggle's own States section. Hover and press differ: an idle segment takes a faint bg-background/50 wash on hover (/70 while pressed), and an on segment never fills; the travelling thumb is the selection. The group's other addition is a loading state for a group whose choice triggers a fetch: the chosen segment shows a spinner in its icon slot, the others wait, and the group carries aria-busy.",
      blocks: [
        {
          body: (
            <StateGrid cols={4}>
              <StateCell label="rest" note="type=&quot;multiple&quot;, nothing on: no thumb">
                <ToggleGroup type="multiple" aria-label="Rest">
                  <ToggleGroupItem value="foil">Foil</ToggleGroupItem>
                  <ToggleGroupItem value="graded">Graded</ToggleGroupItem>
                </ToggleGroup>
              </StateCell>
              <StateCell label="hover and pressed" note="An idle segment takes a faint wash, deeper while held">
                <ToggleGroup type="single" defaultValue="newest" aria-label="Hover">
                  <ToggleGroupItem value="newest" className={FORCED.focus}>Newest</ToggleGroupItem>
                  <ToggleGroupItem value="price">Price</ToggleGroupItem>
                </ToggleGroup>
              </StateCell>
              <StateCell label="focus-visible" note="Ring on keyboard focus">
                <ToggleGroup type="single" defaultValue="newest" aria-label="Focus">
                  <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
                  <ToggleGroupItem value="price">Price</ToggleGroupItem>
                </ToggleGroup>
              </StateCell>
              <StateCell label="selected" note="The thumb sits under the pressed item">
                <ToggleGroup type="single" defaultValue="newest" aria-label="Selected">
                  <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
                  <ToggleGroupItem value="price">Price</ToggleGroupItem>
                </ToggleGroup>
              </StateCell>
              <StateCell label="disabled item" note="One option unavailable">
                <ToggleGroup type="single" defaultValue="newest" aria-label="Disabled item">
                  <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
                  <ToggleGroupItem value="price" disabled>Price</ToggleGroupItem>
                </ToggleGroup>
              </StateCell>
              <StateCell label="disabled" note="The whole group">
                <ToggleGroup type="single" defaultValue="newest" aria-label="Disabled" disabled>
                  <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
                  <ToggleGroupItem value="price">Price</ToggleGroupItem>
                </ToggleGroup>
              </StateCell>
              <StateCell label="loading" note="A server-side sort in flight · aria-busy">
                <ToggleGroup type="single" defaultValue="price" aria-label="Loading" aria-busy="true">
                  <ToggleGroupItem value="newest" disabled>Newest</ToggleGroupItem>
                  <ToggleGroupItem value="price">
                    <Spinner aria-hidden />
                    Price
                  </ToggleGroupItem>
                </ToggleGroup>
              </StateCell>
            </StateGrid>
          ),
        },
        {
          body: (
            <Note tone="action" title="The travelling indicator">
              <p>
                One thumb (<Code>ActiveIndicator</Code> with{" "}
                <Code>segmented-thumb</Code>) slides between
                options rather than each option painting its own selected background: the
                selected item hands its background and Toggle&rsquo;s pressed ring to the
                indicator (<Code>data-[state=on]:bg-transparent</Code>,{" "}
                <Code>ring-0</Code>) so the slide reads as one element
                moving, not two states crossfading.
              </p>
            </Note>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description:
        "Built on Radix ToggleGroup, which models the group as a roving-tabindex composite rather than a row of independent buttons.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Role",
                  v: "type=\"single\" renders role=\"radiogroup\" with each item role=\"radio\" and aria-checked. type=\"multiple\" renders a group of toggle buttons, each with aria-pressed.",
                },
                {
                  k: "Focus order",
                  v: "Roving tabindex: only the selected (or first) item is a tab stop; Tab moves focus to and past the group as one stop, not once per item.",
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "keyboard",
      title: "Keyboard",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Tab / Shift+Tab", v: "Moves focus to and from the group as a whole (roving tabindex)." },
                {
                  k: "Arrow Right / Arrow Down",
                  v: "Moves selection to the next item (Radix ToggleGroup roving behaviour). Right in a horizontal group, Down in a vertical one.",
                },
                {
                  k: "Arrow Left / Arrow Up",
                  v: "Moves selection to the previous item.",
                },
                { k: "Home / End", v: "Jumps to the first / last item." },
                { k: "Space / Enter", v: "Toggles the focused item's pressed state." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "source",
      title: "Source",
      blocks: [
        { body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} /> },
      ],
    },
  ],
};
