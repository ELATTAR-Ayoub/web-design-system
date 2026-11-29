import type { ComponentDocMeta } from "@/lib/ds/docs/types";

export const meta: ComponentDocMeta = {
  name: "use-copy-to-clipboard",
  description:
    "Hook that copies text and reports idle, copied or failed, so every copy button shows the same three states.",
  dependencies: ["source-foundation"],
  exports: ["useCopyToClipboard", "CopyStatus"],
  sourcePath: "hooks/use-copy-to-clipboard.ts",
};
