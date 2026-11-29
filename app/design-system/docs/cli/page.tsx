import Link from "next/link";

import {
  Code,
  DsPageHeader,
  DsSection,
  Meta,
  Note,
  PageFootNav,
} from "@/components/ds/kit";
import { CommandBlock } from "@/components/ds/code-block";
import { findCategory } from "@/lib/ds/nav";
import { commandFor } from "@/lib/ds/registry";

const { group, category } = findCategory("docs", "cli");

export default function CliPage() {
  const button = commandFor("button");
  const buttonDiff = `${button} --diff`;

  return (
    <>
      <DsPageHeader
        eyebrow={group.title}
        title={category.title}
        blurb={category.blurb}
        contents={category.contents}
      />

      <Note title="One CLI" className="mt-10">
        This system adds no CLI of its own. Every command below is the standard{" "}
        <Code>shadcn</Code> CLI pointed at this registry, checked against{" "}
        <Code>npx shadcn --help</Code>.
      </Note>

      <DsSection id="init" toc="init" title="init creates components.json">
        <p className="type-small mb-3 text-muted-foreground">
          Creates <Code>components.json</Code> in a consumer project.
        </p>
        <CommandBlock command="npx shadcn@latest init" />
      </DsSection>

      <DsSection id="add" toc="add" title="add installs one or more items">
        <p className="type-small mb-3 text-muted-foreground">
          Installs one or more registry items. Accepts an item name, a{" "}
          <Code>@registry/item</Code> reference, or a raw URL. The{" "}
          <Link href="/design-system/docs/registry" className="text-action-ink underline underline-offset-4">
            Registry
          </Link>{" "}
          page lists the exact command per item.
        </p>
        <CommandBlock command={button} />
      </DsSection>

      <DsSection id="diff" toc="diff" title="diff is now a flag on add">
        <p className="type-small mb-3 text-muted-foreground">
          Deprecated upstream in favour of re-running <Code>add</Code> with{" "}
          <Code>--diff</Code>.
        </p>
        <CommandBlock command={buttonDiff} />
      </DsSection>

      <DsSection id="search" toc="search" title="search lists what a registry serves">
        <p className="type-small mb-3 text-muted-foreground">
          Lists everything a registry serves.
        </p>
        <CommandBlock command="npx shadcn@latest search @elattar" />
      </DsSection>

      <Meta
        className="mt-6"
        items={[
          {
            k: "Non-interactive flags",
            v: "-y skips prompts, -o overwrites existing files, --dry-run previews without writing.",
          },
        ]}
      />

      <PageFootNav groupId="docs" slug="cli" />
    </>
  );
}
