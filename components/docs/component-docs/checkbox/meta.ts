import type { ComponentDocMeta } from "@/lib/ds/docs/types";

export const meta: ComponentDocMeta = {
  name: "checkbox",
  description:
    "A 20px box whose tick draws itself when checked, with an indeterminate state for a partial selection.",
  dependencies: ["content-change", "source-foundation"],
  exports: ["Checkbox", "CheckboxMark", "checkboxControlClassName"],
  sourcePath: "components/ui/checkbox.tsx",
};
