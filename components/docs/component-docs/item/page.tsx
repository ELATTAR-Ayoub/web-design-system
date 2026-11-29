import { ArrowUpRight, CircleAlert } from "lucide-react";

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Code, FORCED, Meta, Note, Panel, StateCell, StateGrid } from "@/components/ds/kit";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item";

import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "item",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "A structured list row: media, content, actions. Used for payment methods, shipment lines and settings rows. Wrap it in ItemGroup, which gives the list and each row their proper ARIA roles; Item never sets a listitem role itself, since asChild routinely turns it into a real <button> or <a>.",
      render: (
        <Panel label="Payment methods" flush>
          <ItemGroup>
            <Item>
              <ItemMedia variant="icon">
                <Icon icon={ArrowUpRight} size="md" tone="subtle" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Card ···· 4242</ItemTitle>
                <ItemDescription>Expires 04/29 · Default</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Badge variant="action">Default</Badge>
                <Button variant="ghost" size="sm">
                  Manage
                </Button>
              </ItemActions>
            </Item>
          </ItemGroup>
        </Panel>
      ),
      source: `<ItemGroup>
  <Item>
    <ItemMedia variant="icon">
      <Icon icon={ArrowUpRight} size="md" tone="subtle" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Card ···· 4242</ItemTitle>
      <ItemDescription>Expires 04/29 · Default</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Badge variant="action">Default</Badge>
      <Button variant="ghost" size="sm">Manage</Button>
    </ItemActions>
  </Item>
</ItemGroup>`,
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
      code: `import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

export function PaymentMethodRow() {
  return (
    <ItemGroup>
      <Item>
        <ItemMedia variant="icon">{/* ... */}</ItemMedia>
        <ItemContent>
          <ItemTitle>Card ···· 4242</ItemTitle>
          <ItemDescription>Expires 04/29</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="ghost" size="sm">Manage</Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  );
}`,
    },
    {
      kind: "showcase",
      id: "variants",
      title: "Variants",
      description:
        "default is transparent and only fills on hover when it is a link or button; outline and muted both sit on the bg-muted fill: outline is kept as a name, but a row is filled, never outlined. Pick the one that matches how much the row needs to separate itself from the list around it.",
      label: "variant",
      render: (
        <div className="space-y-3">
          <Item variant="default">
            <ItemContent>
              <ItemTitle>default</ItemTitle>
              <ItemDescription>bg-transparent</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>outline</ItemTitle>
              <ItemDescription>bg-muted, no border (same as muted)</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="muted">
            <ItemContent>
              <ItemTitle>muted</ItemTitle>
              <ItemDescription>bg-muted</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      ),
      source: `<Item variant="outline">
  <ItemContent>
    <ItemTitle>Row title</ItemTitle>
  </ItemContent>
</Item>`,
    },
    {
      kind: "showcase",
      id: "sizes",
      title: "Sizes",
      description:
        "Item is an optical-row, so one size class sets every space: padding, the gap to the media and the media's first-line centring: default is optical-xl, sm optical-lg, xs optical-md, and xs also drops the gap between title and description. Reach for xs inside a dense surface such as a dropdown menu, where the menu row owns the padding (in-data-[slot=dropdown-menu-content]:p-0).",
      label: "size",
      render: (
        <div className="space-y-3">
          <Item variant="outline" size="default">
            <ItemContent>
              <ItemTitle>default</ItemTitle>
              <ItemDescription>optical-xl</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="outline" size="sm">
            <ItemContent>
              <ItemTitle>sm</ItemTitle>
              <ItemDescription>optical-lg</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="outline" size="xs">
            <ItemContent>
              <ItemTitle>xs</ItemTitle>
              <ItemDescription>optical-md, no title/description gap</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      ),
      source: `<Item size="xs">
  <ItemContent>
    <ItemTitle>Row title</ItemTitle>
  </ItemContent>
</Item>`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "A list of three rows set apart by ItemSeparator rather than a border on every Item. Separator draws no line in this system (it is a transparent 8px spacer (plus ItemSeparator's my-1)) and it is decorative by default, so a list containing it stays a valid list.",
      label: "Spaced list with ItemSeparator",
      render: (
        <Panel flush>
          <ItemGroup>
            <Item>
              <ItemContent>
                <ItemTitle>Card ···· 4242</ItemTitle>
                <ItemDescription>Expires 04/29 · Default</ItemDescription>
              </ItemContent>
            </Item>
            <ItemSeparator />
            <Item>
              <ItemContent>
                <ItemTitle>Debit card ···· 2087</ItemTitle>
                <ItemDescription>Expires 11/27</ItemDescription>
              </ItemContent>
            </Item>
            <ItemSeparator />
            <Item>
              <ItemContent>
                <ItemTitle>USDC wallet</ItemTitle>
                <ItemDescription>0xA71c…4F2b · Arbitrum</ItemDescription>
              </ItemContent>
            </Item>
          </ItemGroup>
        </Panel>
      ),
      source: `<ItemGroup>
  <Item><ItemContent><ItemTitle>Card ···· 4242</ItemTitle></ItemContent></Item>
  <ItemSeparator />
  <Item><ItemContent><ItemTitle>Debit card ···· 2087</ItemTitle></ItemContent></Item>
</ItemGroup>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      blocks: [
        {
          label: "Item",
          body: (
            <Meta
              items={[
                { k: "variant", v: '"default" | "outline" | "muted". Default: "default".' },
                { k: "size", v: '"default" | "sm" | "xs". Default: "default". The optical size of the row: optical-xl, optical-lg and optical-md. Never add px-*, py-* or gap-* to an Item: pick a size.' },
                { k: "aria-* states", v: "The row reads its state from ARIA rather than props: aria-current=\"page\" and aria-selected fill it bg-muted, aria-disabled dims it to 40% and stops pointer events, aria-busy shows the progress cursor, aria-invalid draws the 1.5px destructive ring. As a link or button (asChild) it also fills bg-accent on hover and press, and a disabled button dims the same way." },
                { k: "asChild", v: "boolean. Default: false. Renders via Radix Slot instead of a <div>: a payment row that is itself a <button> or <a>." },
                { k: "...props", v: "Every other native <div> attribute (or the wrapped element's, under asChild), forwarded directly." },
              ]}
            />
          ),
        },
        {
          label: "ItemMedia",
          body: (
            <Meta
              items={[
                { k: "variant", v: '"default" | "icon" | "image". Default: "default". icon is the optical marker of the row: glyph-md (16px) sets --icon-size, the glyph fills it, and the media carries data-optical-icon so the optical-row centres it on the first line of the title, as far from the edge as from the text, however far the description wraps (glyph-* on the media resizes it); image sizes the media box itself (size-10, stepping down with the parent Item\'s size) and clips a child <img> to cover it, at the radius the row hands down (rounded-inner): md (8) at default and sm, where the row inset reaches its 10px corner and the media takes the ladder step below it; 10 − 6 = 4 at xs, where the corners still share a curve.' },
              ]}
            />
          ),
        },
        {
          label: "ItemContent / ItemTitle / ItemDescription",
          body: (
            <Meta
              items={[
                { k: "ItemContent", v: "Flexes to fill remaining width. A second ItemContent in the same Item becomes flex-none rather than sharing the space." },
                { k: "ItemTitle", v: "line-clamp-1: a title never wraps to a second line." },
                { k: "ItemDescription", v: "line-clamp-2, and renders as a <p>." },
              ]}
            />
          ),
        },
        {
          label: "ItemActions / ItemHeader / ItemFooter",
          body: (
            <Meta
              items={[
                { k: "ItemActions", v: "A trailing flex row for buttons and badges (see the Preview specimen)." },
                { k: "ItemHeader / ItemFooter", v: "Each basis-full and justify-between, for a row whose content wraps onto more than one line, with a header or footer strip that spans the full width." },
              ]}
            />
          ),
        },
        {
          label: "ItemGroup / ItemSeparator",
          body: (
            <Meta
              items={[
                { k: "ItemGroup", v: "role=\"list\", and wraps each real child in its own role=\"listitem\" div: see Accessibility below for why this lives on the group rather than on Item." },
                { k: "ItemSeparator", v: "Separator (a transparent h-2 spacer, no line) with orientation=\"horizontal\" and my-1, passed through ItemGroup's child-wrapping untouched since Separator is already decorative (role=\"none\")." },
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
        "Item is a layout row, not a control: hover, press and focus-visible only paint when it wraps something interactive, but the row states it reads from ARIA (current, disabled, busy, invalid) paint on any Item.",
      blocks: [
        {
          body: (
            <StateGrid cols={4}>
              <StateCell label="rest">
                <Item variant="outline" className="w-full">
                  <ItemContent>
                    <ItemTitle>Row title</ItemTitle>
                  </ItemContent>
                </Item>
              </StateCell>
              <StateCell label="hover" note="asChild over a button or link: the accent fill">
                <Item variant="outline" asChild className={`w-full ${FORCED.hover}`}>
                  <button type="button">
                    <ItemContent>
                      <ItemTitle>Row title</ItemTitle>
                    </ItemContent>
                  </button>
                </Item>
              </StateCell>
              <StateCell label="focus-visible" note="asChild: the focus ring on keyboard focus">
                <Item variant="outline" asChild className={`w-full ${FORCED.focus}`}>
                  <button type="button">
                    <ItemContent>
                      <ItemTitle>Row title</ItemTitle>
                    </ItemContent>
                  </button>
                </Item>
              </StateCell>
              <StateCell label="current" note='aria-current="page"'>
                <Item asChild className="w-full">
                  <a href="#states" aria-current="page">
                    <ItemContent>
                      <ItemTitle>Row title</ItemTitle>
                    </ItemContent>
                  </a>
                </Item>
              </StateCell>
              <StateCell label="disabled" note="aria-disabled · 40%">
                <Item variant="outline" aria-disabled="true" className="w-full">
                  <ItemContent>
                    <ItemTitle>Row title</ItemTitle>
                  </ItemContent>
                </Item>
              </StateCell>
              <StateCell label="loading" note="aria-busy · Spinner as the marker">
                <Item variant="outline" aria-busy="true" className="w-full">
                  <ItemMedia variant="icon">
                    <Spinner aria-hidden />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Row title</ItemTitle>
                    <ItemDescription>Checking the card…</ItemDescription>
                  </ItemContent>
                </Item>
              </StateCell>
              <StateCell label="error" note="aria-invalid · the reason in the row">
                <Item variant="outline" aria-invalid="true" className="w-full">
                  <ItemMedia variant="icon">
                    <Icon icon={CircleAlert} tone="error" />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Card ···· 4242</ItemTitle>
                    <ItemDescription>Expired 04/24. Add a new card.</ItemDescription>
                  </ItemContent>
                </Item>
              </StateCell>
            </StateGrid>
          ),
        },
        {
          body: (
            <Note tone="action" title="Reading the N/A rows">
              <p>
                <strong>hover</strong>, <strong>pressed</strong> and{" "}
                <strong>focus-visible</strong> only paint when Item is itself a
                link or button via <Code>asChild</Code>: the base class gates
                its bg-accent hover and press on <Code>[a]</Code> /{" "}
                <Code>[button]</Code>. A plain <Code>{"<div>"}</Code> Item is not
                focusable and has nothing to hover into.
              </p>
              <p className="mt-2">
                <strong>current</strong>, <strong>disabled</strong>,{" "}
                <strong>loading</strong> and <strong>error</strong> come from
                ARIA on the row (there are no props for them), so the state a
                screen reader hears is the state the row draws. Under{" "}
                <Code>asChild</Code> over a real <Code>{"<button disabled>"}</Code>{" "}
                the same 40% dim applies. <strong>success</strong> is N/A: a row
                has no outcome of its own; a confirmation belongs to a toast or
                the row&rsquo;s description.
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
        "ItemGroup renders role=\"list\" and wraps each child in role=\"listitem\" itself; Item never sets that role directly.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Why the group wraps, not Item",
                  v: "Item asChild is routinely a real <button> or <a>, and an explicit listitem role on Item would clobber that control's own semantics: <li><a> is the shape HTML uses for exactly this reason.",
                },
                {
                  k: "Conditional children",
                  v: "ItemGroup guards against React.Children.map running its callback for null, undefined and false as well as real elements: a {condition && <Item/>} that evaluates false is skipped rather than wrapped as an empty announced listitem.",
                },
                {
                  k: "ItemSeparator inside the list",
                  v: "Passed through without a listitem wrapper: Separator already renders role=\"none\" by default, and a list may contain non-listitem children like a visual divider.",
                },
                {
                  k: "Accessible name",
                  v: "Comes from ItemTitle's text content read in document order; there is no separate accessible-name prop on Item itself.",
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
        "Item itself places no element in the tab sequence: keyboard behaviour comes from whatever asChild wraps, or from elements placed in ItemActions.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Plain Item", v: "No keyboard interaction, nothing focusable unless ItemActions holds a control." },
                { k: "asChild over a button/link", v: "Standard Tab / Enter / Space behaviour of the wrapped element, unchanged by Item." },
                { k: "ItemActions", v: "Each action (a Button, a link) is reached in document order after the row's own content, same as any other inline control." },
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
      blocks: [
        {
          body: (
            <p className="type-small text-muted-foreground">
              Item is an <Code>optical-row</Code> with <Code>flex-wrap</Code>: content wraps onto
              a second line at narrow widths rather than overflowing, and{" "}
              <Code>ItemHeader</Code> / <Code>ItemFooter</Code> (
              <Code>basis-full</Code>) are the pieces meant to carry that
              wrapped content across the row&rsquo;s full width.
            </p>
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
