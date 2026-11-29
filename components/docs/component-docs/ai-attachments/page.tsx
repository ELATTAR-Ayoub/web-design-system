import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Code, Meta, Note, Panel, StateCell, StateGrid } from "@/components/ds/kit";

import {
  AttachmentHoverSpecimen,
  AttachmentsEmptySpecimen,
  AttachmentsSpecimen,
} from "./attachments-specimen";
import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "ai-attachments",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "Four attachments as inline chips: an image, a document, audio and a source page. Each chip shows its remove control at rest, and removing asks to confirm.",
      label: "Attachments",
      render: (
        <Panel label="Attachments" note="inline">
          <AttachmentsSpecimen variant="inline" />
        </Panel>
      ),
      source: `import {
  Attachment,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
} from "@/components/ai-elements/attachments";

<Attachments variant="inline">
  {items.map((item) => (
    <Attachment key={item.id} data={item} onRemove={() => remove(item.id)}>
      <AttachmentPreview />
      <AttachmentInfo />
      <AttachmentRemove />
    </Attachment>
  ))}
</Attachments>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <p className="type-small text-muted-foreground">
          Vendored from Vercel AI Elements (Apache-2.0, see components/ai-elements/NOTICE.md) and restyled to the system, not redistributed through the registry. It uses the base Button, Hover Card and Icon, so those ship with it. Its data type comes from the <Code>ai</Code> package (<Code>FileUIPart</Code>, <Code>SourceDocumentUIPart</Code>).
        </p>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "Attachments sets the variant for everything inside it; each Attachment takes one data item (a file part or a source-document part, plus an id) and decides its layout from that variant. Nest AttachmentPreview, AttachmentInfo and AttachmentRemove inside it. AttachmentRemove renders nothing unless the Attachment has an onRemove. Wrap an Attachment in AttachmentHoverCard to show a larger preview.",
      language: "tsx",
      code: `import {
  Attachment,
  AttachmentHoverCard,
  AttachmentHoverCardContent,
  AttachmentHoverCardTrigger,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
} from "@/components/ai-elements/attachments";

<Attachments variant="inline">
  <AttachmentHoverCard>
    <AttachmentHoverCardTrigger asChild>
      <Attachment data={file} onRemove={() => remove(file.id)}>
        <AttachmentPreview />
        <AttachmentInfo />
        <AttachmentRemove label="Remove pack-shot.jpg" />
      </Attachment>
    </AttachmentHoverCardTrigger>
    <AttachmentHoverCardContent>{/* the full image */}</AttachmentHoverCardContent>
  </AttachmentHoverCard>
</Attachments>`,
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description: "Rest, hover, uploading, failed and empty; the cells render the real component.",
      blocks: [
        {
          body: (
            <StateGrid cols={3}>
              <StateCell label="rest" note="grid, inline and list variants (below)">
                <AttachmentsSpecimen items={[{ id: "a", type: "file", mediaType: "application/pdf", filename: "campaign-brief.pdf", url: "data:application/pdf;base64,JVBERi0=" }]} variant="inline" />
              </StateCell>
              <StateCell label="hover" note="the chip fills with the accent">
                <AttachmentHoverSpecimen />
              </StateCell>
              <StateCell label="loading" note="loading · spinner in the preview slot, aria-busy">
                <AttachmentsSpecimen items={[{ id: "u", type: "file", mediaType: "image/jpeg", filename: "pack-shot.jpg", url: "/imgs/sample-photo.jpg" }]} loading variant="inline" />
              </StateCell>
              <StateCell label="error" note="invalid · tinted, aria-invalid, named in the preview">
                <AttachmentsSpecimen items={[{ id: "f", type: "file", mediaType: "application/pdf", filename: "campaign-brief.pdf", url: "data:application/pdf;base64,JVBERi0=" }]} invalid variant="inline" />
              </StateCell>
              <StateCell label="loading, grid" note="the 96px tile keeps its footprint">
                <AttachmentsSpecimen items={[{ id: "g", type: "file", mediaType: "image/jpeg", filename: "pack-shot.jpg", url: "/imgs/sample-photo.jpg" }]} loading variant="grid" />
              </StateCell>
              <StateCell label="empty" note="AttachmentEmpty">
                <AttachmentsEmptySpecimen />
              </StateCell>
            </StateGrid>
          ),
        },
        {
          body: (
            <Note tone="action" title="N/A rows">
              <p>
                <strong>focus-visible</strong> and <strong>pressed</strong> belong to the remove Button, which is the only control inside a chip; the chip itself is not focusable. <strong>loading</strong> (<Code>loading</Code>) and <strong>error</strong> (<Code>invalid</Code>) are set by the code that stages the files: the preview slot becomes a Spinner or a red alert glyph, in the same footprint. <strong>success</strong> is the rest state: a staged file is simply there. <strong>disabled</strong> does not apply: leave out <Code>onRemove</Code> and the remove button is not rendered at all.
              </p>
            </Note>
          ),
        },
      ],
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description: "The grid and list variants. Grid shows only the preview, so it suits images; list adds the file name and its media type.",
      label: "Variants",
      render: (
        <div className="flex flex-col gap-4">
          <Panel label="Grid" note="96px squares, remove in the corner">
            <AttachmentsSpecimen variant="grid" />
          </Panel>
          <Panel label="List" note="showMediaType">
            <div className="w-full max-w-md">
              <AttachmentsSpecimen showMediaType variant="list" />
            </div>
          </Panel>
        </div>
      ),
      source: `<Attachments variant="grid">…</Attachments>

<Attachments variant="list">
  <Attachment data={item} onRemove={remove}>
    <AttachmentPreview />
    <AttachmentInfo showMediaType />
    <AttachmentRemove />
  </Attachment>
</Attachments>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      description: "Read from components/ai-elements/attachments.tsx.",
      blocks: [
        {
          label: "Attachments",
          anchor: "api-attachments",
          body: (
            <Meta
              items={[
                { k: "variant?", v: '"grid" | "inline" | "list": default "grid". Grid and inline wrap with gap-2 (grid also sits at the inline end with ms-auto w-fit); list stacks in a column.' },
                { k: "…div props", v: "Forwarded to the container." },
              ]}
            />
          ),
        },
        {
          label: "Attachment",
          anchor: "api-attachment",
          body: (
            <Meta
              items={[
                { k: "data", v: "AttachmentData: a FileUIPart or SourceDocumentUIPart with an id. Required. It decides the media category: image, video, audio, document (application/ or text/), source or unknown." },
                { k: "onRemove?", v: "() => void: enables AttachmentRemove." },
                { k: "loading?", v: "boolean, default false. Still uploading or processing: the preview shows a Spinner (\"Uploading\") and the item is aria-busy. The footprint does not change." },
                { k: "invalid?", v: "boolean, default false. The upload failed or the file was rejected: the item is aria-invalid and the preview shows a red alert glyph labelled \"Upload failed\". The inline chip tints to bg-destructive/8 with destructive ink, the grid tile takes a 1.5px destructive ring, the list row tints. Say why next to it." },
                { k: "…div props", v: "Forwarded. Grid is a 96px rounded-xl square; inline is a filled 32px chip (optical-sm on 14/20 nav text, bg-muted, no border) whose preview and remove control are its 20px icons, inset as far from the edge as from the top, and which fills with the accent on hover; list is an optical-lg card row on bg-background with a shadow, its thumbnail concentric with its corners." },
              ]}
            />
          ),
        },
        {
          label: "AttachmentPreview",
          anchor: "api-preview",
          body: (
            <Meta
              items={[
                { k: "fallbackIcon?", v: "ReactNode: replaces the category icon shown when there is no image or video URL." },
                { k: "…div props", v: "Forwarded. Loading renders a Spinner, invalid a red alert glyph; otherwise an image or video file with a URL renders the media itself, and everything else renders the category icon at xs (inline) or md size, muted." },
              ]}
            />
          ),
        },
        {
          label: "AttachmentInfo",
          anchor: "api-info",
          body: (
            <Meta
              items={[
                { k: "showMediaType?", v: "boolean: also print the media type under the name. Default false." },
                { k: "…div props", v: "Forwarded. Renders nothing in the grid variant. The name is the file name, a source's title, or \"Image\" / \"Attachment\"; it truncates." },
              ]}
            />
          ),
        },
        {
          label: "AttachmentRemove",
          anchor: "api-remove",
          body: (
            <Meta
              items={[
                { k: "label?", v: 'string, the accessible name. Default "Remove <filename>" (for example "Remove pack-shot.jpg"), from the label of the attachment itself, so a list of remove buttons never reads as one repeated name.' },
                { k: "children?", v: "Replaces the X glyph." },
                { k: "…Button props", v: "Forwarded. Inline, it is the chip's trailing optical icon (a 20px glyph box, hit area stretched to 40px); grid is a secondary icon-xs button in the corner; list is a ghost icon-sm button. Always visible: a destructive control is never hidden behind hover. Renders nothing without an onRemove on the Attachment. Its click does not bubble to the chip." },
                { k: "Confirmation", v: 'Pressing it opens an AlertDialogConfirm naming the attachment; onRemove runs only from its Remove button.' },
              ]}
            />
          ),
        },
        {
          label: "AttachmentHoverCard and AttachmentEmpty",
          anchor: "api-hovercard",
          body: (
            <Meta
              items={[
                { k: "AttachmentHoverCard openDelay? closeDelay?", v: "Base Hover Card; both delays default to 0." },
                { k: "AttachmentHoverCardTrigger / Content", v: 'Base Hover Card parts; Content aligns "start", is w-auto and has p-2.' },
                { k: "AttachmentEmpty children?", v: 'Default "No attachments", centred in muted type-small.' },
              ]}
            />
          ),
        },
        {
          label: "Helpers and hooks",
          anchor: "api-helpers",
          body: (
            <Meta
              items={[
                { k: "getMediaCategory(data)", v: "AttachmentMediaCategory: \"source\" for source documents, otherwise from the media type." },
                { k: "getAttachmentLabel(data)", v: "string: the name a chip shows." },
                { k: "useAttachmentsContext()", v: 'The { variant } of the nearest Attachments, or { variant: "grid" } outside one.' },
                { k: "useAttachmentContext()", v: "The data, category, onRemove and variant of the nearest Attachment: throws outside one." },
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
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Roles and names", v: 'A chip is a plain div, not a control. Images carry alt text from the file name (or "Image"). The remove button is a real button named by its label plus a screen-reader-only copy of the same text, so give it the file name.' },
                { k: "Keyboard", v: "The remove button is reachable by Tab and acts on Enter or Space; it is visible at rest in every variant and shows the Button's focus outline. Removing asks first through AlertDialogConfirm." },
                { k: "Busy and failed", v: "loading sets aria-busy on the item and names the Spinner \"Uploading\"; invalid sets aria-invalid and names the glyph \"Upload failed\". Put the reason in text beside the attachment." },
                { k: "Target sizes", v: "The inline remove is a 20px glyph box whose hit area a pseudo-element stretches to 40px, so the chip does not grow. The grid remove is a 24px icon-xs button in the tile corner; the list remove is a 32px icon-sm button." },
                { k: "Motion", v: "Hover fills use a short colour transition from the motion tokens; the list row rises 2px on hover. Reduced motion collapses both to a single frame." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "why",
      title: "Why",
      blocks: [
        {
          body: (
            <p className="type-small text-muted-foreground">
              A message with files needs the same chip in several places, and the three variants cover them: grid for a gallery of images, inline for the row above a text box, list for a manager panel. The AgentWorkspace uses the inline variant in <Code>components/agent/workspace/workspace-composer.tsx</Code>: each staged file is an <Code>Attachment</Code> in the composer header, where the preview swaps for the remove button on hover and a hover card shows the full image. Vendored changes: the inline chip is filled (<Code>bg-secondary</Code>) so it reads as an object in the message box rather than an outline drawn on the box&rsquo;s own surface; the remove button dropped its own rounded classes because Button already ships the pill radius, sizes its icon through <Code>Icon</Code> instead of a selector hack, and keeps a 40px hit area behind a small visual.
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
