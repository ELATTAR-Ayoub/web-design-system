import type { ComponentDocMeta } from "@/lib/ds/docs/types";

export const meta: ComponentDocMeta = {
  name: "button-group",
  description:
    "ButtonGroup — groups adjacent buttons, inputs, and selects into one control, horizontal or vertical, with space rather than a fused border: every member keeps its own shape a small gap apart.",
  dependencies: ["separator", "source-foundation"],
  exports: ["ButtonGroup", "ButtonGroupSeparator", "ButtonGroupText", "buttonGroupVariants"],
  sourcePath: "components/ui/button-group.tsx",
};
