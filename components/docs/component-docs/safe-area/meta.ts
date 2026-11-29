import type { ComponentDocMeta } from "@/lib/ds/docs/types";

export const meta: ComponentDocMeta = {
  name: "safe-area",
  description:
    "The system-bar contract: the notch, the rounded corner and the home indicator, as seven `*-safe` padding utilities that read the device's own `env(safe-area-inset-*)` values and fall back to `0px` everywhere that reports none.",
  dependencies: [],
  exports: [],
  sourcePath: "styles/utilities.css",
};
