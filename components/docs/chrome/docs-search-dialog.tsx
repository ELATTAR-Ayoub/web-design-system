"use client";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { catalogEntries, docRoute } from "@/lib/ds/docs/catalog";
import { plainDescription } from "@/lib/ds/docs/description";
import { FAMILY_LABEL } from "@/lib/ds/families";
import { DOC_SECTIONS } from "@/lib/ds/nav";

/* The search palette's body, loaded on first use (`docs-search.tsx`). It owns
   the index, so the catalog and cmdk reach the client only when someone
   searches, not with every page's header. */

type Result = { id: string; title: string; href: string; value: string };

const GROUP_ORDER = ["Sections", "Components", "Effects", "Agent", "Charts"];

/** Built once per load and already grouped, so a render maps; it never filters. */
const GROUPS: { heading: string; results: Result[] }[] = (() => {
  const byGroup = new Map<string, Result[]>(GROUP_ORDER.map((group) => [group, []]));
  for (const section of DOC_SECTIONS) {
    byGroup.get("Sections")!.push({
      id: `section:${section.href}`,
      title: section.title,
      href: section.href,
      value: `${section.title} ${section.blurb}`,
    });
  }
  for (const { meta, contract } of catalogEntries()) {
    byGroup.get(FAMILY_LABEL[contract.family])?.push({
      id: `item:${meta.name}`,
      title: contract.title,
      href: docRoute(meta.name),
      value: `${contract.title} ${meta.name} ${plainDescription(meta.description)}`,
    });
  }
  return GROUP_ORDER.map((heading) => ({ heading, results: byGroup.get(heading)! })).filter(
    (group) => group.results.length > 0,
  );
})();

export default function DocsSearchDialog({
  open,
  onOpenChange,
  onSelect,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (href: string) => void;
}) {
  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search the documentation"
      description="Find a component, an effect, a chart or a documentation section"
    >
      <CommandInput placeholder="Search components, effects, charts…" />
      <CommandList>
        <CommandEmpty>Nothing matches that.</CommandEmpty>
        {GROUPS.map((group) => (
          <CommandGroup key={group.heading} heading={group.heading}>
            {group.results.map((result) => (
              <CommandItem key={result.id} value={result.value} onSelect={() => onSelect(result.href)}>
                {result.title}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
