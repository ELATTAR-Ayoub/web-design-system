import { Code, Meta, Note, Row } from "@/components/ds/kit";
import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

import { meta } from "./meta";
import { PressKeyboardDemo } from "./keyboard-press-demo";

function PressSpecimen() {
  return (
    <Row>
      <Button type="button" variant="outline">
        Button
      </Button>
      <Badge
        variant="outline"
        tabIndex={0}
        role="button"
        className="press cursor-pointer"
      >
        Badge
      </Badge>
      <div
        role="button"
        tabIndex={0}
        className="press optical optical-lg w-32 rounded-md bg-muted type-small text-foreground outline-none hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Row
      </div>
      <Card
        role="button"
        tabIndex={0}
        className="press w-32 cursor-pointer px-4 outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="type-small text-foreground">Card</span>
      </Card>
    </Row>
  );
}

export const spec: ComponentDocSpec = {
  name: "press",
  omitted: {
    api: "press is CSS, not a component — it takes no prop. The full contract (what it transitions, the scale, the durations and easing it reads) is already the Classes table above.",
    responsive: "A transition list has no breakpoint, no text, and nothing that reflows — it eases the same changes at 375px as at 1920px, on whatever size the host element already is.",
  },
  sections: [
    {
      kind: "effect",
      id: "preview",
      title: "Effect",
      description:
        "Hover any of these — every colour change eases at the same hover step, because they all wear press. Button carries press built in; the badge, row and card wear it explicitly. Nothing shrinks when you hold one down: the click feel is the transition, not a squash.",
      appliedAs: "press · press · press · press",
      render: <PressSpecimen />,
      source: `<Button variant="outline">Button</Button>
<Badge variant="outline" className="press cursor-pointer">Badge</Badge>
<div role="button" tabIndex={0} className="press optical optical-lg rounded-md bg-muted hover:bg-accent">Row</div>
<Card role="button" tabIndex={0} className="press cursor-pointer hover:bg-accent">Card</Card>`,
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
        "The class alone is only the transition. A real target still needs a real element, its own hover and focus-visible looks, and the 44px minimum target — nothing here is inert markup made clickable by CSS.",
      language: "tsx",
      code: `<button
  type="button"
  onClick={onSelect}
  className="press flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
>
  <Avatar ... />
</button>`,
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
                {
                  k: "press",
                  v: "One transition list for everything clickable: background-color, border-color and color over --duration-fast (240ms, the hover step); transform, box-shadow, filter and opacity over --duration-normal (420ms); all on --ease-enter. It draws no state of its own — no :active scale, no hover rule. The only movement in the system is the filled Button's 1px rise on hover (button.tsx), which press eases. press-grow is the same list plus padding and gap, for a control that changes shape with its state.",
                },
                {
                  k: "Tokens read",
                  v: "--duration-normal, --duration-fast, --ease-enter.",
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
      description: "press has no state of its own: it decides how fast the host's own state changes arrive, never what they look like.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "rest", v: "The transition sits idle — every specimen above until hovered." },
                { k: "hover / focus-visible", v: "The host's own hover fill (hover:bg-accent on the row and card, the Button's variant fill) and focus ring ease in over the transition press declares; press supplies neither look." },
                { k: "active (pressed)", v: "Nothing drawn — nothing shrinks on press. A host that wants a held look styles :active or [data-pressed] itself and press eases it (see Keyboard)." },
                { k: "disabled / loading / success / error / empty", v: "N/A — a transition has no data and nothing to disable; those looks belong to the host component, which press merely eases." },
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
              The class carries none of this on its own — it is purely a
              transform on :active. Use a real <Code>button</Code> or{" "}
              <Code>a</Code> element (never a <Code>div</Code> with an onClick)
              so keyboard activation, the accessible role and the native focus
              behaviour come for free, add a visible focus-visible: ring, and
              keep the target at or above --size-target-min (44px) — extending
              the hit area with padding or an ::after inset rather than
              shrinking the class&rsquo;s effect if the drawn control is smaller.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "keyboard",
      title: "Keyboard",
      description:
        "Measured twice, with two answers — which is the finding.",
      blocks: [
        {
          body: (
            <>
              <p className="type-body text-muted-foreground">
                <Code>press</Code> draws nothing on <Code>:active</Code>, so a
                keyboard press and a pointer press feel the same: whatever the
                host changes eases over the same tokens. A host that wants a
                held look has one catch — a keyboard press does not reliably
                produce <Code>:active</Code> (a host that is not a real{" "}
                <Code>{`<button>`}</Code>, such as an anchor or a{" "}
                <Code>role=&quot;button&quot;</Code> div, gets none from any
                browser), so it should style <Code>[data-pressed]</Code> beside{" "}
                <Code>:active</Code> and set the attribute itself.
              </p>
              <p className="type-body mt-3 text-muted-foreground">
                What CSS cannot know is when a key is down — the host supplies
                that: <Code>onKeyDown</Code> / <Code>onKeyUp</Code> for Space and
                Enter set and clear the attribute, and <Code>onBlur</Code> clears
                it. The button below is exactly that: the three handlers and a{" "}
                <Code>data-pressed:bg-accent</Code> fill, which press eases in.
                Try it: Tab to the button, hold Space.
              </p>
              <div className="mt-4">
                <PressKeyboardDemo />
              </div>
            </>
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
              press is a set of fixed-duration transitions, never a loop —
              the blanket prefers-reduced-motion rule collapses their duration
              to 0.01ms, so every state change still happens, just without
              the easing or the travel of the 1px hover rise. Nothing is lost: the resting and
              pressed states are both still reachable and visually distinct.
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
