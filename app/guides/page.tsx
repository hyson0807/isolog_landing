import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
const MORE = [
  {
    href: "/accutane-community",
    h: "Where to find an Accutane community",
    p: "Reddit, forums, support groups and the IsoLog community compared.",
  },
  {
    href: "/isolog-vs-cleyra",
    h: "IsoLog vs Cleyra: which Accutane tracker fits you?",
    p: "Photos, symptoms, privacy, Android and price, side by side.",
  },
];

export default function GuidesIndex() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-14">
            <h1 className="max-w-3xl text-balance text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
              Guides for your isotretinoin course
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
              Plain answers to the questions that come up on Accutane,
              Roaccutane and other isotretinoin brands. Each guide lists the
              health services and studies it draws on.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <Link
            href="/accutane-tracker"
            className="group block rounded-3xl border border-line bg-white p-6 md:p-8"
          >
            <span className="text-sm text-ink-3">Start here</span>
            <span className="mt-1 block text-2xl font-medium text-ink transition-colors duration-150 group-hover:text-brand-ink">
              The Accutane tracker guide: stay on course from day one
            </span>
            <span className="mt-2 block max-w-2xl leading-relaxed text-ink-2">
              What to track, why the cumulative dose matters, and a personal
              account of six years on low-dose isotretinoin.
            </span>
          </Link>

          {CATEGORIES.map((category) => {
            const guides = GUIDES.filter((g) => g.category === category);
            if (guides.length === 0) return null;
            return (
              <section key={category} className="mt-12 lg:mt-16">
                <h2 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                  {category}
                </h2>
                <ul className="mt-4 grid gap-x-6 border-b border-line md:grid-cols-2">
                  {guides.map((g) => (
                    <li key={g.slug} className="border-t border-line">
                      <Link href={`/guides/${g.slug}`} className="group block py-5">
                        <span className="text-lg font-medium text-ink transition-colors duration-150 group-hover:text-brand-ink">
                          {g.h1}
                        </span>
                        <span className="mt-1 block text-ink-2">{g.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          <section className="mt-12 lg:mt-16">
            <h2 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              Apps and community
            </h2>
            <ul className="mt-4 grid gap-x-6 border-b border-line md:grid-cols-2">
              {MORE.map((m) => (
                <li key={m.href} className="border-t border-line">
                  <Link href={m.href} className="group block py-5">
                    <span className="text-lg font-medium text-ink transition-colors duration-150 group-hover:text-brand-ink">
                      {m.h}
                    </span>
                    <span className="mt-1 block text-ink-2">{m.p}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-12 max-w-2xl text-sm leading-relaxed text-ink-3">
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
