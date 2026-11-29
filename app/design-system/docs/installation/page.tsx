import {
  Code,
  DsPageHeader,
  DsSection,
  Meta,
  Note,
  PageFootNav,
} from "@/components/ds/kit";
import { CommandBlock } from "@/components/ds/code-block";
import { commandFor } from "@/lib/ds/registry";

export default function InstallationPage() {
  const foundation = commandFor("source-foundation");
  const button = commandFor("button");

  return (
    <>
      <DsPageHeader
        eyebrow="Documentation"
        title="Installation"
        blurb="The foundation and a first component, installed with the shadcn CLI."
        meta={[
          { k: "CLI", v: "shadcn" },
          { k: "Namespaces", v: "@elattar · @elattar-blocks" },
        ]}
      />

      <DsSection id="requirements" toc="Requirements" title="A Next.js app on Tailwind v4 is all it needs">
        <Meta
          items={[
            { k: "Framework", v: "Next.js (App Router) with Tailwind CSS v4." },
            { k: "CLI", v: "The standard shadcn CLI. This repository adds no second CLI." },
            { k: "Registry", v: "Items are served under the @elattar and @elattar-blocks namespaces, declared in the consumer's components.json after init." },
          ]}
        />
      </DsSection>

      <DsSection
        id="init"
        toc="Init"
        title="Init creates components.json and leaves the tokens alone"
        description="The standard shadcn init."
      >
        <CommandBlock command="npx shadcn@latest init" />
      </DsSection>

      <DsSection
        id="foundation"
        toc="The foundation"
        title="The foundation arrives with anything you install"
        description="Every other item declares it as a registry dependency. Install it first to read it before adding a component."
      >
        <CommandBlock command={foundation} />
        <p className="type-small mt-4 text-muted-foreground">
          Installs <Code>styles/tokens.css</Code>, <Code>styles/typeset.css</Code>, <Code>styles/motion.css</Code>, <Code>styles/utilities.css</Code>, <Code>app/globals.css</Code>, <Code>lib/utils.ts</Code> and <Code>components/ui/icon.tsx</Code> with <Code>icon-swap.tsx</Code>.
        </p>
      </DsSection>

      <DsSection
        id="first-component"
        toc="A first component"
        title="A component pulls in what it depends on"
        description="Any base item installs the same way; registry dependencies resolve the foundation."
      >
        <CommandBlock command={button} />
      </DsSection>

      <DsSection id="fonts" toc="Fonts" title="Copy the two font files once">
        <Note title="One manual step">
          A registry item carries text, and a font file is binary, so the two faces cannot travel through the CLI. Copy <Code>public/fonts/geist-variable.woff2</Code> and <Code>public/fonts/geist-serif-variable.woff2</Code> from this repository into the same folder in your project. The <Code>@font-face</Code> rules in <Code>styles/tokens.css</Code> already point at them.
        </Note>
      </DsSection>

      <PageFootNav groupId="docs" slug="installation" />
    </>
  );
}
