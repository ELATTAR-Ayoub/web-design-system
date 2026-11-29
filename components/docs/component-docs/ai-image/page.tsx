import { ImagePreview, ImageStateGrid } from "./image-specimen";
import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Meta, Note } from "@/components/ds/kit";

import { meta } from "./meta";

export const spec: ComponentDocSpec = {
  name: "ai-image",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description: "A generated image from base64. The specimen uses a small inline SVG so nothing is fetched.",
      label: "Image",
      render: <ImagePreview />,
      source: "import { Image } from \"@/components/ai-elements/image\";\n\n<Image\n  alt=\"Abstract mountains under a low sun\"\n  base64={image.base64}\n  mediaType={image.mediaType}\n  uint8Array={image.uint8Array}\n/>",
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
      notes: (
        <>
          <p className="type-small text-muted-foreground">
            Vendored from Vercel AI Elements (Apache-2.0, see components/ai-elements/NOTICE.md) and restyled to the system, and not redistributed through the registry.
          </p>
          <p className="type-small mt-2 text-muted-foreground">
            {"It takes the shape of the AI SDK's experimental GeneratedImage type, so the result of an image generation call can be spread straight onto it. There is no component dependency beyond the cn helper."}
          </p>
        </>
      ),
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description: "Spread a generated image onto Image, or pass base64 and mediaType by hand. The uint8Array field is required by the type but not used: the picture is built from base64 and mediaType. Always pass alt; the component does not invent one.",
      language: "tsx",
      code: "import { Image } from \"@/components/ai-elements/image\";\n\n<Image alt={image.alt} className=\"w-full\" {...image.props} />",
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description: "One component for the whole lifecycle: a square skeleton while the image is generating, the picture, or an error with a next step. Nothing in it is interactive except the optional Try again button.",
      blocks: [
        {
          body: <ImageStateGrid />,
        },
        {
          label: "Every state, classified",
          body: (
            <Meta
              items={[
                { k: "rest", v: "An img with a data URL source, h-auto and max-w-full so it scales down with its container, and rounded-xl with overflow hidden." },
                { k: "hover", v: "N/A: not interactive." },
                { k: "focus-visible", v: "Only on the error's Try again button (the Button's outline). The img itself is not focusable." },
                { k: "pressed", v: "N/A: not interactive." },
                { k: "loading", v: "loading: a rounded-xl Skeleton in an aspect-square box (the footprint a generated image lands in), role=\"status\" with aria-busy and a screen-reader \"Generating image\"." },
                { k: "success", v: "N/A: no operation of its own." },
                { k: "error", v: "error: a destructive Alert. true uses \"The image couldn't be generated\"; a node replaces the title. With onRetry the description is a Try again button; without it, the words say what to do next." },
                { k: "disabled", v: "N/A: nothing to disable." },
                { k: "empty", v: "No base64 and no error renders nothing, so a half-finished result never shows a broken image." },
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
      description: "Read from components/ai-elements/image.tsx.",
      blocks: [
        {
          label: "Image",
          body: (
            <Meta
              items={[
                { k: "base64?", v: "string. The image bytes, base64 encoded, without a data: prefix. Optional while loading or after an error." },
                { k: "mediaType?", v: "string. For example image/png. Used to build the data URL." },
                { k: "uint8Array?", v: "Uint8Array. Accepted and discarded; it is not rendered." },
                { k: "loading?", v: "boolean, default false. Still generating: the square skeleton above. Note this replaces the img attribute of the same name; lazy loading does not apply to an inline data URL." },
                { k: "error?", v: "ReactNode | true. Generation failed: shown as a destructive Alert title; true uses the default wording." },
                { k: "onRetry?", v: "() => void. Adds a Try again button to the error." },
                { k: "alt?", v: "string. The alternative text. Not defaulted: leave it out and the picture has no description." },
                { k: "className?", v: "string. Merged after h-auto max-w-full overflow-hidden rounded-xl on the img, onto the skeleton box while loading, and onto the Alert on error." },
                { k: "...img attributes", v: "Any other img attribute (width, height, onLoad) is spread onto the element." },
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
      description: "At rest one img element, so its accessibility is its alt text; the loading and error faces carry their own announcements.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Role and name", v: "A native img. The name is the alt prop. There is no fallback, so an Image without alt is read as an unnamed image by some screen readers and skipped by others; pass alt for every generated picture, or alt=\"\" if it is purely decorative." },
                { k: "Loading and error", v: "Loading is role=\"status\" with aria-busy and a screen-reader \"Generating image\". The error is a destructive Alert (role=\"alert\"), so it is announced when it appears." },
                { k: "Keyboard", v: "Only the error's Try again button is reachable: Tab, then Enter or Space." },
                { k: "Target size", v: "Try again is a Button at size xs; the image itself is not a control." },
                { k: "Motion", v: "The skeleton's pulse only; reduced motion holds it still." },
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
              {"The AI SDK returns generated pictures as base64 plus a media type, and every surface that shows one would otherwise build the data URL and the sizing by hand. The AgentWorkspace renders generated image attachments through Image (components/agent/workspace/workspace-outputs.tsx, via generatedImage from reply-model.ts) so they scale to the column and share one radius."}
            </Note>
          ),
        },
        {
          label: "Vendored changes",
          body: (
            <Note tone="action">
              {"The source carries no Vendored change comments. The only deviation from the upstream file is that the unused uint8Array prop is destructured away so it never reaches the DOM, with an eslint exception for the unused name."}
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
