import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideGrid from "@/components/guides/GuideGrid";
import type { CardInfo } from "@/components/guides/GuideCard";
import { CATEGORIES, GUIDES } from "@/content/guides";
import { SITE_URL } from "@/lib/constants";
import { OG_BASE } from "@/lib/seo";

const TITLE = "Isotretinoin & Accutane Guides";
const DESCRIPTION =
  "Plain answers for people taking isotretinoin (Accutane, Roaccutane): cumulative dose, dry lips, alcohol, missed doses, the purge and more, with sources.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guides" },
  openGraph: {
    ...OG_BASE,
    type: "website",
    url: `${SITE_URL}/guides`,
    title: `${TITLE} | IsoLog`,
    description: DESCRIPTION,
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}/guides`,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "ItemList",
      itemListElement: GUIDES.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: g.h1,
        url: `${SITE_URL}/guides/${g.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Guides",
          item: `${SITE_URL}/guides`,
        },
      ],
    },
  ],
};

// Hand-written pages that are not guides (see components/ArticlePage.tsx).
const TRACKER: CardInfo = {
  href: "/accutane-tracker",
  title: "The Accutane tracker guide: stay on course from day one",
  summary:
    "What to track, why the cumulative dose matters, and a personal account of six years on low-dose isotretinoin.",
  tag: "Basics",
  cover: { photo: "tracker-cover", text: "Your course,\nfrom day one" },
};
const COMMUNITY: CardInfo = {
  href: "/accutane-community",
  title: "Where to find an Accutane community",
  summary: "Reddit, forums, support groups and the IsoLog community compared.",
  tag: "Daily life",
  cover: { photo: "community-cover", text: "You are not\ndoing this alone" },
};

/** Shown first, next to the tracker guide. */
const FEATURED = ["accutane-cumulative-dose-calculator", "accutane-side-effects"];

const toCard = (g: (typeof GUIDES)[number]): CardInfo => ({
  href: `/guides/${g.slug}`,
  title: g.h1,
  summary: g.summary,
  tag: g.category,
  cover: { photo: g.cover.photo, text: g.cover.text },
});
const featured = [
  TRACKER,
  ...GUIDES.filter((g) => FEATURED.includes(g.slug)).map(toCard),
];
const cards = [
  ...GUIDES.filter((g) => !FEATURED.includes(g.slug)).map(toCard),
  COMMUNITY,
];

export default function GuidesIndex() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-14">
          <h1 className="max-w-3xl text-balance text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
            Guides for your isotretinoin course
          </h1>
          <p className="mb-8 mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
            Plain answers to the questions that come up on Accutane, Roaccutane
            and other isotretinoin brands. Each guide links to the health
            services and studies it draws on.
          </p>

          <GuideGrid categories={CATEGORIES} featured={featured} cards={cards} />

          <p className="mt-16 max-w-2xl text-sm leading-relaxed text-ink-3">
            These guides are general information, not medical advice. Always
            follow your own prescriber and the leaflet that comes with your
            medicine.
          </p>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
    </>
  );
}
