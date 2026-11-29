import type { ComponentDocMeta } from "@/lib/ds/docs/types";

export const meta: ComponentDocMeta = {
  name: "textarea",
  description:
    "Textarea — a multi-line text field that grows to fit its content, sharing Input's filled box, hover fill, focus outline and invalid / valid rings rather than defining its own.",
  dependencies: ["source-foundation"],
  exports: ["Textarea"],
  sourcePath: "components/ui/textarea.tsx",
};
