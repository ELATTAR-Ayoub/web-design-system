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

type Result = { id: string; title: string; href: string; keywords: string[] };

const GROUP_ORDER = ["Sections", "Components", "Effects", "Agent", "Charts"];

/** Built once per load and already grouped, so a render maps; it never filters. */
const GROUPS: { heading: string; results: Result[] }[] = (() => {
  const byGroup = new Map<string, Result[]>(GROUP_ORDER.map((group) => [group, []]));
  for (const section of DOC_SECTIONS) {
    byGroup.get("Sections")!.push({
      id: `section:${section.href}`,
      title: section.title,
      href: section.href,
      keywords: [section.title, section.blurb],
    });
  }
  for (const { meta, contract } of catalogEntries()) {
    byGroup.get(FAMILY_LABEL[contract.family])?.push({
      id: `item:${meta.name}`,
      title: contract.title,
      href: docRoute(meta.name),
      keywords: [contract.title, `${meta.name} ${plainDescription(meta.description)}`],
    });
  }
  return GROUP_ORDER.map((heading) => ({ heading, results: byGroup.get(heading)! })).filter(
    (group) => group.results.length > 0,
  );
})();

function words(text: string) {
  return text.toLowerCase().split(/[\s-]+/).filter(Boolean);
}

/** cmdk `filter`: a title match always outranks a blurb match, so "toggle
 *  group" opens the Toggle Group page, not a section that mentions toggles.
 *  `keywords` is `[title, rest]`; the item `value` is only its unique id. */
export function rankResult(_value: string, search: string, keywords: string[] = []) {
  const query = words(search);
  if (query.length === 0) return 1;
  const [title = "", rest = ""] = keywords;
  const titleText = title.toLowerCase();
  const joined = query.join(" ");
  if (titleText === joined) return 1;
  if (titleText.startsWith(joined)) return 0.9;
  const titleWords = words(title);
  const inTitle = (q: string) => titleWords.some((w) => w.startsWith(q));
  if (query.every(inTitle)) return 0.8;
  if (titleText.includes(joined)) return 0.7;
  const restText = rest.toLowerCase();
  const anywhere = (q: string) => inTitle(q) || restText.includes(q);
  if (query.every(anywhere)) return query.some(inTitle) ? 0.4 : 0.2;
  return 0;
}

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
      filter={rankResult}
    >
      <CommandInput placeholder="Search components, effects, charts…" />
      <CommandList>
        <CommandEmpty>Nothing matches that.</CommandEmpty>
        {GROUPS.map((group) => (
          <CommandGroup key={group.heading} heading={group.heading}>
            {group.results.map((result) => (
              <CommandItem
                key={result.id}
                value={result.id}
                keywords={result.keywords}
                onSelect={() => onSelect(result.href)}
              >
                {result.title}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
