"use client";

import { Image } from "@/components/ai-elements/image";
import { Panel, StateCell, StateGrid } from "@/components/ds/kit";

import { SAMPLE_IMAGE_BASE64 } from "./image-sample";

const EMPTY_BYTES = new Uint8Array();
const ALT = "Abstract mountains under a low sun";

export function ImagePreview() {
  return (
    <Panel label="Image" note="base64 + mediaType, data URL src">
      <Image alt={ALT} base64={SAMPLE_IMAGE_BASE64} mediaType="image/svg+xml" uint8Array={EMPTY_BYTES} />
    </Panel>
  );
}

export function ImageStateGrid() {
  return (
    <StateGrid cols={3}>
      <StateCell label="rest" note="fixed width, rounded-xl">
        <Image
          alt={ALT}
          base64={SAMPLE_IMAGE_BASE64}
          className="w-40"
          mediaType="image/svg+xml"
          uint8Array={EMPTY_BYTES}
        />
      </StateCell>
      <StateCell label="constrained" note="max-w-full keeps it inside a narrow parent">
        <div className="w-24">
          <Image alt={ALT} base64={SAMPLE_IMAGE_BASE64} mediaType="image/svg+xml" uint8Array={EMPTY_BYTES} />
        </div>
      </StateCell>
      <StateCell label="loading" note="a square skeleton, role=status, aria-busy">
        <Image alt={ALT} className="w-40" loading />
      </StateCell>
      <StateCell label="error, with retry" note="error + onRetry">
        <Image alt={ALT} error onRetry={() => {}} />
      </StateCell>
      <StateCell label="error, no retry" note="error · the next step is in the words">
        <Image alt={ALT} error="The prompt was blocked by the content filter" />
      </StateCell>
      <StateCell label="empty" note="no base64 and no error · renders nothing">
        <Image alt={ALT} />
      </StateCell>
    </StateGrid>
  );
}
