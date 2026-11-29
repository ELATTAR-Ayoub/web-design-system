import {
  Code,
  DoDont,
  DsPageHeader,
  DsSection,
  Meta,
  Note,
  PageFootNav,
} from "@/components/ds/kit";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/ds/code-block";
import { ContrastBadge, NeutralRamp, ThemeSwatch } from "@/components/ds/token-swatch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DOC_TILE } from "@/components/docs/layout/tile";

type TokenRow = { token: string; light: string; dark: string; use: string };

/* Every semantic token in styles/tokens.css, with the step it points at in
   each theme block. The swatches are painted by the browser inside a `.light`
   and a `.dark` scope, so they cannot disagree with the stylesheet. */
const SURFACES: TokenRow[] = [
  { token: "--background", light: "0 (white)", dark: "950", use: "The page" },
  { token: "--foreground", light: "950", dark: "50", use: "Text" },
  { token: "--card", light: "0 (white)", dark: "900", use: "A card that sits on the page" },
  { token: "--popover", light: "0 (white)", dark: "900", use: "Popover, menu, dialog, toast" },
  { token: "--muted", light: "100", dark: "900", use: "Filled groups, specimens, rows, inline code" },
  { token: "--muted-foreground", light: "600", dark: "400", use: "Secondary text, 7:1 or more" },
  { token: "--subtle-foreground", light: "500", dark: "500", use: "Markers, bullets and dashed marks only, never text" },
  { token: "--accent", light: "100", dark: "800", use: "Hover fill, current nav item, the on-this-page indicator" },
  { token: "--secondary", light: "= muted", dark: "= muted", use: "shadcn alias of muted" },
  { token: "--border", light: "200", dark: "white 10%", use: "A control's own edge. Never between areas" },
  { token: "--input", light: "= border", dark: "= border", use: "A field's edge, where a field has one" },
  { token: "--ring", light: "400", dark: "500", use: "The focus ring" },
  { token: "--scrim", light: "ink 60%", dark: "ink 60%", use: "The dim behind a dialog or a drawer" },
];

const ACCENT: TokenRow[] = [
  { token: "--action", light: "900", dark: "200", use: "The accent fill: primary button, checked control, filled meter" },
  { token: "--action-foreground", light: "50", dark: "900", use: "A label on the accent fill" },
  { token: "--action-ink", light: "900", dark: "200", use: "A bare accent mark or glyph: a meter fill, an active square" },
  { token: "--primary", light: "= action", dark: "= action", use: "shadcn alias, kept where its vocabulary needs it" },
  { token: "--agent", light: "= action", dark: "= action", use: "The agent's mark, so it re-accents with the theme" },
];

const STATES: TokenRow[] = [
  { token: "--success", light: "green 700", dark: "green 400", use: "Done, published, better" },
  { token: "--warning", light: "amber 600", dark: "amber 400", use: "Alert: held, needs a look" },
  { token: "--destructive", light: "red 600", dark: "red 400", use: "Harm, danger, a failed state" },
  { token: "--success-ink", light: "mix 72%", dark: "mix 72%", use: "Success text and glyphs" },
  { token: "--warning-ink", light: "mix 62%", dark: "mix 62%", use: "Warning text and glyphs" },
  { token: "--destructive-ink", light: "mix 72%", dark: "mix 72%", use: "Error text and glyphs" },
];

const CHARTS: TokenRow[] = [
  { token: "--chart-1", light: "900", dark: "50", use: "The series that matters most" },
  { token: "--chart-2", light: "500", dark: "400", use: "The second series" },
  { token: "--chart-3", light: "300", dark: "600", use: "The third series" },
  { token: "--chart-track", light: "200", dark: "800", use: "The empty part of a bar, a meter or a ring" },
];

const SIDEBAR: TokenRow[] = [
  { token: "--sidebar", light: "= background", dark: "= background", use: "The app sidebar's ground. Its -foreground, -accent, -border and -ring follow the page tokens" },
];

function TokenTable({ rows }: { rows: TokenRow[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Token</TableHead>
          <TableHead>Light</TableHead>
          <TableHead>Dark</TableHead>
          <TableHead>Use</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.token}>
            <TableCell>
              <Code>{row.token}</Code>
            </TableCell>
            <TableCell>
              <ThemeSwatch token={row.token} theme="light" label={row.light} />
            </TableCell>
            <TableCell>
              <ThemeSwatch token={row.token} theme="dark" label={row.dark} />
            </TableCell>
            <TableCell className="type-small min-w-48 whitespace-normal text-muted-foreground">
              {row.use}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const INK = [
  { token: "--color-ink", name: "ink", use: "The instrument ground" },
  { token: "--color-ink-surface", name: "ink-surface", use: "A panel or a tooltip on it" },
  { token: "--color-ink-raised", name: "ink-raised", use: "A node, a copy button" },
  { token: "--color-ink-foreground", name: "ink-foreground", use: "Text and the first series" },
  { token: "--color-ink-muted", name: "ink-muted", use: "Labels and secondary text" },
  { token: "--color-ink-faint", name: "ink-faint", use: "Kickers and axis ticks, 5.4:1" },
  { token: "--color-ink-signal", name: "ink-signal", use: "Harm, on ink" },
  { token: "--color-ink-success", name: "ink-success", use: "Better, on ink" },
  { token: "--color-ink-warning", name: "ink-warning", use: "Alert, on ink" },
];

const REACCENT = `/* styles/tokens.css: the accent, three lines per theme block */
:root,
.light {
  --action: oklch(0.546 0.245 262.881);
  --action-foreground: var(--neutral-50);
  --action-ink: oklch(0.488 0.243 264.376);
}

.dark {
  --action: oklch(0.623 0.214 259.815);
  --action-foreground: var(--neutral-50);
  --action-ink: oklch(0.707 0.165 254.624);
}`;

const CONTRAST = [
  { k: "foreground on background", token: "--foreground", against: "--background" },
  { k: "foreground on muted", token: "--foreground", against: "--muted" },
  { k: "muted-foreground on background", token: "--muted-foreground", against: "--background" },
  { k: "muted-foreground on muted", token: "--muted-foreground", against: "--muted" },
  { k: "action-foreground on action", token: "--action-foreground", against: "--action" },
  { k: "action-ink on background", token: "--action-ink", against: "--background" },
  { k: "success-ink on background", token: "--success-ink", against: "--background" },
  { k: "warning-ink on background", token: "--warning-ink", against: "--background" },
  { k: "destructive-ink on background", token: "--destructive-ink", against: "--background" },
  { k: "ink-muted on ink-surface", token: "--ink-muted", against: "--ink-surface" },
  { k: "ink-faint on ink-surface", token: "--ink-faint", against: "--ink-surface" },
];

export default function ColorsPage() {
  return (
    <>
      <DsPageHeader
        eyebrow="Foundations"
        title="Color"
        blurb="Pure greys with zero chroma, one accent role and three hues that carry a signal. Semantic tokens point into the neutral scale and swap for dark."
        meta={[
          { k: "Scale", v: "shadcn neutral" },
          { k: "Accent", v: "action" },
          { k: "Signals", v: "Green · amber · red" },
          { k: "Figures", v: "Ink, in both themes" },
        ]}
      />

      <DsSection
        id="neutral"
        toc="Neutral scale"
        title="Eleven greys, 50 to 950, carry the whole interface"
        description="The shadcn neutral scale with zero chroma. Every surface, text and chart grey is one of these steps; nothing on screen is tinted."
      >
        <NeutralRamp />
      </DsSection>

      <DsSection
        id="tokens"
        toc="Tokens"
        title="Semantic tokens point into the scale and swap for dark"
        description="A component names the role, never the step. The theme block answers with a step from the scale."
      >
        <div className="flex flex-col gap-10">
          <TokenTable rows={SURFACES} />
          <TokenTable rows={SIDEBAR} />
        </div>
      </DsSection>

      <DsSection
        id="accent"
        toc="Accent"
        title="One role accents, so a theme re-accents in three lines"
        description="Anything that accents goes through action: the primary button, the selected item's mark, a filled meter, the active on-this-page square, a checked box. In this theme it is the darkest grey on light and the lightest on dark."
      >
        <div className="flex flex-col gap-5">
          <TokenTable rows={ACCENT} />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className={DOC_TILE}>
              <p className="type-label text-muted-foreground">A fill with its own label</p>
              {/* An optical pill (styles/utilities.css), the primary button's box. */}
              <span className="optical optical-lg optical-pill type-cta inline-flex w-fit items-center bg-action text-action-foreground">
                Publish the run
              </span>
              <p className="type-small text-muted-foreground">
                <Code>bg-action</Code> with <Code>text-action-foreground</Code>.
              </p>
            </div>
            <div className={DOC_TILE}>
              <p className="type-label text-muted-foreground">A bare mark</p>
              <span className="block h-2.5 w-full overflow-hidden rounded-full bg-background">
                <span className="anim-grow-x block h-full w-3/5 rounded-full bg-action-ink" />
              </span>
              <p className="type-small text-muted-foreground">
                <Code>bg-action-ink</Code>: a meter fill, a dot, a rule. It brings no label, so it must read on the surface.
              </p>
            </div>
          </div>
          <Note title="Never the foreground for an accent">
            A mark that names <Code>bg-foreground</Code> or <Code>bg-primary</Code> stays grey when the theme re-accents. Name <Code>action</Code> and the theme decides.
          </Note>
          <CodeBlock code={REACCENT} language="css" />
          <p className="type-small text-muted-foreground">
            The sample above re-accents in blue. Nothing else changes: no component names a hue.
          </p>
        </div>
      </DsSection>

      <DsSection
        id="states"
        toc="State hues"
        title="Green, amber and red mean something, and nothing else gets a hue"
        description="Green means done or better, amber means alert, red means harm or danger. There is no info hue, no brand gradient, no hue for decoration."
      >
        <div className="flex flex-col gap-5">
          <div className="grid gap-3 sm:grid-cols-3">
            {([
              { name: "Success", fill: "bg-success", variant: "success", badge: "Published", ink: "--success-ink · 72%" },
              { name: "Warning", fill: "bg-warning", variant: "warning", badge: "Held", ink: "--warning-ink · 62%" },
              { name: "Destructive", fill: "bg-destructive", variant: "destructive", badge: "Stopped at budget", ink: "--destructive-ink · 72%" },
            ] as const).map((state) => (
              <div key={state.name} className={DOC_TILE}>
                <span className={`block h-10 rounded-lg ${state.fill}`} />
                <p className="type-nav text-foreground">{state.name}</p>
                <Badge variant={state.variant}>{state.badge}</Badge>
                <p className="type-xsmall text-muted-foreground">{state.ink}</p>
              </div>
            ))}
          </div>
          <TokenTable rows={STATES} />
          <Meta
            items={[
              {
                k: "The -ink recipe",
                v: (
                  <>
                    Text in a state hue is the hue mixed toward the foreground:{" "}
                    <Code>color-mix(in oklch, var(--success) 72%, var(--foreground))</Code>. Amber takes 62% because it is the lightest hue. The mix follows the theme, so the text stays readable in both.
                  </>
                ),
              },
              {
                k: "Fills and tints",
                v: (
                  <>
                    A solid fill is <Code>bg-success</Code>; a badge or a row tint is <Code>bg-success/14</Code> with <Code>text-success-ink</Code> on it.
                  </>
                ),
              },
              {
                k: "Never by hue alone",
                v: "A state carries its word or its glyph as well as its hue, so it survives greyscale and every kind of colour blindness.",
              },
            ]}
          />
        </div>
      </DsSection>

      <DsSection
        id="charts"
        toc="Chart greys"
        title="Charts use three greys in order of weight, and a track"
        description="The series that matters is the darkest on light and the lightest on dark. A hue enters a chart only to mark harm or something better."
      >
        <div className="flex flex-col gap-5">
          <div className={DOC_TILE}>
            <div className="flex h-8 gap-0.75 overflow-hidden rounded-md bg-chart-track">
              <span className="anim-grow-x block bg-chart-1" style={{ width: "35%" }} />
              <span className="anim-grow-x block bg-chart-2 [--enter-stage:2]" style={{ width: "35%" }} />
              <span className="anim-grow-x block bg-chart-3 [--enter-stage:4]" style={{ width: "10%" }} />
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {[
                { name: "chart-1", fill: "bg-chart-1" },
                { name: "chart-2", fill: "bg-chart-2" },
                { name: "chart-3", fill: "bg-chart-3" },
                { name: "chart-track", fill: "bg-chart-track" },
              ].map(({ name, fill }) => (
                <span key={name} className="type-xsmall inline-flex items-center gap-2 text-foreground">
                  <i className={`block size-2.5 rounded-sm ${fill}`} />
                  {name}
                </span>
              ))}
            </div>
          </div>
          <TokenTable rows={CHARTS} />
        </div>
      </DsSection>

      <DsSection
        id="ink"
        toc="Ink"
        title="Ink is the instrument surface, dark in both themes"
        description="Tooltips, code and instrument figures sit on ink, like a dashboard card set into the page. Its greys and signals are fixed, so a figure reads the same in light and dark."
      >
        <div className="flex flex-col gap-6 rounded-2xl bg-ink p-6 text-ink-foreground shadow-lg">
          <p className="type-label text-ink-muted">The ink set</p>
          <div className="grid gap-2 sm:grid-cols-3">
            {INK.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-3 rounded-xl bg-ink-surface p-3">
                <i
                  className="block size-8 shrink-0 rounded-md ring-1 ring-ink-foreground/15 ring-inset"
                  style={{ background: `var(${swatch.token})` }}
                />
                <span className="flex min-w-0 flex-col">
                  <span className="type-nav text-ink-foreground">{swatch.name}</span>
                  <span className="type-xsmall text-ink-muted">{swatch.use}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="type-xsmall text-ink-muted">
            <span className="type-label me-2 text-ink-faint">Source</span>
            styles/tokens.css, the ink block in :root
          </p>
        </div>
        <p className="type-small mt-5 text-muted-foreground">
          Code samples use the same surface, in greys only: keywords and calls brightest, strings and values one step down, comments faintest.
        </p>
      </DsSection>

      <DsSection
        id="contrast"
        toc="Contrast"
        title="Every text grey is readable, measured in the theme you are in"
        description="Text greys pass 4.5:1 on the surface they sit on, usually 7:1. Each ratio below is computed from the live stylesheet, and changes when the theme does."
      >
        <Meta
          items={CONTRAST.map((pair) => ({
            k: pair.k,
            v: <ContrastBadge token={pair.token} against={pair.against} />,
          }))}
        />
      </DsSection>

      <DsSection id="rules" toc="Do and don't" title="Grey first, colour for signal">
        <DoDont
          dos={[
            "Name the role: text-muted-foreground, bg-muted, bg-action.",
            "Use the three chart greys in order of importance.",
            "Put state text in its -ink token, on a /14 tint at most.",
            "Re-accent by changing the three action lines in each theme block.",
          ]}
          donts={[
            "Use a hue that means nothing.",
            "Set text in subtle-foreground. It is for markers only.",
            "Use bg-foreground or bg-primary for an accent mark.",
            "Separate two areas with a border. Use space or a fill.",
          ]}
        />
      </DsSection>

      <PageFootNav groupId="foundations" slug="colors" />
    </>
  );
}
