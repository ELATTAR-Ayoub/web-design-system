import { Check, Link as LinkIcon, Sparkle } from "lucide-react";

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import { Code, Meta, Row, StateCell, StateGrid } from "@/components/ds/kit";

import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "badge",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "Three emphasis levels together: a filled chip, a tinted semantic colour, and an unfilled outline. Every variant is flat, with no gradient or shadow. The full twelve-variant set is in Variants below.",
      render: (
        <div className="flex w-full max-w-md flex-col gap-1 rounded-xl bg-muted p-2">
          {[
            ["Eclipse Vault", "Series I · 250 cards", <Badge key="a" variant="success">Available</Badge>],
            ["Origin Pulse", "Series II · 180 cards", <Badge key="b" variant="premium">Featured</Badge>],
            ["Nightfall", "Series I · 40 left", <Badge key="c" variant="warning">Limited</Badge>],
            ["Cobalt Run", "Retired", <Badge key="d" variant="outline">Sold out</Badge>],
          ].map(([title, sub, badge]) => (
            <div key={title as string} className="optical optical-lg flex items-center justify-between">
              <div className="min-w-0">
                <p className="type-body truncate text-foreground">{title as string}</p>
                <p className="type-small text-muted-foreground">{sub as string}</p>
              </div>
              {badge}
            </div>
          ))}
        </div>
      ),
      source: `<Badge>Default</Badge>
<Badge variant="success">Available</Badge>
<Badge variant="outline">Limited</Badge>`,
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
      description: "The minimal import and call.",
      language: "tsx",
      code: `import { Badge } from "@/components/ui/badge";

export function StatusChip() {
  return <Badge variant="success">Available</Badge>;
}`,
    },
    {
      kind: "showcase",
      id: "variants",
      title: "Variants",
      description:
        "Twelve variants, all uppercase optical pills with no border and no shadow. Grey is the default: default, secondary and info are muted fills, and outline is the background fill for a badge that sits on a muted surface. Only a state takes a hue: success is green, warning amber, destructive red, each as a faint tint. The accent is reserved for the solid badge (action, with premium as its alias). Inferred is the only dashed one. Ghost and link carry no fill.",
      label: "Variants",
      render: (
        <StateGrid cols={4}>
          <StateCell label="default">
            <Badge>Default</Badge>
          </StateCell>
          <StateCell label="secondary">
            <Badge variant="secondary">6 Cards</Badge>
          </StateCell>
          <StateCell label="destructive">
            <Badge variant="destructive">Sold out</Badge>
          </StateCell>
          <StateCell label="outline">
            <Badge variant="outline">Limited</Badge>
          </StateCell>
          <StateCell label="ghost">
            <Badge variant="ghost">Draft</Badge>
          </StateCell>
          <StateCell label="link" note="Renders as text">
            <Badge variant="link">Forgot password?</Badge>
          </StateCell>
          <StateCell label="action" note="Interactive / selected">
            <Badge variant="action">Selected</Badge>
          </StateCell>
          <StateCell label="premium" note="Alias of action">
            <Badge variant="premium">Featured</Badge>
          </StateCell>
          <StateCell label="success">
            <Badge variant="success">Available</Badge>
          </StateCell>
          <StateCell label="warning">
            <Badge variant="warning">Low supply</Badge>
          </StateCell>
          <StateCell label="info">
            <Badge variant="info">New set</Badge>
          </StateCell>
          <StateCell label="inferred" note="Dashed means inferred">
            <Badge variant="inferred">Inferred</Badge>
          </StateCell>
        </StateGrid>
      ),
      source: `<Badge>Default</Badge>
<Badge variant="secondary">6 Cards</Badge>
<Badge variant="destructive">Sold out</Badge>
<Badge variant="outline">Limited</Badge>
<Badge variant="ghost">Draft</Badge>
<Badge variant="action">Selected</Badge>
<Badge variant="premium">Featured</Badge>
<Badge variant="success">Available</Badge>
<Badge variant="warning">Low supply</Badge>
<Badge variant="info">New set</Badge>
<Badge variant="inferred">Inferred</Badge>`,
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description:
        "A badge reports; only a badge rendered as a link through asChild is operated, so hover, focus and press live there.",
      blocks: [
        {
          body: (
            <StateGrid cols={4}>
              <StateCell label="Rest" note="grey fill, label role">
                <Badge>Draft</Badge>
              </StateCell>
              <StateCell label="Hover" note="a link badge fills with the accent, text to the foreground">
                <Badge asChild>
                  <a href="#states">Open set</a>
                </Badge>
              </StateCell>
              <StateCell label="Focus-visible" note="the system focus ring, 2px off the pill">
                <Badge variant="outline" asChild>
                  <a href="#states">Open set</a>
                </Badge>
              </StateCell>
              <StateCell label="Selected" note="action, the one solid badge">
                <Badge variant="action">Selected</Badge>
              </StateCell>
              <StateCell label="Disabled" note="aria-disabled: dimmed, no pointer">
                <Badge asChild aria-disabled="true">
                  <a href="#states">Open set</a>
                </Badge>
              </StateCell>
              <StateCell label="Loading" note="a Spinner takes the icon slot">
                <Badge>
                  <Spinner />
                  Syncing
                </Badge>
              </StateCell>
              <StateCell label="Success" note="success hue with the status dot">
                <Badge variant="success" dot>
                  Shipped
                </Badge>
              </StateCell>
              <StateCell label="Error" note="destructive hue">
                <Badge variant="destructive" dot>
                  Failed
                </Badge>
              </StateCell>
              <StateCell label="Invalid" note="aria-invalid: the destructive ring">
                <Badge aria-invalid="true">Missing tag</Badge>
              </StateCell>
            </StateGrid>
          ),
        },
        {
          body: (
            <Meta
              items={[
                { k: "pressed", v: "A link badge keeps the accent fill while pressed. Any other badge is not operated." },
                { k: "empty", v: "N/A. A badge without a label has nothing to say; leave it out." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "A leading or trailing icon, a status dot, the lg size, and asChild for rendering as a link: the only case where Badge's hover and press styling on an [a] child actually applies. The badge is an optical pill (optical-xs on 12/16 text, 22 tall): the icon is a plain direct child, with no data-icon marker or margin, and the box insets it as far from the round end and from the text as it sits from the top, on either side. The radius is the badge's real half-height, and the text end gets back the area the round cap takes. size=\"lg\" is the 28 chip (optical-sm on 14/20 nav text, 14px glyph) for a badge that stands beside a 28 control.",
      label: "Icons, dot, size and asChild",
      render: (
        <Row>
          <Badge variant="premium">
            <Icon icon={Sparkle} size="xs" />
            Featured
          </Badge>
          <Badge variant="success">
            <Icon icon={Check} size="xs" />
            Verified
          </Badge>
          <Badge variant="warning" dot>
            Low supply
          </Badge>
          <Badge variant="success" size="lg" dot>
            In stock
          </Badge>
          <Badge variant="secondary" size="lg">
            <Icon icon={Check} size="sm" />
            Verified
          </Badge>
          <Badge variant="secondary" asChild>
            <a href="#examples">
              View source
              <Icon icon={LinkIcon} size="xs" />
            </a>
          </Badge>
        </Row>
      ),
      source: `<Badge variant="success">
  <Icon icon={Check} size="xs" />
  Verified
</Badge>

<Badge variant="warning" dot>Low supply</Badge>

// lg: the 28 chip on 14/20 nav text, for a badge that sits beside a control.
<Badge variant="success" size="lg" dot>In stock</Badge>

<Badge variant="secondary" asChild>
  <a href="/docs">
    View source
    <Icon icon={LinkIcon} size="xs" />
  </a>
</Badge>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      blocks: [
        {
          label: "Badge",
          body: (
            <Meta
              items={[
                {
                  k: "variant",
                  v: "\"default\" · \"secondary\" · \"destructive\" · \"outline\" · \"ghost\" · \"link\" · \"action\" · \"premium\" · \"success\" · \"warning\" · \"info\" · \"inferred\". Default: \"default\".",
                },
                {
                  k: "size",
                  v: "\"default\" · \"lg\". Default: \"default\". default is the 22 badge (optical-xs on the 12/16 uppercase label role, 12px glyph); lg is the 28 chip (optical-sm on 14/20 nav text, 14px glyph). 22 is the floor, so there is no smaller size. Pick a size instead of passing spacing classes.",
                },
                {
                  k: "dot",
                  v: "boolean. Default: false. A leading 6px status dot in the badge's own colour, inset by the optical box like an icon.",
                },
                {
                  k: "asChild",
                  v: "boolean. Default: false. Renders the single child via Radix Slot instead of a <span>. Used to make a Badge-styled element an <a> or <button>.",
                },
                {
                  k: "...props",
                  v: "Every other native <span> attribute (or the wrapped element's attributes, under asChild), forwarded directly. Badge adds no props beyond variant, size, dot and asChild. Do not pass px-*, py-*, gap-*, h-* or rounded-full: the spacing is derived from one block padding, and an override breaks the equal space around the icon and the text.",
                },
              ]}
            />
          ),
        },
        {
          label: "badgeVariants",
          body: (
            <p className="type-small text-muted-foreground">
              The class-variance-authority function Badge is built on (<Code>variant</Code> and <Code>size</Code>:
              default is optical-xs, 22 tall on the 12/16 label role; lg is optical-sm, 28 tall
              on 14/20 nav text). Exported so a consumer can apply the identical class set to an
              element Badge itself does not render.
            </p>
          ),
        },
        {
          label: "BadgeDot",
          body: (
            <p className="type-small text-muted-foreground">
              The status dot <Code>dot</Code> renders, exported for a badge that needs the dot
              somewhere other than first (under <Code>asChild</Code>, say). A 6px disc in the
              current colour carrying <Code>data-optical-icon</Code>, so the box insets it.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description:
        "Badge renders a <span> by default: a label with no interaction semantics of its own.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Role",
                  v: "None (a plain <span>). It carries no implicit ARIA role and is not exposed as an interactive element to assistive tech.",
                },
                {
                  k: "Accessible name",
                  v: "Its text content, read as part of the surrounding content flow, not announced as a distinct landmark or control.",
                },
                {
                  k: "Colour is never the only signal",
                  v: "success / warning / info / destructive variants carry colour and, in this system's usage (see the Table page's transaction status column), are always paired with a written word (\"Available\", \"Low supply\") rather than colour alone: Badge itself does not enforce this; it is a content requirement on every call site.",
                },
                {
                  k: "asChild",
                  v: "When wrapping an <a> or <button>, the wrapped element supplies its own role, focusability and keyboard behaviour: Badge only contributes visual styling in that mode.",
                },
                {
                  k: "aria-invalid",
                  v: "Styles a 1.5px destructive ring (no border). As with Button and Input, pair it with a written message elsewhere on the page; a boolean attribute is not itself announced as an error description.",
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
      description:
        "Badge is never independently focusable: keyboard behaviour exists only when asChild wraps a real link or button.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Plain Badge", v: "No keyboard interaction: a <span> is never in the tab sequence." },
                { k: "asChild over an <a>", v: "Standard link behaviour: Tab moves focus to it, Enter activates it. See the \"View source\" specimen under Examples." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "responsive",
      title: "Responsive",
      description:
        "Badge is an inline-fit chip with no breakpoint classes: its own width is always shrink-to-fit its label, and how a row of them behaves under a narrow viewport is entirely the responsibility of whatever layout the caller puts them in.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Sizing",
                  v: "An optical pill: one block padding (optical-xs, 0.25em) and everything else derived (side padding, gap, icon inset, the half-height radius and the round-end compensation), so it is 22 tall on 12/16 text (28 at size lg on 14/20) with or without an icon. inline-flex w-fit shrink-0 whitespace-nowrap: the label never wraps, and a badge sized for its text stays exactly that size from 375px to 1920px.",
                },
                {
                  k: "In a flex row",
                  v: "Badge itself doesn't wrap or reflow: a row of badges (as in the Preview and Variants grids above) wraps or overflows only because the parent Row/grid uses flex-wrap, which is a decision made outside Badge.",
                },
                {
                  k: "200% zoom / RTL",
                  v: "The padding is in em and the radius in lh, so doubling the text size scales the whole pill rather than clipping it; the icon inset is applied on both inline sides, so a leading or trailing icon lands the same under RTL with no marker: measured with no overflow in either case.",
                },
                {
                  k: "Measured",
                  v: "No overflow at 375, 768, 1440 or 1920px: expected for an inline element with no fixed or viewport-keyed width.",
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
