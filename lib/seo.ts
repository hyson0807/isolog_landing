import type { Metadata } from "next";

// Last real content change of the hand-written pages. Feeds the sitemap, the
// visible date and the Article schema. Guides carry their own `updated`.
export const PAGE_UPDATED = {
  home: "2026-12-26",
  about: "2026-12-24",
  tracker: "2026-12-26",
  community: "2026-12-26",
  versusCleyra: "2026-12-26",
  legal: "2026-12-12",
} as const;

// Next merges `metadata` shallowly: a page that sets `openGraph` REPLACES the
// layout's whole object rather than merging into it. So any page with its own
// openGraph must re-supply these shared fields or it silently loses them.
export const OG_BASE = {
  siteName: "IsoLog",
  locale: "en_US",
  images: [
    {
      url: "/og.png",
      width: 1200,
      height: 630,
      alt: "IsoLog home screen next to the line: Track every dose of your Accutane course",
    },
  ],
} satisfies Metadata["openGraph"];
