import { notFound } from "next/navigation";

import { Code, DsSection } from "@/components/ds/kit";
import { docMeta } from "@/lib/ds/docs/catalog";
import { descriptionParts } from "@/lib/ds/docs/description";
import { FAMILY_EYEBROW } from "@/lib/ds/families";
import { contractEntry } from "@/lib/ds/platform-contract";

import { orderSections } from "@/lib/ds/docs/section-order";

import { CollapsibleDocSection } from "./doc-section";
import { DocSectionBody } from "./sections";
import { AnchorStrip } from "./table-of-contents";
import { anchorsFor, tocFor, type ComponentDocSpec } from "./types";

export function ComponentDocPage({ spec }: { spec: ComponentDocSpec }) {
  const meta = docMeta(spec.name);
  const contract = contractEntry(spec.name);

  if (!meta || !contract) notFound();

  return (
    <article className="min-w-0">
      {/* The page header: label, the serif title (the one serif on the page),
          the muted lead. The shell draws the on-this-page list from the
          sections' `data-toc`, so the page carries no list of its own. */}
      <header className="flex flex-col gap-5 pb-4">
        <p className="type-label text-muted-foreground">{FAMILY_EYEBROW[contract.family]}</p>
        <h1 className="type-title text-foreground">{contract.title}</h1>
        {meta.description && (
          <p className="type-lead max-w-(--width-prose) text-muted-foreground">
            {/* Code spans rendered, not printed. The rail, the search palette
                and the `<meta>` tag read the same sentence through
                `plainDescription`, because none of them can render markup. */}
            {descriptionParts(meta.description).map((part, index) =>
              part.code ? (
                <Code key={index}>{part.text}</Code>
              ) : (
                <span key={index}>{part.text}</span>
              ),
            )}
          </p>
        )}
      </header>

      <AnchorStrip entries={tocFor(spec)} anchors={anchorsFor(spec)} />

      {/* Sorted into the canonical order (`lib/ds/docs/section-order.ts`),
          whatever order the page declared. The Preview is a plain section;
          every other section is a `<details>`, open by default for the
          chapters a reader wants first, closed for the reference material.
          See `doc-section.tsx` for why it is native. */}
      {orderSections(spec.sections).map((section) =>
        section.id === "preview" ? (
          <DsSection
            key={section.id}
            id={section.id}
            title={section.title}
            description={section.description}
            className="pt-12"
          >
            <DocSectionBody section={section} name={spec.name} />
          </DsSection>
        ) : (
          <CollapsibleDocSection
            key={section.id}
            id={section.id}
            title={section.title}
            description={section.description}
          >
            <DocSectionBody section={section} name={spec.name} />
          </CollapsibleDocSection>
        ),
      )}
    </article>
  );
}
