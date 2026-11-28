import { DsPageHeader, DsSection, IndexCard, IndexGrid } from "@/components/ds/kit";
import { foundationCopy } from "@/components/ds/foundation-copy";
import { DOC_SECTIONS } from "@/lib/ds/nav";

export default function DocsIndex() {
  return (
    <>
      <DsPageHeader
        eyebrow="Documentation"
        title="Documentation"
        blurb="The foundations and the guides for using the system, in one place."
      />
      <DsSection
        id="pages"
        toc="Pages"
        title={`${DOC_SECTIONS.length} pages, foundations first`}
        description="Start with the foundations, then install, then the component catalog."
      >
        <IndexGrid>
          {DOC_SECTIONS.map((c) => {
            const copy = foundationCopy(c.href);
            return (
              <IndexCard
                key={c.href}
                href={c.href}
                title={copy?.title ?? c.title}
                blurb={copy?.blurb ?? c.blurb}
              />
            );
          })}
        </IndexGrid>
      </DsSection>
    </>
  );
}
