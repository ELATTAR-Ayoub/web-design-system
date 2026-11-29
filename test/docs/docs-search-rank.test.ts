/**
 * The docs search's ranking (`rankResult`, the cmdk `filter` of
 * components/docs/chrome/docs-search-dialog.tsx): a title match always
 * outranks a match found only in the blurb, so "toggle group" opens the
 * Toggle Group page rather than a section whose blurb mentions toggles.
 */

import { describe, expect, it } from "vitest";

import { rankResult } from "@/components/docs/chrome/docs-search-dialog";

const TOGGLE_GROUP = ["Toggle Group", "toggle-group A set of two-state buttons"];
const TOGGLE = ["Toggle", "toggle A two-state button"];
const SPACING = ["Spacing", "Every gap is a multiple of 4; a toggle group sits on the grid"];

const rank = (search: string, keywords: string[]) => rankResult("id", search, keywords);

describe("docs search ranking", () => {
  it("puts an exact title above a title prefix above a blurb match", () => {
    expect(rank("toggle group", TOGGLE_GROUP)).toBeGreaterThan(rank("toggle group", SPACING));
    expect(rank("toggle", TOGGLE)).toBeGreaterThan(rank("toggle", TOGGLE_GROUP));
    expect(rank("toggle", TOGGLE_GROUP)).toBeGreaterThan(rank("toggle", SPACING));
  });

  it("matches title words in any order and by prefix", () => {
    expect(rank("group togg", TOGGLE_GROUP)).toBeGreaterThan(rank("group togg", SPACING));
  });

  it("is case-insensitive and keeps every item for an empty query", () => {
    expect(rank("TOGGLE GROUP", TOGGLE_GROUP)).toBe(1);
    expect(rank("  ", SPACING)).toBe(1);
  });

  it("drops an item that does not match every word", () => {
    expect(rank("toggle calendar", TOGGLE_GROUP)).toBe(0);
  });
});
