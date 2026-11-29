import { InfoIcon, SquareIcon } from "lucide-react";

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Code, Meta, StateCell, StateGrid } from "@/components/ds/kit";

import { Icon } from "@/components/ui/icon";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

import { ActivityLogShowcase } from "./marker-showcase";

import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "marker",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "A note about a list, sitting in the list. \"Pause\" puts a real Marker between the rows to say so; \"Resume\" removes it and a new row lands. Not a highlight: Marker draws no background and will not emphasise a matched substring.",
      render: <ActivityLogShowcase />,
      source: `const [paused, setPaused] = useState(false);

{paused && (
  <Marker variant="separator">
    <MarkerIcon>
      <Icon icon={SquareIcon} size="sm" tone="muted" />
    </MarkerIcon>
    <MarkerContent>Stopped by you</MarkerContent>
  </Marker>
)}

<Button variant="outline" onClick={() => setPaused((p) => !p)}>
  {paused ? "Resume" : "Pause"}
</Button>`,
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
      language: "tsx",
      code: `import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

export function StoppedMarker() {
  return (
    <Marker variant="separator">
      <MarkerIcon>{/* ... */}</MarkerIcon>
      <MarkerContent>Stopped by you</MarkerContent>
    </Marker>
  );
}`,
    },
    {
      kind: "showcase",
      id: "variants",
      title: "Variants",
      description:
        "Three shapes, and the choice is about what the marker is separating. None draws a line: default is a bare row for a container that already frames it, separator is a centred label with space above and below (py-2) for dividing a stream into before and after, and border is a label set off by the space beneath it (pb-3) to head what follows.",
      label: "variant",
      render: (
        <div className="space-y-6">
          <Marker>
            <MarkerIcon>
              <Icon icon={InfoIcon} size="sm" tone="muted" />
            </MarkerIcon>
            <MarkerContent>default: bare row, for a container that already frames it</MarkerContent>
          </Marker>
          <Marker variant="separator">
            <MarkerContent>separator: divides before from after</MarkerContent>
          </Marker>
          <Marker variant="border">
            <MarkerContent>border: heads what follows</MarkerContent>
          </Marker>
        </div>
      ),
      source: `<Marker><MarkerContent>default</MarkerContent></Marker>
<Marker variant="separator"><MarkerContent>separator</MarkerContent></Marker>
<Marker variant="border"><MarkerContent>border</MarkerContent></Marker>`,
    },
    {
      kind: "showcase",
      id: "states",
      title: "States",
      description:
        "A marker is a label, not a control: its rest look never changes. What moves is a link inside it, underlined in the muted ink and brightening to the foreground on hover, and a long label, which wraps while the glyph stays on the first line.",
      label: "rest · link · wrapping",
      render: (
        <StateGrid cols={3}>
          <StateCell label="rest">
            <Marker>
              <MarkerIcon>
                <Icon icon={InfoIcon} size="sm" tone="muted" />
              </MarkerIcon>
              <MarkerContent>The stream stopped</MarkerContent>
            </Marker>
          </StateCell>
          <StateCell label="link, hover" note="The link brightens to the foreground ink">
            <Marker>
              <MarkerIcon>
                <Icon icon={InfoIcon} size="sm" tone="muted" />
              </MarkerIcon>
              <MarkerContent>
                The stream stopped. <a href="#states">See the log</a>
              </MarkerContent>
            </Marker>
          </StateCell>
          <StateCell label="wrapping" note="The glyph stays on the first line">
            <Marker className="max-w-48">
              <MarkerIcon>
                <Icon icon={InfoIcon} size="sm" tone="muted" />
              </MarkerIcon>
              <MarkerContent>The stream stopped after the model reached its output limit</MarkerContent>
            </Marker>
          </StateCell>
        </StateGrid>
      ),
      source: `<Marker>
  <MarkerIcon><Icon icon={InfoIcon} size="sm" tone="muted" /></MarkerIcon>
  <MarkerContent>
    The stream stopped. <a href="/log">See the log</a>
  </MarkerContent>
</Marker>`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "The agent workspace, where a stream was stopped mid-sentence. Without the marker this would read as a finished answer that trails off.",
      label: "In use: a stopped stream",
      render: (
        <div className="space-y-4">
          <p className="type-small text-muted-foreground">
            The assistant was mid-sentence and the user pressed stop.
          </p>
          <Marker variant="separator">
            <MarkerIcon>
              <Icon icon={SquareIcon} size="sm" tone="muted" />
            </MarkerIcon>
            <MarkerContent>Stopped by you</MarkerContent>
          </Marker>
        </div>
      ),
      source: `<p className="type-small text-muted-foreground">
  The assistant was mid-sentence and the user pressed stop.
</p>
<Marker variant="separator">
  <MarkerIcon>
    <Icon icon={SquareIcon} size="sm" tone="muted" />
  </MarkerIcon>
  <MarkerContent>Stopped by you</MarkerContent>
</Marker>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      blocks: [
        {
          label: "Marker",
          body: (
            <Meta
              items={[
                { k: "variant", v: '"default" | "separator" | "border". Default: "default". The row is an optical-mark line with no padding of its own (glyph-md, type-small, muted ink): a raw glyph or MarkerIcon sits on the FIRST line, so a wrapping label never drags it to the middle.' },
                { k: "asChild", v: "boolean. Default: false. Renders via Radix Slot instead of a <div>." },
                { k: "...props", v: "Every other native <div> attribute, forwarded directly." },
              ]}
            />
          ),
        },
        {
          label: "MarkerIcon / MarkerContent",
          body: (
            <Meta
              items={[
                { k: "MarkerIcon", v: "A <span aria-hidden=\"true\"> carrying optical-marker: sized from --icon-size (16px from the row's glyph-md; a glyph-* class on it resizes it), its svg fills it, and it is centred on the label's first line. Always hidden from assistive tech: the icon is decorative and MarkerContent's text carries the meaning." },
                { k: "MarkerContent", v: "A <span> that centres its text under the separator variant (via a group-data selector reading the parent's variant) and stays left-aligned under the other two." },
              ]}
            />
          ),
        },
        {
          label: "markerVariants",
          body: (
            <p className="type-small text-muted-foreground">
              The class-variance-authority function <Code>Marker</Code> is
              built on, exported so a consumer can apply the identical class
              set to an element <Code>Marker</Code> itself does not render.
            </p>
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
            <Meta
              items={[
                { k: "Role", v: "None implicit: a plain <div> (or whatever asChild wraps). Marker carries no landmark or live-region role." },
                { k: "MarkerIcon", v: "Always aria-hidden=\"true\": the glyph is decorative, and MarkerContent's text is what a screen reader announces." },
                { k: "Accessible name", v: "Its text content, read as part of the surrounding content flow, not announced as a distinct control or landmark." },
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
      description: "Marker is never independently focusable.",
      blocks: [
        {
          body: (
            <p className="type-small text-muted-foreground">
              N/A. Marker places no element in the tab sequence, with or
              without <Code>asChild</Code>: the elements it is typically
              given (an icon, a short label) are not interactive.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "responsive",
      title: "Responsive",
      description:
        "Marker is w-full and takes the width of whatever list or stream it sits in: its own reflow is entirely inside MarkerContent, not in the row's overall shape.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Text wrapping",
                  v: "MarkerContent carries wrap-break-word, so a label longer than the available width wraps onto a second line rather than overflowing the row: there is no truncation.",
                },
                {
                  k: "separator variant at any width",
                  v: "There are no rules to stretch: the row is justify-center and MarkerContent is flex-none and centred, so the label stays centred in whatever width the stream gives it, from a 375px column to a 1920px one.",
                },
                {
                  k: "200% zoom",
                  v: "The row has no fixed height (it is the label's own line box) so it grows to fit zoomed text instead of clipping it, and the marker stays on the first line.",
                },
                {
                  k: "RTL",
                  v: "text-start is a logical value: under dir=\"rtl\" a default or border-variant Marker's text sits flush to the right, mirroring with the rest of the row, and the separator variant's centred label is unaffected either way.",
                },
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
