import type { ComponentDocMeta } from "@/lib/ds/docs/types";

export const meta: ComponentDocMeta = {
  name: "toggle-group",
  description:
    "A row or column of toggles acting as one control, on one track; the pressed item is the raised segment.",
  dependencies: ["source-foundation", "toggle"],
  exports: ["ToggleGroup", "ToggleGroupItem"],
  sourcePath: "components/ui/toggle-group.tsx",
};
