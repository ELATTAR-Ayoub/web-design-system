"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { categoryHref, DS_GROUPS, DS_ROOT } from "@/lib/ds/nav";

type Crumb = { label: string; href?: string };

/* The trail for every design-system page, built once from the static nav:
   a route change is a map lookup, not a walk of every group. The last crumb
   is the current page (no href). */
const TRAILS = new Map<string, Crumb[]>();
for (const group of DS_GROUPS) {
  const root: Crumb = { label: "Design System", href: DS_ROOT };
  for (const category of group.categories) {
    const href = categoryHref(group, category);
    if (!TRAILS.has(href)) {
      TRAILS.set(href, [root, { label: group.title, href: group.href }, { label: category.title }]);
    }
  }
  if (!TRAILS.has(group.href)) TRAILS.set(group.href, [root, { label: group.title }]);
}

export function DsBreadcrumb() {
  const pathname = usePathname();
  const trail = pathname === DS_ROOT ? undefined : TRAILS.get(pathname);
  if (!trail) return null;

  return (
    <Breadcrumb className="mb-6">
      <BreadcrumbList>
        {trail.map((crumb, i) => (
          <Fragment key={i}>
            {i > 0 ? <BreadcrumbSeparator /> : null}
            <BreadcrumbItem>
              {crumb.href ? (
                <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
