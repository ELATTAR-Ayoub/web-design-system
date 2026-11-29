import { CircleAlert } from "lucide-react";

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Code, FORCED, Meta, Note, Panel, PanelGrid, Row, StateCell, StateGrid } from "@/components/ds/kit";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";

import { PaginationShowcase } from "./pagination-showcase";
import { meta } from "./meta";

const PAGE_THREE = ["Mystic Surge #17", "Shadow Core #18", "Celestial Strike #19", "Origin Pulse #20"];

// The pack-grid pager, frozen: page 2 is shown, page 3 has been asked for.
function PackPager({ requested }: { requested?: boolean }) {
  return (
    <Pagination className="mt-5">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#states" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#states">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#states" isActive={!requested}>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#states" isActive={requested} aria-busy={requested || undefined}>
            3
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#states" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export const spec: ComponentDocSpec = {
  name: "pagination",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "The pack grid actually pages: a number, Previous or Next changes both the rows and \"Showing X–Y of 184\". Load-more is used for the live feed instead, because that list grows from the top.",
      render: (
        <Panel label="Pack grid pagination">
          <PaginationShowcase />
        </Panel>
      ),
      source: `"use client";
const [page, setPage] = useState(2);
const rows = packsForPage(page); // 8 names, sliced from an in-memory list of 184

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious
        href="#preview"
        disabled={page === 1}
        onClick={(e) => { e.preventDefault(); setPage((p) => p - 1); }}
      />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink
        href="#preview"
        isActive={page === 1}
        onClick={(e) => { e.preventDefault(); setPage(1); }}
      >
        1
      </PaginationLink>
    </PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem>
      <PaginationNext
        href="#preview"
        disabled={page === totalPages}
        onClick={(e) => { e.preventDefault(); setPage((p) => p + 1); }}
      />
    </PaginationItem>
  </PaginationContent>
</Pagination>
<p>Showing {start}–{end} of 184 packs</p>`,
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
      code: `import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export function PackGridPagination({ page }: { page: number }) {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href={\`?page=\${page - 1}\`} disabled={page === 1} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href={\`?page=\${page}\`} isActive>
            {page}
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href={\`?page=\${page + 1}\`} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "On the first page, Previous cannot act, and now it can say so. Load-more is the right pattern for a feed that grows from the top instead of a fixed grid.",
      label: "A pager end with nowhere to go, and load-more",
      render: (
        <div className="space-y-6">
          <Panel label="On the first page: the end that cannot act says so">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#examples" disabled />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#examples" isActive>
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#examples">2</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#examples" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
            <Note tone="error" className="mt-5">
              Before this audit there was no way to express it. An <Code>&lt;a&gt;</Code> has
              no <Code>disabled</Code> attribute, so &ldquo;Previous&rdquo; on page one shipped
              as a live, focusable, clickable link that navigated nowhere.{" "}
              <Code>PaginationPrevious disabled</Code> drops the <Code>href</Code> (which is
              what removes it from the tab order), keeps <Code>role=&quot;link&quot;</Code> so
              it is still announced as the pager end rather than disappearing from the tree,
              and adds <Code>aria-disabled</Code>. It stays on the page rather than being
              removed: a pager that changes length as you move through it is harder to use
              than one whose ends are present and inert.
            </Note>
          </Panel>

          <Panel label="For feeds">
            <Row align="center" className="flex-col">
              <Button variant="outline">Load 25 more pulls</Button>
              <span className="type-number-sm text-muted-foreground">48 of 12,480 shown</span>
            </Row>
          </Panel>
        </div>
      ),
      source: `<PaginationPrevious href="?page=0" disabled />

<Button variant="outline">Load 25 more pulls</Button>`,
    },
    {
      kind: "showcase",
      id: "states",
      title: "States",
      description:
        "Pagination itself never fetches: the page it points at does. While the next page loads, the pressed number becomes current and busy (aria-current plus aria-busy) and the rows hold their grid as Skeletons, so the pager does not move under the pointer. If the page fails, the pager stays where the reader was and the failure names the page. Load-more carries the same three states on its one button, and says so when the feed has no more.",
      label: "Links, then the pack grid and feed",
      render: (
        <div className="flex flex-col gap-4">
          <StateGrid cols={5}>
            <StateCell label="rest">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationLink href="#states">2</PaginationLink>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </StateCell>
            <StateCell label="hover" note="The tile fills with the accent">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationLink href="#states" className={FORCED.hover}>2</PaginationLink>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </StateCell>
            <StateCell label="focus-visible" note="Ring on keyboard focus">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationLink href="#states" className={FORCED.focus}>2</PaginationLink>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </StateCell>
            <StateCell label="current" note="isActive sets aria-current">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationLink href="#states" isActive>3</PaginationLink>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </StateCell>
            <StateCell label="disabled" note="No more pages that way">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#states" disabled />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </StateCell>
          </StateGrid>
        <PanelGrid>
          <Panel label="loading the next page" note="aria-busy on the page that was pressed">
            <ul className="grid grid-cols-2 gap-2" aria-busy="true">
              {PAGE_THREE.map((name) => (
                <li key={name} className="type-small rounded-md bg-muted px-3 py-2">
                  <Skeleton as="span" className="bg-background">
                    <span className="invisible">{name}</span>
                  </Skeleton>
                </li>
              ))}
            </ul>
            <span className="sr-only">Loading page 3</span>
            <PackPager requested />
          </Panel>
          <Panel label="error" note="The pager stays on the page you were on">
            <Alert variant="destructive">
              <Icon icon={CircleAlert} size="md" tone="inherit" />
              <AlertTitle>Couldn&rsquo;t load page 3</AlertTitle>
              <AlertDescription>You&rsquo;re still on page 2. Try again.</AlertDescription>
              <AlertAction>
                <Button variant="secondary" size="sm">
                  Try again
                </Button>
              </AlertAction>
            </Alert>
            <PackPager />
          </Panel>
          <Panel label="load more: loading" note="Button loading; the count waits">
            <Row align="center" className="flex-col">
              <Button variant="outline" loading>
                Loading 25 more pulls…
              </Button>
              <span className="type-number-sm text-muted-foreground">48 of 12,480 shown</span>
            </Row>
          </Panel>
          <Panel label="load more: end" note="No button that cannot act">
            <Row align="center" className="flex-col">
              <p className="type-small text-muted-foreground">
                You&rsquo;ve reached the first pull of the season.
              </p>
              <span className="type-number-sm text-muted-foreground">12,480 of 12,480 shown</span>
            </Row>
          </Panel>
        </PanelGrid>
        </div>
      ),
      source: `// loading — the pressed page is current and busy; rows hold their grid
<ul className="grid grid-cols-2 gap-2" aria-busy="true">
  {rows.map((name) => (
    <li key={name} className="type-small rounded-md bg-muted px-3 py-2">
      <Skeleton as="span" className="bg-background">
        <span className="invisible">{name}</span>
      </Skeleton>
    </li>
  ))}
</ul>
<PaginationLink href="?page=3" isActive aria-busy="true">3</PaginationLink>

// error — stay on the page the reader was on; name the one that failed
<Alert variant="destructive">
  <Icon icon={CircleAlert} size="md" tone="inherit" />
  <AlertTitle>Couldn't load page 3</AlertTitle>
  <AlertDescription>You're still on page 2. Try again.</AlertDescription>
  <AlertAction>
    <Button variant="secondary" size="sm" onClick={retry}>Try again</Button>
  </AlertAction>
</Alert>

// load more
<Button variant="outline" loading={loading}>
  {loading ? "Loading 25 more pulls…" : "Load 25 more pulls"}
</Button>
{shown === total && <p>You've reached the first pull of the season.</p>}`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      blocks: [
        {
          label: "Pagination / PaginationContent / PaginationItem",
          body: (
            <p className="type-small text-muted-foreground">
              Plain elements (<Code>nav</Code> / <Code>ul</Code> / <Code>li</Code>) with
              system classes: the interactive surface lives entirely on{" "}
              <Code>PaginationLink</Code> and its named variants below.
            </p>
          ),
        },
        {
          label: "PaginationLink",
          body: (
            <Meta
              items={[
                { k: "isActive", v: "boolean. Marks the current page, sets aria-current=\"page\" and data-active, and adds a second cue beyond the ghost hover fill: bg-muted, an inset hairline ring and the nav weight, so current never reads as hovered." },
                {
                  k: "disabled",
                  v: "boolean. There is no page in that direction. Drops href (removing the control from the tab order), keeps role=\"link\" so it stays announced as the pager end, and adds aria-disabled plus tabIndex={-1}. Prefer it to removing the control.",
                },
                { k: "size", v: "Pick<ButtonProps, \"size\">. Default: \"icon\", an optical-lg square (40px) numbered tile; PaginationPrevious/Next use \"default\" (optical-lg, 40px tall) for their chevron+label shape, the chevron a direct optical icon. Pick another Button size rather than passing padding in className." },
                { k: "...props", v: "Every native <a> attribute (href, onClick, etc.), forwarded directly: except onClick is swallowed when disabled." },
              ]}
            />
          ),
        },
        {
          label: "PaginationPrevious / PaginationNext",
          body: (
            <Meta
              items={[
                { k: "text", v: 'string. Default: "Previous" / "Next". The visible label; hidden below sm, where only the chevron icon shows.' },
                { k: "...props", v: "Every PaginationLink prop, forwarded directly (isActive, disabled, href, ...)." },
              ]}
            />
          ),
        },
        {
          label: "PaginationEllipsis",
          body: (
            <p className="type-small text-muted-foreground">
              A decorative stand-in for a run of skipped pages, with a visually-hidden
              &ldquo;More pages&rdquo; label. Not interactive: a real implementation would
              pair it with a jump-to-page control, which this page does not invent.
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
                { k: "Root", v: 'role="navigation" aria-label="pagination".' },
                { k: "Active page", v: 'PaginationLink isActive sets aria-current="page".' },
                {
                  k: "Disabled pager end",
                  v: 'PaginationPrevious / PaginationNext disabled drops href (removing the control from the tab order), keeps role="link" so it stays announced as the pager end, and adds aria-disabled plus tabIndex={-1}.',
                },
                { k: "Accessible name", v: 'PaginationPrevious / PaginationNext carry an explicit aria-label ("Go to previous/next page") independent of the visible text, which hides below sm.' },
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
        "Pagination has no roving-tabindex or arrow-key model: each PaginationLink is a plain link (rendered through Button asChild) in normal document tab order.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Tab / Shift+Tab", v: "Moves focus between links in document order." },
                { k: "Enter", v: "Activates the focused link (native <a> behaviour)." },
                { k: "During disabled", v: "The control is removed from the tab order (tabIndex={-1}, no href), so it is skipped entirely by Tab, and a click that reaches it anyway is swallowed by an inline preventDefault." },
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
        "The one real breakpoint in this component: Previous and Next drop their label text below sm and keep only the icon and the accessible name.",
      blocks: [
        {
          body: (
            <p className="type-small text-muted-foreground">
              <Code>PaginationPrevious</Code> and <Code>PaginationNext</Code> wrap their
              text in <Code>{"<span className=\"hidden sm:block\">"}</Code>: below the{" "}
              <Code>sm</Code> breakpoint the row shows the chevron icon alone, and the
              optical box makes that a 40px square (the same footprint as a numbered
              link) so a narrow pager does
              not wrap or truncate its own label. The <Code>aria-label</Code> (&ldquo;Go
              to previous page&rdquo; / &ldquo;Go to next page&rdquo;) is unconditional, so
              the control keeps its accessible name whether or not the visible text is
              showing. Numbered <Code>PaginationLink</Code>s carry no responsive
              behaviour of their own: the caller decides how many page numbers to render
              at a given width, typically by swapping some for a{" "}
              <Code>PaginationEllipsis</Code>. Measured with no overflow at 375, 768,
              1440 or 1920, and none at 200% text zoom or under RTL: the row itself is
              a plain flex layout, so it mirrors direction the same way any row does.
              The Previous/Next chevrons carry <Code>rtl:rotate-180</Code>, so under RTL
              each arrow points the way its link goes.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "source",
      title: "Source",
      blocks: [{ body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} /> }],
    },
  ],
};
