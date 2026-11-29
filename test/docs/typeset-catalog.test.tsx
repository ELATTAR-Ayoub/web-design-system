/**
 * The Typeset catalog is the one list of the public type roles that
 * `/design-system/typography` renders; `/design-system/docs/typeset`
 * redirects there rather than keeping a second list.
 *
 * Contract asserted here: the catalog holds exactly the 22 roles in
 * `lib/ds/platform-contract.ts` TYPOGRAPHY (the reading system: Page title,
 * Display to XSmall, Label, and the interface and figure roles), each once,
 * and renders them in two groups: the page scale in the reading system's
 * order, then the interface roles.
 */

import { describe, expect, it } from "vitest";
import { render, within } from "@testing-library/react";

import { TYPESET_ROLES, TypesetCatalog } from "@/components/ds/typeset-catalog";
import { TYPOGRAPHY } from "@/lib/ds/platform-contract";

const PAGE_ORDER = [
  "title",
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "lead",
  "h5",
  "body",
  "small",
  "xsmall",
  "label",
];

const EXTRA_ORDER = [
  "nav",
  "control",
  "cta",
  "identifier",
  "code",
  "number-sm",
  "number-base",
  "number-md",
  "number-lg",
  "number-xl",
];

const roleOf = (cls: string) => cls.replace(/^type-/, "");

describe("TYPESET_ROLES", () => {
  it("is exactly the 22 roles of the platform contract, each once", () => {
    const roles = TYPESET_ROLES.map((r) => roleOf(r.cls));
    expect(roles).toHaveLength(22);
    expect(new Set(roles).size).toBe(roles.length);
    expect([...roles].sort()).toEqual(TYPOGRAPHY.map((t) => t.role).sort());
  });

  it("has no retired role", () => {
    expect(TYPESET_ROLES.map((r) => roleOf(r.cls))).not.toContain("badge");
  });

  it("names Geist Serif for the title and monospace only for code", () => {
    const face = (role: string) => TYPESET_ROLES.find((r) => roleOf(r.cls) === role)?.face;
    expect(face("title")).toBe("Geist Serif");
    expect(face("code")).toMatch(/^Monospace/);
    for (const r of TYPESET_ROLES) {
      if (!["title", "code"].includes(roleOf(r.cls))) expect(r.face).toBeUndefined();
    }
  });
});

describe("<TypesetCatalog />", () => {
  it("renders the page scale in the reading system's order", () => {
    const { container } = render(<TypesetCatalog group="page" />);
    const group = container.querySelector('[data-testid="typeset-group-page"]') as HTMLElement;
    expect(group).toBeTruthy();
    expect(
      within(group).getAllByTestId("typeset-role").map((el) => el.getAttribute("data-role")),
    ).toEqual(PAGE_ORDER);
  });

  it("renders the interface roles in order", () => {
    const { container } = render(<TypesetCatalog group="extra" />);
    const group = container.querySelector('[data-testid="typeset-group-extra"]') as HTMLElement;
    expect(group).toBeTruthy();
    expect(
      within(group).getAllByTestId("typeset-role").map((el) => el.getAttribute("data-role")),
    ).toEqual(EXTRA_ORDER);
  });
});
