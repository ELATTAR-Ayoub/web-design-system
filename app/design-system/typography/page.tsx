import {
  Abbr,
  Code,
  DoDont,
  DsPageHeader,
  DsSection,
  Meta,
  PageFootNav,
} from "@/components/ds/kit";
import { TypesetCatalog } from "@/components/ds/typeset-catalog";
import { Prose } from "@/components/ui/prose";
import { DOC_TILE } from "@/components/docs/layout/tile";

export default function TypographyPage() {
  return (
    <>
      <DsPageHeader
        eyebrow="Foundations"
        title="Typography"
        blurb="Geist for everything. Geist Serif for the page title only. No mono except code samples; numbers use tabular figures."
        meta={[
          { k: "Faces", v: "Geist · Geist Serif" },
          { k: "Scale", v: "Display to XSmall" },
          { k: "Floor", v: "12px" },
          { k: "Figures", v: "Tabular" },
        ]}
      />

      <DsSection
        id="faces"
        toc="Faces"
        title="Two faces, and the serif appears once per page"
        description="Both are self-hosted by the @font-face rules in styles/tokens.css, so a consumer that installs the stylesheet gets them with no font loader."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className={DOC_TILE}>
            <p className="type-label text-muted-foreground">Geist</p>
            <p className="type-display text-foreground">Aa 0123</p>
            <p className="type-small text-muted-foreground">
              Every heading, label, number and caption. <Code>--font-sans</Code>
            </p>
          </div>
          <div className={DOC_TILE}>
            <p className="type-label text-muted-foreground">Geist Serif</p>
            <p className="type-title text-foreground">Aa</p>
            <p className="type-small text-muted-foreground">
              The page title at the top of a page, and nothing else. <Code>--font-serif</Code>
            </p>
          </div>
        </div>
      </DsSection>

      <DsSection
        id="scale"
        toc="Display to XSmall"
        title="One scale, Display to XSmall, the same at every width"
        description="Each role owns its family, size, line height, weight and tracking. Colour belongs to the component that spends the role."
      >
        <TypesetCatalog group="page" />
      </DsSection>

      <DsSection
        id="interface"
        toc="Interface roles"
        title="Interface roles cover navigation, actions, identifiers and figures"
        description="Five figure steps, all Geist with tabular numerals, so a column lines up and a live value does not shuffle sideways."
      >
        <TypesetCatalog group="extra" />
      </DsSection>

      <DsSection
        id="prose"
        toc="Prose"
        title="Long text reads at 16/28 in one column"
        description="A markdown renderer has no call site for a class, so .prose styles the elements with the same declaration blocks as the roles. Space between paragraphs is 20; no rule, no border."
      >
        <div className="rounded-xl bg-muted p-1.5">
          <div className="rounded-lg bg-background p-6 sm:p-8">
            <Prose>
              <h3>What the score is made of</h3>
              <p>
                Every blocker gets a score out of 100. It comes from three parts: the manual work it touches, the evidence behind it, and the harm it does outside the team.
              </p>
              <p>
                The heading above is the same block as <code>.type-h3</code>. Links take the accent ink and stay underlined, like <a href="#prose">this one</a>, because a link told apart by hue alone is one signal where two are needed.
              </p>
              <ul>
                <li>Effort and evidence weigh 35% each.</li>
                <li>Business harm weighs 30%.</li>
              </ul>
              <blockquote>Scores move together. Adding or removing a theme changes the other scores.</blockquote>
            </Prose>
          </div>
        </div>
      </DsSection>

      <DsSection
        id="content"
        toc="Content"
        title="The heading is the takeaway"
        description="A section heading says what the reader should conclude, in one line. The on-this-page label can be shorter."
      >
        <Meta
          items={[
            { k: "Sentence case", v: "Headings, labels and buttons are written in sentence case. Label case comes from type-label, not from the text." },
            {
              k: "Abbreviations",
              v: (
                <>
                  Write <Abbr title="Large Language Model">LLM</Abbr>, not the long form in brackets. The full name shows on hover and keyboard focus.
                </>
              ),
            },
            { k: "No how-to copy", v: "Controls and states speak for themselves. No line tells the reader to click or to scroll." },
            { k: "No em dashes", v: "Use a full stop, a colon or a comma." },
          ]}
        />
      </DsSection>

      <DsSection id="rules" toc="Do and don't" title="Twelve pixels is the floor">
        <DoDont
          dos={[
            "Apply one role per element; add colour beside it.",
            "Keep body text at 16/28 in one column.",
            "Put every figure in a number role so columns line up.",
            "Set ids like W14 in type-identifier, in the sans.",
          ]}
          donts={[
            "Put the serif anywhere except the page title.",
            "Use monospace outside a code sample.",
            "Go under 12px for anything a reader needs.",
            "Set a size, weight or tracking at the call site.",
          ]}
        />
      </DsSection>

      <PageFootNav groupId="foundations" slug="typography" />
    </>
  );
}
