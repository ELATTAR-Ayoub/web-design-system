/* The foundation pages as the reading system describes them. The nav data in
   lib/ds/nav.ts carries older blurbs; the docs pages read these instead. */
export const FOUNDATION_COPY: Record<string, { title: string; blurb: string }> = {
  colors: {
    title: "Color",
    blurb: "The shadcn neutral scale, one accent role, three signal hues, chart greys and the ink surface.",
  },
  typography: {
    title: "Typography",
    blurb: "Geist for everything, Geist Serif for the page title, Display to XSmall.",
  },
  spacing: {
    title: "Spacing and layout",
    blurb: "A 4px base, the radius steps and the app shell: 240, 704, 240.",
  },
  controls: {
    title: "Controls",
    blurb: "One height, one text and one corner per size, for every control.",
  },
  shadows: {
    title: "Depth",
    blurb: "Space and fill make the groups. Two shadows and the ink surface.",
  },
  motion: {
    title: "Motion",
    blurb: "240, 420, 700 and 1100, one ease-out curve, and reduced motion.",
  },
  icons: {
    title: "Icons",
    blurb: "Lucide through one Icon component: sizes, tones and the set.",
  },
};

/** The copy for a docs link, by its href's last segment, when it is a foundation. */
export function foundationCopy(href: string) {
  const slug = href.split("/").pop() ?? "";
  return FOUNDATION_COPY[slug];
}
