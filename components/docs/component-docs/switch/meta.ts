import type { ComponentDocMeta } from "@/lib/ds/docs/types";

export const meta: ComponentDocMeta = {
  name: "switch",
  description:
    "A knob sitting in a socket.",
  dependencies: ["content-change", "source-foundation"],
  exports: ["Switch"],
  sourcePath: "components/ui/switch.tsx",
};
