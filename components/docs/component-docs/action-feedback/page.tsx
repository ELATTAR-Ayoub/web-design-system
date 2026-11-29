import { Button } from "@/components/ui/button";
import { Code, Meta, Note, Row, StateCell, StateGrid } from "@/components/ds/kit";
import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import { meta } from "./meta";

function ActionFeedbackSpecimen() {
  return (
    <Row>
      <Button>Publish</Button>
      <Button variant="secondary">Save draft</Button>
      <Button variant="ghost">Cancel</Button>
    </Row>
  );
}

export const spec: ComponentDocSpec = {
  name: "action-feedback",
  omitted: {
    api: "press is a CSS transition class, not a component; it takes no props. What it animates is listed under Classes.",
    keyboard: "press never intercepts focus or a key. The host, most often Button, owns its keyboard behaviour and its focus ring.",
    responsive: "A transition has no size. The control reflows exactly as it would without the class.",
  },
  sections: [
    {
      kind: "effect",
      id: "preview",
      title: "Effect",
      description:
        "Three buttons, one feel. The primary pill darkens a little and rises 1px on hover; the filled and ghost buttons step to the accent fill. Colour moves at 240ms and the 1px rise at 420ms, both on the same ease-out curve.",
      appliedAs: "press",
      render: <ActionFeedbackSpecimen />,
      source: `<Button>Publish</Button>
<Button variant="secondary">Save draft</Button>
<Button variant="ghost">Cancel</Button>`,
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
        "Button already wears press. Add it to any other clickable surface, such as a row, a card link or a node, so every control in the product answers the pointer at the same speed.",
      language: "tsx",
      code: `// The box is optical (one size class, no hand padding); press only adds the feel.
<a className="press optical optical-lg rounded-lg bg-muted type-nav hover:bg-accent">
  Open run
</a>`,
    },
    {
      kind: "disclosure",
      id: "classes",
      title: "Classes",
      description:
        "One transition class. The hover change itself is written on the host, so each control picks its own rest and hover fills.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "press",
                  v: "Transitions background, border and text colour at --duration-fast (240ms), and transform, shadow, filter and opacity at --duration-normal (420ms), all on --ease-enter.",
                },
                {
                  k: "Primary hover",
                  v: (
                    <>
                      The action fill darkens to 92% brightness and lifts{" "}
                      <Code>-translate-y-px</Code>. That 1px rise is the only
                      movement any control makes.
                    </>
                  ),
                },
                {
                  k: "Filled and ghost hover",
                  v: "bg-muted or transparent steps to bg-accent; ghost text steps from muted to foreground.",
                },
                {
                  k: "Press",
                  v: "Nothing shrinks. The control keeps its hover look until release; there is no squash, overshoot or glow.",
                },
                {
                  k: "press-grow",
                  v: "The same transition plus padding and gap, for a control that changes shape when its state changes.",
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
            <p className="type-body text-muted-foreground">
              The feedback is a courtesy, not the signal. What a control does
              is carried by its label, and keyboard users get a visible focus
              ring from the host that press never removes or delays.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description:
        "The class shapes how a control moves between its states. The states themselves belong to the host.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "rest",
                  v: "The host's own fill: bg-action for the primary pill, bg-muted for a filled button, transparent for ghost.",
                },
                {
                  k: "hover",
                  v: "Colour eases to the hover fill over 240ms; the primary pill also rises 1px over 420ms.",
                },
                {
                  k: "press (:active)",
                  v: "No change beyond hover. Nothing shrinks on press.",
                },
                {
                  k: "focus-visible / disabled / loading",
                  v: "Owned by the host. Button shows a focus ring and drops to 40% opacity when disabled; press only smooths the change.",
                },
              ]}
            />
          ),
        },
        {
          label: "The host states press smooths",
          body: (
            <StateGrid cols={3}>
              <StateCell label="rest" note="Hover it: colour at 240ms, the 1px rise at 420ms">
                <Button>Publish</Button>
              </StateCell>
              <StateCell label="loading" note="Button loading · the spinner takes the icon slot; nothing moves">
                <Button loading>Publish</Button>
              </StateCell>
              <StateCell label="disabled" note="40% opacity · press never animates it">
                <Button disabled>Publish</Button>
              </StateCell>
            </StateGrid>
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
            <Note tone="action" title="The rise goes, the colour stays">
              <p>
                Under <Code>prefers-reduced-motion</Code> the blanket rule in
                motion.css cuts every transition to an instant change. The
                control still takes its hover colour, so the reader still sees
                which control is under the pointer; only the movement is gone.
              </p>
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
