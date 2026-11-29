import { SchemaDisplayPreview, SchemaDisplayStateGrid } from "./schema-display-specimen";
import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Meta, Note } from "@/components/ds/kit";

import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "ai-schema-display",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description: "A PATCH endpoint with path and query parameters, a nested request body and a response. Collapse a section or expand the nested address object.",
      label: "SchemaDisplay",
      render: <SchemaDisplayPreview />,
      source: "import { SchemaDisplay } from \"@/components/ai-elements/schema-display\";\n\n<SchemaDisplay\n  description=\"Update the status or address of an order.\"\n  method=\"PATCH\"\n  parameters={[{ name: \"orderId\", type: \"string\", location: \"path\", required: true }]}\n  path=\"/orders/{orderId}\"\n  requestBody={[{ name: \"status\", type: \"string\", required: true }]}\n  responseBody={[{ name: \"id\", type: \"string\", required: true }]}\n/>",
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <>
          <p className="type-small text-muted-foreground">
            Vendored from Vercel AI Elements (Apache-2.0, see components/ai-elements/NOTICE.md) and restyled to the system, not redistributed through the registry.
          </p>
          <p className="type-small mt-2 text-muted-foreground">
            {"It uses Badge, Collapsible and Icon from components/ui."}
          </p>
        </>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description: "Pass method, path and, optionally, description, parameters, requestBody and responseBody. With no children SchemaDisplay draws the header, the description and whichever of the three sections have data. Properties nest through properties (an object) or items (an array); a property with either becomes a collapsible row. Compose children when you need a different layout, for example to add SchemaDisplayExample.",
      language: "tsx",
      code: "<SchemaDisplay\n  description={output.description}\n  method={output.method}\n  parameters={output.parameters}\n  path={output.path}\n  requestBody={output.requestBody}\n  responseBody={output.responseBody}\n/>",
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description: "Grey method badges with DELETE in the destructive colour, open or closed sections, and a loading skeleton while the schema is fetched.",
      blocks: [
        {
          body: <SchemaDisplayStateGrid />,
        },
        {
          label: "Every state, classified",
          body: (
            <Meta
              items={[
                { k: "rest", v: "A rounded-2xl card on the muted surface, no border: a header with the method badge and path (path parameters in braces are set apart in muted grey), an optional description, then the sections, each open by default, with their rows in a background-coloured well." },
                { k: "hover", v: "The section triggers and nested property triggers are the shared disclosure row and fill with the accent on hover. The header and static rows do not react." },
                { k: "focus-visible", v: "Each section and nested-property trigger is a button and shows the system focus ring." },
                { k: "pressed", v: "No separate treatment; the trailing chevron turns half a turn when a section or property is open." },
                { k: "loading", v: "loading: the section rows are replaced by three skeleton rows in the same well, the header stays, and the card carries aria-busy." },
                { k: "success", v: "N/A: GET, POST, PUT and PATCH are all the secondary (grey) Badge, because a method is not an outcome." },
                { k: "error", v: "DELETE uses the destructive Badge variant, the one method that harms. A required field gets a destructive \"required\" badge. Neither is a failure state." },
                { k: "disabled", v: "N/A. The triggers are disclosures with nothing to withhold." },
                { k: "empty", v: "Sections with no data are not drawn: no parameters, request body or response means the header (and description) only. A section whose data is an empty array is skipped as well." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      description: "Read from components/ai-elements/schema-display.tsx.",
      blocks: [
        {
          label: "SchemaDisplay",
          body: (
            <Meta
              items={[
                { k: "...HTMLAttributes<HTMLDivElement>", v: "Base classes: overflow-hidden rounded-2xl bg-muted." },
                { k: "method", v: "\"GET\" | \"POST\" | \"PUT\" | \"PATCH\" | \"DELETE\", required. DELETE is the destructive Badge; every other method is secondary (grey)." },
                { k: "path", v: "string, required. {name} segments are tinted as parameters." },
                { k: "description?", v: "string. Shown under the header, inset to the header text (optical-inline optical-lg)." },
                { k: "loading?", v: "boolean, default false. The schema is still being fetched: the sections are replaced by skeleton rows that hold their footprint, and the card takes aria-busy." },
                { k: "parameters?", v: "{ name, type, required?, description?, location?: \"path\" | \"query\" | \"header\" }[]" },
                { k: "requestBody? / responseBody?", v: "{ name, type, required?, description?, properties?, items? }[]. properties nests an object, items nests an array element (shown as name[])." },
                { k: "children?", v: "ReactNode. Replaces the default layout; the context stays available to the parts." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayHeader",
          body: (
            <Meta
              items={[
                { k: "...HTMLAttributes<HTMLDivElement>", v: "An optical optical-lg flex row (method badge, then path); no border." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayMethod",
          body: (
            <Meta
              items={[
                { k: "...ComponentProps<typeof Badge>", v: "Children default to the method; the Badge variant is chosen from it (destructive for DELETE, secondary otherwise)." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayPath",
          body: (
            <Meta
              items={[
                { k: "children?", v: "ReactNode. Defaults to the path with parameters set apart in text-muted-foreground. Children are rendered as plain nodes, not as HTML." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayDescription",
          body: (
            <Meta
              items={[
                { k: "children?", v: "ReactNode. Defaults to the description from context." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayContent / SchemaDisplayBody",
          body: (
            <Meta
              items={[
                { k: "...HTMLAttributes<HTMLDivElement>", v: "SchemaDisplayContent: disclosure-body flex flex-col gap-1 (8px in at the sides and bottom, a 10px corner for what it holds), sections separated by a gap, not a rule. SchemaDisplayBody: the same column without the inset." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayParameters",
          body: (
            <Meta
              items={[
                { k: "...ComponentProps<typeof Collapsible>", v: "A section titled Parameters with a count badge, open by default: a disclosure row (optical-md, leading glyph, trailing chevron) over a well of rows, or \"No parameters.\" when empty. children replace the default parameter rows." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayParameter",
          body: (
            <Meta
              items={[
                { k: "name, type, required?, description?, location?", v: "One optical-row optical-sm row: name, a type badge, a location badge and a required badge, with the description below." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayRequest / SchemaDisplayResponse",
          body: (
            <Meta
              items={[
                { k: "...ComponentProps<typeof Collapsible>", v: "Sections titled Request Body and Response, open by default; children replace the default rows." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayProperty",
          body: (
            <Meta
              items={[
                { k: "name, type, required?, description?, properties?, items?", v: "One property. With properties or items it is a collapsible optical-sm disclosure row with a braces or brackets glyph; a leaf keeps an empty glyph slot so its name sits on its siblings' axis." },
                { k: "depth?", v: "number, default 0. Nesting depth; each nested list is indented by ps-4, and rows open by default when depth is under 2." },
              ]}
            />
          ),
        },
        {
          label: "SchemaDisplayExample",
          body: (
            <Meta
              items={[
                { k: "...HTMLAttributes<HTMLPreElement>", v: "A pre in the type-code role on the ink surface, rounded-lg (concentric with the card), for a sample payload." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description: "The sections are Radix collapsibles; the badges and indentation are visual, so meaning must also be in text.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Disclosures", v: "Each section and each nested property with children is a button; Radix sets aria-expanded and aria-controls. Enter or Space toggles it." },
                { k: "Names and meaning", v: "The method is badge text (GET, POST), the location and required flags are badge text, not colour alone. Property names are plain text in the type-identifier role." },
                { k: "Structure", v: "There are no headings, lists or tables: the sections are buttons and the rows are divs, so a screen reader reads them in order without a count of properties. The Parameters count badge is the only quantity." },
                { k: "Target size", v: "Section triggers are 32px optical-md rows and nested property triggers 28px optical-sm rows, each the full width of the card." },
                { k: "Motion", v: "Section content animates its height through CollapsibleContent, and the chevron turns 180 degrees through disclosure-row; both fall under the blanket prefers-reduced-motion rule." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "why",
      title: "Why this exists",
      blocks: [
        {
          body: (
            <Note tone="action">
              {"An agent that designs or inspects an API needs to show an endpoint's contract in a compact, scannable form with the nesting intact. The AgentWorkspace draws its \"schema-display\" tool output with SchemaDisplay (components/agent/workspace/workspace-outputs.tsx), passing description, method, parameters, path, requestBody and responseBody straight from the tool result and letting the default layout choose the sections."}
            </Note>
          ),
        },
        {
          label: "Vendored changes",
          body: (
            <Note tone="action">
              {"The per-method palette classes are mapped onto the system's semantic Badge variants, grey first: a method is not a state, so only DELETE, which harms, carries a hue. The path-parameter highlight is the muted grey rather than an embedded blue palette class, because the system has no info hue. SchemaDisplayPath renders children as nodes instead of feeding a ReactNode into dangerouslySetInnerHTML. SchemaDisplayProperty replaces a raw per-depth pixel padding with ps-4 on each nested list, so every row keeps its optical box and the glyphs of one level share an axis. A loading prop draws skeleton rows."}
            </Note>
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
