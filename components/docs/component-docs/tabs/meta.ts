import type { ComponentDocMeta } from "@/lib/ds/docs/types";

export const meta: ComponentDocMeta = {
  name: "tabs",
  description:
    "Switchable content panels whose selected trigger marks itself: raised in a segmented track, or a thin underline.",
  dependencies: ["source-foundation"],
  exports: ["Tabs", "TabsContent", "TabsList", "TabsTrigger", "tabsListVariants"],
  sourcePath: "components/ui/tabs.tsx",
};
