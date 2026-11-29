import { Heart, PackageOpen, Search, Share2, Trash2, Wallet } from "lucide-react";

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import { Button, ButtonLabel } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Code, Meta, Note, Row, StateCell, StateGrid } from "@/components/ds/kit";

import { OpenPackSpecimen } from "./button-open-pack-specimen";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "button",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "Press Open Pack: it loads with Button's own loading prop, then a pull reveals below it — the same round trip a real action takes, not a lone element in space. Every size and state gets its own static specimen further down the page — see Variants and Sizes below.",
      label: "Open a pack",
      render: <OpenPackSpecimen />,
      source: `"use client";

import { useState } from "react";
import { PackageOpen } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const PULLS = [
  { name: "Voidwing Ascendant", rarity: "Legendary", value: "$248.00" },
  { name: "Emberlash Prime", rarity: "Epic", value: "$64.00" },
  { name: "Tidecaller", rarity: "Rare", value: "$12.00" },
];

export function OpenPackSpecimen() {
  const [status, setStatus] = useState<"idle" | "opening" | "done">("idle");
  const [pull, setPull] = useState<typeof PULLS[number] | null>(null);

  async function openPack() {
    setStatus("opening");
    setPull(null);
    await new Promise((r) => setTimeout(r, 1100));
    const result = PULLS[Math.floor(Math.random() * PULLS.length)];
    setPull(result);
    setStatus("done");
    toast.success(\`Pulled \${result.name} — \${result.value}\`);
  }

  return (
    <div className="text-center">
      <Button size="lg" variant="premium" loading={status === "opening"} onClick={openPack}>
        {status === "opening" ? "Opening" : (
          <>
            <Icon icon={PackageOpen} size="sm" tone="inherit" />
            Open Pack
          </>
        )}
      </Button>
      {pull && status === "done" && (
        <div className="rounded-xl bg-muted p-5 text-left">
          <p className="type-h4 text-foreground">{pull.name}</p>
          <Badge variant="premium">{pull.rarity}</Badge>
          <p className="type-number-lg text-foreground">{pull.value}</p>
        </div>
      )}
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
      description: "The minimal import and call.",
      language: "tsx",
      code: `import { Button } from "@/components/ui/button";

export function DepositAction() {
  return (
    <Button variant="premium" size="lg">
      Deposit Funds
    </Button>
  );
}`,
    },
    {
      kind: "showcase",
      id: "variants",
      title: "Variants",
      description:
        "Seven variants, ordered by emphasis. Only one primary button should be visible in any single decision area; if two compete, the user cannot tell what the screen wants. The primary pill is the action accent; everything else is grey.",
      label: "Variants",
      render: (
        <StateGrid cols={4}>
          <StateCell label="default" note="Primary action. The accent.">
            <Button>Open Pack</Button>
          </StateCell>
          <StateCell label="premium" note="Alias of default.">
            <Button variant="premium">Deposit Funds</Button>
          </StateCell>
          <StateCell label="secondary" note="Neutral, beside a primary.">
            <Button variant="secondary">View Hits</Button>
          </StateCell>
          <StateCell label="outline" note="Must not compete.">
            <Button variant="outline">Filters</Button>
          </StateCell>
          <StateCell label="ghost" note="Toolbars, dismissals.">
            <Button variant="ghost">Skip</Button>
          </StateCell>
          <StateCell label="destructive" note="Sell back, delete.">
            <Button variant="destructive">Sell All</Button>
          </StateCell>
          <StateCell label="link" note="Inline text action.">
            <Button variant="link">Forgot password?</Button>
          </StateCell>
          <StateCell label="premium + caps" note="Hero CTA treatment.">
            <Button variant="premium" emphasis="caps">
              Claim Reward
            </Button>
          </StateCell>
        </StateGrid>
      ),
      source: `<Button>Open Pack</Button>
<Button variant="premium">Deposit Funds</Button>
<Button variant="secondary">View Hits</Button>
<Button variant="outline">Filters</Button>
<Button variant="ghost">Skip</Button>
<Button variant="destructive">Sell All</Button>
<Button variant="link">Forgot password?</Button>
<Button variant="premium" emphasis="caps">Claim Reward</Button>`,
    },
    {
      kind: "showcase",
      id: "sizes",
      title: "Sizes",
      description:
        "Sizes are optical, not fixed heights. Each size sets one input, the block padding (optical-sm to optical-xl, styles/utilities.css); the side padding, the icon-to-text gap, the icon's inset and the pill radius are all derived from it, so the visible space above, beside and between is equal with the icon on either side or alone. At 14/20 text: xs 28, sm 32, default 40. lg and xl set 18/28 text and land at about 43 and 54. The icon ladder uses the same classes, so with only a glyph inside the box comes out square: icon-xs 28, icon-sm 32, icon 40, icon-lg 44. An outline button at the default size is 32, the quiet .btn. Never pass px-*, gap-*, h-* or size-* to change it: pick another size.",
      label: "Sizes",
      render: (
        <div className="space-y-6">
          <Row align="end">
            <div className="text-center">
              <Button size="xs">Extra small</Button>
              <p className="type-small mt-3 text-muted-foreground">xs · 28px</p>
            </div>
            <div className="text-center">
              <Button size="sm">Small</Button>
              <p className="type-small mt-3 text-muted-foreground">sm · 32px</p>
            </div>
            <div className="text-center">
              <Button>Medium</Button>
              <p className="type-small mt-3 text-muted-foreground">default · 40px</p>
            </div>
            <div className="text-center">
              <Button size="lg">Large</Button>
              <p className="type-small mt-3 text-muted-foreground">lg · ≈43px, 18/28 text</p>
            </div>
            <div className="text-center">
              <Button size="xl">Hero</Button>
              <p className="type-small mt-3 text-muted-foreground">xl · ≈54px, 18/28 text</p>
            </div>
          </Row>
          <Row align="end" className="pt-6">
            <div className="text-center">
              <Button size="icon-xs" variant="ghost" aria-label="Search, extra small">
                <Icon icon={Search} size="xs" tone="inherit" />
              </Button>
              <p className="type-small mt-3 text-muted-foreground">icon-xs · 28px</p>
            </div>
            <div className="text-center">
              <Button size="icon-sm" variant="ghost" aria-label="Search, small">
                <Icon icon={Search} size="sm" tone="inherit" />
              </Button>
              <p className="type-small mt-3 text-muted-foreground">icon-sm · 32px</p>
            </div>
            <div className="text-center">
              <Button size="icon" variant="outline" aria-label="Search">
                <Icon icon={Search} size="md" tone="inherit" />
              </Button>
              <p className="type-small mt-3 text-muted-foreground">icon · 40px, square</p>
            </div>
            <div className="text-center">
              <Button size="icon-lg" aria-label="Search, large">
                <Icon icon={Search} size="lg" tone="inherit" />
              </Button>
              <p className="type-small mt-3 text-muted-foreground">icon-lg · 44px, the touch floor</p>
            </div>
          </Row>
        </div>
      ),
      source: `<Button size="xs">Extra small</Button>
<Button size="sm">Small</Button>
<Button>Medium</Button>
<Button size="lg">Large</Button>
<Button size="xl">Hero</Button>

<Button size="icon" variant="outline" aria-label="Search">
  <Icon icon={Search} size="md" tone="inherit" />
</Button>`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "Icon placement, icon-only buttons, and ButtonLabel for a label that must truncate rather than wrap.",
      label: "Icons and constrained labels",
      render: (
        <div className="space-y-6">
          <Row>
            <Button>
              <Icon icon={PackageOpen} size="sm" tone="inherit" />
              Open Pack
            </Button>
            <Button variant="premium">
              <Icon icon={Wallet} size="sm" tone="inherit" />
              Deposit Funds
            </Button>
            <Button variant="destructive">
              <Icon icon={Trash2} size="sm" tone="inherit" />
              Sell Selected
            </Button>
          </Row>
          <Row>
            <Button size="icon-sm" variant="ghost" aria-label="Search packs">
              <Icon icon={Search} size="sm" tone="inherit" />
            </Button>
            <Button size="icon" variant="outline" aria-label="Add to favourites">
              <Icon icon={Heart} size="md" tone="inherit" />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Share pull">
              <Icon icon={Share2} size="md" tone="inherit" />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Favourite this card">
              <Icon icon={Heart} size="md" tone="action" />
            </Button>
          </Row>
          <p className="type-small text-muted-foreground">
            The last icon-only button above marks its glyph with the{" "}
            <Code>action</Code> tone: a favourited card is a selected item, and
            a selected mark is the one job the accent has outside the primary pill.
          </p>
          <div className="max-w-40">
            <Button className="w-full" variant="outline">
              <ButtonLabel>A label long enough to truncate inside a narrow button</ButtonLabel>
            </Button>
          </div>
        </div>
      ),
      source: `<Button size="icon" variant="outline" aria-label="Add to favourites">
  <Icon icon={Heart} size="md" tone="inherit" />
</Button>

<Button size="icon" variant="ghost" aria-label="Favourite this card">
  <Icon icon={Heart} size="md" tone="action" />
</Button>

<Button variant="outline" className="w-40">
  <ButtonLabel>A label long enough to truncate inside a narrow button</ButtonLabel>
</Button>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API Reference",
      description: "Button, ButtonLabel and the buttonVariants config they share.",
      blocks: [
        {
          label: "Button",
          body: (
            <Meta
              items={[
                {
                  k: "variant",
                  v: "\"default\" · \"premium\" · \"secondary\" · \"outline\" · \"ghost\" · \"destructive\" · \"link\". Default: \"default\".",
                },
                {
                  k: "size",
                  v: "\"xs\" · \"sm\" · \"default\" · \"lg\" · \"xl\" · \"icon-xs\" · \"icon-sm\" · \"icon\" · \"icon-lg\". Default: \"default\".",
                },
                {
                  k: "emphasis",
                  v: "\"none\" · \"caps\". \"caps\" sets the type-cta role (semibold) for headline and money CTAs, in place of the size's role. Default: \"none\".",
                },
                {
                  k: "loading",
                  v: "boolean. Default: false. Puts a Spinner ahead of the content (it is the box's optical icon, so the spacing holds), sets aria-busy and data-loading and disables the button. The label stays, so the control keeps its shape and only gains the icon slot.",
                },
                {
                  k: "asChild",
                  v: "boolean. Default: false. Renders the single child via Radix Slot instead of a <button> — for a link that must look like a button. The loading spinner and disabled-from-loading logic are skipped in this mode, since there is no <button> to disable.",
                },
                {
                  k: "disabled",
                  v: "boolean, native <button> prop. Combined with loading: the element is disabled when either is true.",
                },
                {
                  k: "...props",
                  v: "Every other native <button> attribute (onClick, type, aria-*, etc.), forwarded directly.",
                },
              ]}
            />
          ),
        },
        {
          label: "ButtonLabel",
          body: (
            <Meta
              items={[
                {
                  k: "(all)",
                  v: "React.ComponentProps<\"span\">. A text slot (data-slot=\"button-label\") with min-w-0 and truncate applied, for a label that must ellipsis instead of forcing the control wider or wrapping to a second line. Button already wraps a plain string or number child in one; use it directly for a label built from nodes.",
                },
              ]}
            />
          ),
        },
        {
          label: "buttonVariants",
          body: (
            <p className="type-small text-muted-foreground">
              The class-variance-authority function Button is built on
              (<Code>variant</Code>, <Code>size</Code>, <Code>emphasis</Code>). Exported so a
              consumer can style a non-button element — an anchor rendered without{" "}
              <Code>asChild</Code>, for instance — with the identical visual treatment.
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
        "Hover, focus and press are live below — interact with them directly.",
      blocks: [
        {
          body: (
            <StateGrid cols={5}>
              <StateCell label="rest">
                <Button>Open Pack</Button>
              </StateCell>
              <StateCell label="hover" note="Hover it">
                <Button>Open Pack</Button>
              </StateCell>
              <StateCell label="focus-visible" note="Tab to it">
                <Button>Open Pack</Button>
              </StateCell>
              <StateCell label="pressed" note="Click and hold">
                <Button>Open Pack</Button>
              </StateCell>
              <StateCell label="loading" note="spinner ahead of the label, aria-busy">
                <Button loading>Open Pack</Button>
              </StateCell>
              <StateCell label="disabled" note="40% opacity, exempt from contrast">
                <Button disabled>Open Pack</Button>
              </StateCell>
              <StateCell label="error" note="aria-invalid">
                <Button aria-invalid>Open Pack</Button>
              </StateCell>
            </StateGrid>
          ),
        },
        {
          body: (
            <Note tone="action" title="Reading the N/A rows">
              <p>
                <strong>success</strong> is N/A: a Button has no completion state of its own
                to draw. The action it triggers is synchronous from the button&rsquo;s point of
                view — press in, press out — and the outcome (a toast, a navigation, a
                dialog closing) is owned by whatever the press caused, not by the control
                itself. See <Code>toaster</Code> and <Code>dialog</Code> for the outcome
                half of the two-signal pattern.
              </p>
              <p className="mt-2">
                <strong>empty</strong> is N/A for the same reason a control can never be
                empty: emptiness describes a collection or a region with nothing in it, and
                a Button either renders its label/icon or it does not render at all.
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
        "Button is a real <button> (or, with asChild, whatever element it wraps), so focus, activation and the disabled state come from the platform rather than being reimplemented.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Role", v: "button (native). No role attribute is set or needed." },
                {
                  k: "Accessible name",
                  v: "The rendered text content by default. An icon-only button (no visible text) must be given an explicit aria-label — the icon alone announces nothing.",
                },
                {
                  k: "State announcements",
                  v: "loading sets aria-busy=\"true\" and disables the control, so assistive tech reports the button as unavailable rather than silently ignoring a second press. aria-invalid is exposed for a button acting inside form validation.",
                },
                {
                  k: "Focus order",
                  v: "Tab order follows document order. A disabled (or loading) button is removed from the tab sequence, matching native <button disabled>.",
                },
                {
                  k: "Target size",
                  v: "icon-lg is 44px, exactly --size-target-min, and xl (≈54px) clears it; default (40px) and lg (≈43px) sit just under and take their target from the surrounding row. xs (28px) and sm (32px) are dense/internal-only precisely because they sit under the floor — RULES reserves them for chips inside a combobox or attachment, never a standalone target.",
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
                { k: "Tab / Shift+Tab", v: "Moves focus to and from the button in document order." },
                { k: "Space", v: "Activates the button (native <button> behaviour)." },
                { k: "Enter", v: "Activates the button (native <button> behaviour)." },
                {
                  k: "During loading",
                  v: "The control is disabled, so it is skipped by Tab and neither Space nor Enter can re-fire it — the platform-level guard against a double submit.",
                },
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
        "Button has no breakpoint classes of its own — size is a caller-chosen prop, fixed at every viewport, and the label is what actually adapts to a narrow box.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Optical heights",
                  v: "Every size step is one optical class with no sm:/md:/lg: variant: the height is two block paddings plus one line box, never a min-h-* — a button does not shrink itself at a narrow viewport; a caller reaching for a smaller control on mobile passes a smaller size explicitly.",
                },
                {
                  k: "Width and truncation",
                  v: "min-w-0 max-w-full shrink-0 whitespace-nowrap lets a Button shrink inside a narrow flex or grid parent without wrapping its label to a second line; ButtonLabel adds truncate for a label that must ellipsis rather than force the control wider — see the constrained-label specimen under Examples.",
                },
                {
                  k: "Target size at 200% zoom",
                  v: "The padding is in em and the box in lh, so under 200% text zoom the whole button scales with its text and every derived space keeps its ratio; the label truncates rather than wraps if it no longer fits, per Width and truncation above.",
                },
                {
                  k: "RTL",
                  v: "The optical box is order-free: the icon's inset is applied on both inline sides, so a leading or trailing icon, in LTR or RTL, lands the same distance from the edge and the text without a mirrored variant.",
                },
                {
                  k: "Measured",
                  v: "No overflow at 375, 768, 1440 or 1920px, no overflow under 200% text zoom, and no overflow under RTL.",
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
