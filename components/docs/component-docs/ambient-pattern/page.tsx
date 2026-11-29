import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Code, Meta, Note } from "@/components/ds/kit";

import { meta } from "./meta";

function DotGridSpecimen() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <div className="dot-grid flex h-48 items-center justify-center rounded-2xl bg-muted p-6">
        <div className="rounded-2xl bg-background px-4 py-3.5 shadow-sm">
          <p className="type-nav text-foreground">Node on the ground</p>
          <p className="type-xsmall text-muted-foreground">dot-grid on bg-muted</p>
        </div>
      </div>
      <div className="dot-grid flex h-48 items-center justify-center rounded-2xl bg-ink p-6 [--dot-ink:var(--ink-fg)]">
        <div className="rounded-xl bg-ink-surface px-4 py-3.5">
          <p className="type-nav text-ink-foreground">On an ink figure</p>
          <p className="type-xsmall text-ink-muted">--dot-ink set to the ink foreground</p>
        </div>
      </div>
    </div>
  );
}

export const spec: ComponentDocSpec = {
  name: "ambient-pattern",
  omitted: {
    api: "A CSS class has no props. dot-grid is applied, not configured; the one variable it reads is listed under Tokens.",
    states: "The ground never changes. It takes no hover, press or focus and carries no loading, success or error state.",
    keyboard: "It is a background image on its host, so it is never a tab stop and never receives a key.",
  },
  sections: [
    {
      kind: "effect",
      id: "preview",
      title: "Preview",
      label: "On muted and on ink",
      appliedAs: "dot-grid",
      description:
        "The same ground on a muted surface and on an ink figure. The dots sit far enough back that a node on top reads first; the pattern only says this is a place to work.",
      render: <DotGridSpecimen />,
      source: `<div className="dot-grid rounded-2xl bg-muted p-6">
  <div className="rounded-2xl bg-background px-4 py-3.5 shadow-sm">Node</div>
</div>

<div className="dot-grid rounded-2xl bg-ink p-6 [--dot-ink:var(--ink-fg)]">
  {/* an ink figure */}
</div>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <Note>
          There is no <Code>ambient-pattern</Code> component and there should not
          be one. The registry item is named for the capability; the class is{" "}
          <Code>dot-grid</Code>, defined in styles/utilities.css.
        </Note>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "Put dot-grid on the filled surface that holds a node graph, a canvas or a drop zone. Do not put it behind reading text: it is a ground for things you arrange, not a texture for a page.",
      language: "tsx",
      code: `<div className="dot-grid rounded-2xl bg-muted px-6 py-10 text-center">
  {/* drop zone or graph */}
</div>`,
    },
    {
      kind: "disclosure",
      id: "classes",
      title: "Classes",
      description:
        "There are no props. What varies is the surface the class is applied to.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "dot-grid",
                  v: (
                    <>
                      A <Code>radial-gradient</Code> background image of 1px
                      dots on an 18px grid, offset 9px so a dot never sits on
                      the rounded edge. It sets no fill of its own; pair it
                      with <Code>bg-muted</Code> or <Code>bg-ink</Code>.
                    </>
                  ),
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "anatomy",
      title: "Anatomy",
      blocks: [
        {
          body: (
            <ul className="type-body list-disc space-y-2 ps-5 text-muted-foreground">
              <li>
                <strong>Tiled, not anchored.</strong> The grid repeats across
                the whole host, so a larger graph simply shows more of it.
              </li>
              <li>
                <strong>Mixed, not opaque.</strong> Each dot is the foreground
                at 16%, so it follows the theme with no light or dark variant.
              </li>
              <li>
                <strong>Background only.</strong> It is a background image, so
                it never takes space in the layout or covers content.
              </li>
            </ul>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "tokens",
      title: "Tokens",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "--dot-ink",
                  v: "The dot colour before it is mixed. Defaults to --foreground; set it to var(--ink-fg) on an ink figure so the dots show on the dark ground.",
                },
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
            <ul className="type-body list-disc space-y-2 ps-5 text-muted-foreground">
              <li>
                Purely decorative. A background image is not announced and
                carries no information.
              </li>
              <li>
                Text never sits directly on the dots. Labels live on a node or
                tile with its own fill, so contrast is measured against that
                fill.
              </li>
              <li>
                Under forced colours the background image drops out and the
                plain fill remains, which is the correct result.
              </li>
            </ul>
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
            <p className="type-body text-muted-foreground">
              Not applicable. The grid is still; nothing about it moves, so
              there is nothing for the reduced-motion rule to stop.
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
        "The grid tiles at a fixed 18px step, so a wider host shows more dots rather than bigger ones.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Fixed step",
                  v: "18px at every width. The dots keep their size as the host grows, so the ground reads the same on a phone and a wide screen.",
                },
                {
                  k: "RTL",
                  v: "A symmetric grid has no reading direction; nothing mirrors.",
                },
                {
                  k: "Zoom",
                  v: "The grid is a background image inside its host and never adds to the host's size, so it cannot cause overflow at any zoom level.",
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
        {
          body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} />,
        },
      ],
    },
  ],
};
