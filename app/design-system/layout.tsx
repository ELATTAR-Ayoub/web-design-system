import { DocsShell } from "@/components/docs/chrome/docs-shell";
import { buildRailGroups } from "@/components/docs/chrome/rail-groups";

// Static: the catalog does not change between requests.
const RAIL_GROUPS = buildRailGroups();

export default function DesignSystemLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocsShell railGroups={RAIL_GROUPS}>{children}</DocsShell>;
}
