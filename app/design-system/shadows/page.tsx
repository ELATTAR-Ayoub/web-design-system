import {
  Code,
  DoDont,
  DsPageHeader,
  DsSection,
  Meta,
  PageFootNav,
} from "@/components/ds/kit";

export default function DepthPage() {
  return (
    <>
      <DsPageHeader
        eyebrow="Foundations"
        title="Depth"
        blurb="Groups are made with space and fill, so most surfaces carry no shadow at all. Two shadows remain, and one surface that is always dark."
        meta={[
          { k: "Shadows", v: "sm · lg" },
          { k: "Groups", v: "Space and fill" },
          { k: "Instrument", v: "Ink" },
        ]}
      />

      <DsSection
        id="fill"
        toc="Space and fill"
        title="A group is a filled surface, not a raised one"
        description="A card, a callout, a code block and a table sit flat. A muted fill and the gap around it make the group; a background tile on the fill makes a group inside it."
      >
        <div className="flex flex-col gap-2 rounded-xl bg-muted p-5">
          <p className="type-label text-muted-foreground">Muted surface</p>
          <div className="grid gap-2 sm:grid-cols-3">
            {["Effort", "Evidence", "Business harm"].map((name, i) => (
              <div key={name} className="flex flex-col gap-1 rounded-lg bg-background p-4">
                <span className="type-xsmall text-muted-foreground">{name}</span>
                <span className="type-number-md text-foreground">{[35, 35, 30][i]}</span>
              </div>
            ))}
          </div>
        </div>
      </DsSection>

      <DsSection
        id="shadows"
        toc="Two shadows"
        title="Two shadows: one lifts a part off its fill, one floats a layer"
        description="Each is a token that changes with the theme, deeper on dark."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-xl bg-muted p-6">
            <div className="flex items-center gap-3 rounded-2xl bg-background px-4 py-3.5 shadow-sm">
              <span className="type-label grid size-10 shrink-0 place-items-center rounded-full bg-action text-action-foreground">
                R4
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="type-nav text-foreground">Ranking</span>
                <span className="type-xsmall text-muted-foreground">A node off its ground</span>
              </span>
            </div>
            <p className="type-small text-muted-foreground">
              <Code>shadow-sm</Code>: a segmented control&rsquo;s thumb, a switch thumb, a node on a dot grid.
            </p>
          </div>
          <div className="flex flex-col gap-4 rounded-xl bg-muted p-6">
            {/* The menu panel: rows 6 in from its 14 corner take 14 − 6 = 8. */}
            <div className="flex flex-col gap-1 rounded-xl bg-popover p-1.5 shadow-lg">
              {["Open the run", "Copy the link", "Download the report"].map((item, i) => (
                <span
                  key={item}
                  className={
                    i === 0
                      ? "type-nav optical optical-md rounded-md bg-accent text-foreground"
                      : "type-small optical optical-md rounded-md text-muted-foreground"
                  }
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="type-small text-muted-foreground">
              <Code>shadow-lg</Code>: a popover, a menu, a tooltip, a dialog, an ink figure.
            </p>
          </div>
        </div>
      </DsSection>

      <DsSection
        id="ink"
        toc="Ink surface"
        title="The ink surface is an instrument set into the page"
        description="Always dark, in both themes. Figures, tooltips and code sit on it, and it is the one surface that takes the large shadow at rest."
      >
        <figure className="m-0 flex flex-col gap-6 rounded-2xl bg-ink p-6 text-ink-foreground shadow-lg">
          <div className="flex flex-col gap-1">
            <p className="type-label text-ink-muted">Weight of each part</p>
            <p className="type-number-lg text-ink-foreground">
              100 <small className="type-body text-ink-muted">points</small>
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="flex h-8 gap-0.75 overflow-hidden rounded-md bg-ink-surface">
              <span className="anim-grow-x block bg-ink-foreground" style={{ width: "35%" }} />
              <span className="anim-grow-x block bg-ink-muted [--enter-stage:2]" style={{ width: "35%" }} />
              <span className="anim-grow-x block bg-ink-raised [--enter-stage:4]" style={{ width: "30%" }} />
            </div>
            <div className="type-xsmall flex justify-between text-ink-faint" aria-hidden>
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>
          <figcaption className="type-xsmall text-ink-muted">
            <span className="type-label me-2 text-ink-faint">Source</span>
            Stage R4 (ranking)
          </figcaption>
        </figure>
      </DsSection>

      <DsSection id="tokens" toc="Tokens" title="Depth is two tokens per theme">
        <Meta
          items={[
            { k: "--shadow-sm", v: "Reads --elevation-sm. A 1px to 3px drop, lighter on light, deeper on dark." },
            { k: "--shadow-lg", v: "Reads --elevation-lg. An 8px to 24px drop for anything that floats." },
            { k: "Stock shadows", v: "Cleared. shadow-md, shadow-xl and the rest resolve to nothing." },
          ]}
        />
      </DsSection>

      <DsSection id="rules" toc="Do and don't" title="Flat by default">
        <DoDont
          dos={[
            "Make a group with a fill and the space around it.",
            "Lift a thumb or a node with shadow-sm.",
            "Float a popover, a menu or a dialog with shadow-lg.",
          ]}
          donts={[
            "Put a shadow on a resting card or a row.",
            "Add a glow, a rim or an inner light.",
            "Use a border to make a surface stand out.",
          ]}
        />
      </DsSection>

      <PageFootNav groupId="foundations" slug="shadows" />
    </>
  );
}
