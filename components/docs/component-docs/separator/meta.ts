import type { ComponentDocMeta } from "@/lib/ds/docs/types";

export const meta: ComponentDocMeta = {
  name: "separator",
  description:
    "Separator — a boundary made of space, not a line: an empty 8px block (horizontal) or 8px column (vertical) with no fill, decorative by default so it stays out of the accessibility tree unless told it carries meaning.",
  dependencies: ["source-foundation"],
  exports: ["Separator"],
  sourcePath: "components/ui/separator.tsx",
};
