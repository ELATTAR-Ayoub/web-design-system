import { docRoute, railEntriesIn } from "@/lib/ds/docs/catalog";
import { FAMILY_LABEL, FAMILY_LANDING, FAMILY_ORDER } from "@/lib/ds/families";
import { DOC_SECTIONS, DS_ROOT } from "@/lib/ds/nav";
import { foundationCopy } from "@/components/ds/foundation-copy";

/* The views rail's groups, built on the server. The rail and the drawer are
   client components (they read the pathname), but the list they draw is
   static: building it here keeps the whole catalog (every page's meta and the
   platform contract) out of the client bundle. The layout passes the result
   down as plain data, once per full load. */

export type RailEntry = { title: string; href: string };
export type RailGroup = { label: string; entries: RailEntry[] };

export function buildRailGroups(): RailGroup[] {
  const groups: RailGroup[] = [
    {
      label: "Sections",
      entries: DOC_SECTIONS.map(({ title, href }) => ({
        title: foundationCopy(href)?.title ?? title,
        href,
      })),
    },
  ];

  for (const family of FAMILY_ORDER) {
    const landing = FAMILY_LANDING[family];
    const entries: RailEntry[] = [
      ...(landing ? [{ title: landing.title, href: `${DS_ROOT}/components/${landing.slug}` }] : []),
      ...railEntriesIn(family).map(({ meta, contract }) => ({
        title: contract.title,
        href: docRoute(meta.name),
      })),
    ];
    if (entries.length) groups.push({ label: FAMILY_LABEL[family], entries });
  }

  return groups;
}
