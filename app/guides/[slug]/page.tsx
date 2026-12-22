import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StoreBadges from "@/components/StoreBadges";
import CumulativeDoseCalculator from "@/components/guides/CumulativeDoseCalculator";
import {
  GUIDES,
  SOURCES,
  formatGuideDate,
  getGuide,
  relatedGuides,
} from "@/content/guides";
import { SITE_URL } from "@/lib/constants";
import { OG_BASE } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Only the guides in content/guides exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const url = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      ...OG_BASE,
      type: "article",
      url: `${SITE_URL}${url}`,
      title: guide.title,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
  };
}

const TOOLS = {
  "cumulative-dose": CumulativeDoseCalculator,
} as const;

const LINK =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";
const H2 = "text-2xl font-medium tracking-tight text-ink sm:text-3xl";

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  const url = `${SITE_URL}/guides/${guide.slug}`;
  const Tool = guide.tool ? TOOLS[guide.tool] : null;
  const related = relatedGuides(guide);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        image: `${SITE_URL}/og.png`,
        mainEntityOfPage: url,
        inLanguage: "en",
        datePublished: guide.published,
        dateModified: guide.updated,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        citation: guide.sources.map((key) => SOURCES[key].url),
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "IsoLog",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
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
          { "@type": "ListItem", position: 3, name: guide.h1, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Header />
      <main className="flex-1">
        <article>
          <header className="border-b border-line">
            <div className="mx-auto max-w-3xl px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-14">
              <nav aria-label="Breadcrumb" className="text-sm text-ink-3">
                <Link href="/" className="transition-colors duration-150 hover:text-ink">
                  Home
                </Link>
                <span className="px-1.5" aria-hidden>
                  /
                </span>
                <Link
                  href="/guides"
                  className="transition-colors duration-150 hover:text-ink"
                >
                  Guides
                </Link>
                <span className="px-1.5" aria-hidden>
                  /
                </span>
                <span className="text-ink-2">{guide.category}</span>
              </nav>
              <h1 className="mt-5 text-balance text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
                {guide.h1}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-2">
                {guide.lede}
              </p>
              <p className="mt-6 text-sm text-ink-3">
                By the maker of IsoLog. Last updated{" "}
                <time dateTime={guide.updated}>
                  {formatGuideDate(guide.updated)}
                </time>
                . General information, not medical advice
              </p>
            </div>
          </header>

          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16">
            {Tool && (
              <div className="mb-12">
                <Tool />
              </div>
            )}

            <div className="space-y-12">
              {guide.sections.map((s) => (
                <section key={s.h}>
                  <h2 className={H2}>{s.h}</h2>
                  {s.ul && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-2 marker:text-ink-3">
                      {s.ul.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {s.p?.map((text) => (
                    <p key={text} className="mt-4 leading-relaxed text-ink-2">
                      {text}
                    </p>
                  ))}
                  {s.link && (
                    <p className="mt-4">
                      <Link href={s.link.href} className={LINK}>
                        {s.link.label}
                      </Link>
                    </p>
                  )}
                </section>
              ))}

              <section>
                <h2 className={H2}>Common questions</h2>
                <dl className="mt-4 border-b border-line">
                  {guide.faqs.map((f) => (
                    <div key={f.q} className="border-t border-line py-5">
                      <dt className="text-lg font-medium text-ink">{f.q}</dt>
                      <dd className="mt-2 leading-relaxed text-ink-2">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <h2 className="text-lg font-medium text-ink">Sources</h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-2">
                  {guide.sources.map((key) => (
                    <li key={key}>
                      <a
                        href={SOURCES[key].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={LINK}
                      >
                        {SOURCES[key].label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 rounded-xl border border-line bg-white px-4 py-3 text-sm leading-relaxed text-ink-2">
                  This page is general information, not medical advice. It
                  cannot take your health, your dose or your blood results into
                  account. Always follow your own prescriber and the leaflet
                  that comes with your medicine, and contact them promptly
                  about any severe symptom or change in mood.
                </p>
              </section>
            </div>
          </div>
        </article>

        <section className="border-t border-line bg-white">
          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16">
            <h2 className={H2}>Keep reading</h2>
            <ul className="mt-4 border-b border-line">
              {related.map((g) => (
                <li key={g.slug} className="border-t border-line">
                  <Link
                    href={`/guides/${g.slug}`}
                    className="group block py-5"
                  >
                    <span className="text-lg font-medium text-ink transition-colors duration-150 group-hover:text-brand-ink">
                      {g.h1}
                    </span>
                    <span className="mt-1 block text-ink-2">{g.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <Link href="/guides" className={LINK}>
                All isotretinoin guides
              </Link>
            </p>
          </div>
        </section>

        <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 py-16 text-center sm:px-8 lg:py-20">
          <h2 className={H2}>Track your course with IsoLog</h2>
          <p className="max-w-xl leading-relaxed text-ink-2">
            One-tap dose check-ins, reminders that follow your schedule, a
            running cumulative total, a skin log, and a community of people on
            the same treatment.
          </p>
          <StoreBadges className="w-full max-w-sm justify-center sm:max-w-none" />
          <p className="text-sm text-ink-3">Free to download on iOS and Android</p>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
