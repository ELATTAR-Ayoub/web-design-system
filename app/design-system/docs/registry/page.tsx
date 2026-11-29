import {
  Code,
  DsPageHeader,
  DsSection,
  Meta,
  Note,
  PageFootNav,
} from "@/components/ds/kit";
import { CommandBlock } from "@/components/ds/code-block";
import { commandFor, readRegistryIndex } from "@/lib/ds/registry";
import { findCategory } from "@/lib/ds/nav";

const { group, category } = findCategory("docs", "registry");

export default function RegistryPage() {
  const index = readRegistryIndex();
  const items = index?.items ?? [];
  const byType = {
    style: items.filter((i) => i.type === "registry:style"),
    ui: items.filter((i) => i.type === "registry:ui"),
    hook: items.filter((i) => i.type === "registry:hook"),
    block: items.filter((i) => i.type === "registry:block"),
  };

  return (
    <>
      <DsPageHeader
        eyebrow={group.title}
        title={category.title}
        blurb={category.blurb}
        contents={category.contents}
      />

      <Note title="Source of truth" className="mt-10">
        Every command on this page is read at build time from{" "}
        <Code>public/r/commands.json</Code> and{" "}
        <Code>public/r/index.json</Code>, the files{" "}
        <Code>scripts/build-registry.mjs</Code> generates. None are typed by
        hand.
      </Note>

      <Note title="Production base URL" className="mt-3">
        The host in every command comes from one place:{" "}
        <Code>REGISTRY_URL</Code>, read by{" "}
        <Code>scripts/build-registry.mjs</Code> and defaulting to{" "}
        <Code>http://127.0.0.1:3200/r</Code> for local development. To publish
        for production, set <Code>REGISTRY_URL</Code> to the deployed origin,
        run <Code>npm run registry:build</Code>, and deploy the regenerated{" "}
        <Code>public/r</Code> directory. No code changes.
      </Note>

      <DsSection id="namespaces" toc="Namespaces" title="Two namespaces: items and blocks">
        <Meta
          items={[
            { k: "@elattar", v: "Foundation and UI items. Declared in components.json under registries." },
            { k: "@elattar-blocks", v: "Multi-file blocks. Declared separately because blocks build to a nested blocks/ path." },
          ]}
        />
      </DsSection>

      <DsSection
        id="foundation"
        toc="Foundation"
        title="One foundation item carries the four stylesheets"
        description={`${byType.style.length} item: the tokens, typeset, motion and utility stylesheets every other item depends on.`}
      >
        <CommandBlock command={commandFor("source-foundation")} />
      </DsSection>

      <DsSection
        id="ui-items"
        toc="UI items"
        title={`${byType.ui.length} UI items, each installed on its own`}
        description={`${byType.ui.length} components, plus ${byType.hook.length} standalone hooks. Every one declares the foundation as a registry dependency, so installing it pulls the foundation in automatically.`}
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {byType.ui.slice(0, 8).map((item) => (
            <div key={item.name} className="flex min-w-0 flex-col gap-1.5 rounded-lg bg-muted px-4 py-3">
              <p className="type-nav text-foreground">{item.title}</p>
              <Code>{commandFor(item.name)}</Code>
            </div>
          ))}
        </div>
        <p className="type-small mt-3 text-muted-foreground">
          {byType.ui.length} items total. See{" "}
          <Code>public/r/index.json</Code> for the full list, or run{" "}
          <Code>npx shadcn search @elattar</Code>.
        </p>
      </DsSection>

      <DsSection
        id="blocks"
        toc="Blocks"
        title="Blocks install a whole composition at once"
        description={`${byType.block.length} multi-file blocks: a whole console, a whole page shell.`}
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {byType.block.map((item) => (
            <div key={item.name} className="flex min-w-0 flex-col gap-1.5 rounded-lg bg-muted px-4 py-3">
              <p className="type-nav text-foreground">{item.title}</p>
              <Code>{commandFor(item.name)}</Code>
            </div>
          ))}
        </div>
      </DsSection>

      <PageFootNav groupId="docs" slug="registry" />
    </>
  );
}
