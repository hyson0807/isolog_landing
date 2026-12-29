import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import AppPanel from "@/components/guides/AppPanel";
import GuideCover from "@/components/guides/GuideCover";
import CumulativeDoseCalculator from "@/components/guides/CumulativeDoseCalculator";
import DataTable from "@/components/guides/DataTable";
import RichText from "@/components/guides/RichText";
import KeepReading from "@/components/guides/KeepReading";
import {
  GUIDES,
  SOURCES,
  formatGuideDate,
  getGuide,
  relatedGuides,
  type Block,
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
const H2 =
  "text-balance text-2xl font-medium leading-snug tracking-tight text-ink sm:text-[30px]";
const BODY = "text-[17px] leading-[1.75] text-ink-2";
const COLUMN_SIZES = "(min-width: 820px) 760px, 100vw";

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string")
    return (
      <p className={`mt-4 ${BODY}`}>
        <RichText text={block} />
      </p>
    );
  if ("ul" in block)
    return (
      <ul className={`mt-4 list-disc space-y-2 pl-5 marker:text-ink-3 ${BODY}`}>
        {block.ul.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  if ("h3" in block)
    return (
      <h3 className="mt-8 text-xl font-semibold tracking-tight text-ink">{block.h3}</h3>
    );
  if ("table" in block) return <DataTable {...block.table} />;
  return (
    <figure className="mt-6">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink/5">
        <Image
          src={`/guides/${block.photo}.jpg`}
          alt={block.alt}
          fill
          sizes={COLUMN_SIZES}
          className="object-cover"
        />
      </div>
      {block.caption && (
        <figcaption className="mt-2.5 text-sm leading-relaxed text-ink-3">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  const url = `${SITE_URL}/guides/${guide.slug}`;
  const Tool = guide.tool ? TOOLS[guide.tool] : null;
  const next = getGuide(guide.next);
  if (!next) throw new Error(`${guide.slug}: unknown next guide "${guide.next}"`);
  // One extra, because the guide linked as "Read this next" is left out here.
  const related = relatedGuides(guide, 4)
    .filter((g) => g !== next)
    .slice(0, 3);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        image: `${url}/opengraph-image`,
        mainEntityOfPage: url,
        inLanguage: "en",
        datePublished: guide.published,
        dateModified: guide.updated,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        isAccessibleForFree: true,
        citation: guide.sources.map((key) => SOURCES[key].url),
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "IsoLog",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        publishingPrinciples: `${SITE_URL}/about#guides`,
      },
      ...(guide.tool
        ? [
            {
              "@type": "WebApplication",
              name: guide.h1,
              url,
              description: guide.description,
              applicationCategory: "HealthApplication",
              operatingSystem: "Any",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ]
        : []),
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

  const byline = (
    <p className="mt-5 text-sm text-ink-3">
      By the{" "}
      <Link href="/about" className={LINK}>
        maker of IsoLog
      </Link>
      . Last updated{" "}
      <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time>.
      General information, not medical advice
    </p>
  );

  return (
    <>
      <Header />
      <main className="flex-1">
        <article>
          <header className="wide pt-8 lg:pt-16">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-3">
              <Link href="/" className="transition-colors duration-150 hover:text-ink">
                Home
              </Link>
              <span className="px-1.5" aria-hidden>
                /
              </span>
              <Link href="/guides" className="transition-colors duration-150 hover:text-ink">
                Guides
              </Link>
              <span className="px-1.5" aria-hidden>
                /
              </span>
              <span className="text-ink-2">{guide.category}</span>
            </nav>
            <h1 className="page-title mt-4 max-w-[22em] text-ink">{guide.h1}</h1>
            {/* A guide with a tool opens on the tool; its cover follows below. */}
            {Tool ? (
              <div className="mt-5 lg:mt-10">
                <Tool />
              </div>
            ) : (
              <>
                <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{guide.summary}</p>
                <GuideCover
                  photo={guide.cover.photo}
                  alt={guide.cover.alt}
                  text={guide.cover.text}
                  sizes="100vw"
                  preload
                  className="mt-8 rounded-2xl lg:mt-12 lg:aspect-[21/9] lg:rounded-[28px]"
                />
              </>
            )}
          </header>

          <div className="wide grid grid-cols-[minmax(0,760px)] justify-center gap-x-10 pt-12 lg:pt-24 xl:grid-cols-[1fr_minmax(0,760px)_1fr]">
            {/* The text is centered; the contents sit in the left margin. */}
            <nav
              aria-label="On this page"
              className="hidden max-h-[calc(100vh-8rem)] max-w-60 self-start overflow-y-auto text-sm leading-snug text-ink-2 xl:sticky xl:top-24 xl:block"
            >
              <p className="font-medium text-ink">On this page</p>
              <ol className="mt-4 space-y-3">
                {guide.sections.map((s, i) => (
                  <li key={s.h}>
                    <a
                      href={`#section-${i + 1}`}
                      className="transition-colors duration-150 hover:text-ink"
                    >
                      {s.h}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#questions" className="transition-colors duration-150 hover:text-ink">
                    Common questions
                  </a>
                </li>
              </ol>
            </nav>

            <div className="min-w-0">
              {Tool && (
                <GuideCover
                  photo={guide.cover.photo}
                  alt={guide.cover.alt}
                  text={guide.cover.text}
                  sizes={COLUMN_SIZES}
                  className="mb-8 rounded-2xl"
                />
              )}

              <section aria-labelledby="takeaways" className="rounded-2xl bg-white p-6 sm:p-8">
                <h2 id="takeaways" className="text-xl font-medium text-ink">
                  The short version
                </h2>
                <ul className={`mt-4 list-disc space-y-1.5 pl-5 marker:text-brand ${BODY}`}>
                  {guide.takeaways.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </section>
              {byline}

              <div className="mt-8">
                {guide.intro.map((text) => (
                  <BlockView key={text} block={text} />
                ))}
              </div>

              <div className="mt-16 space-y-20">
                {guide.sections.map((s, i) => (
                  <section key={s.h} id={`section-${i + 1}`} className="scroll-mt-24">
                    <h2 className={H2}>
                      {i + 1}. {s.h}
                    </h2>
                    {s.body.map((block, j) => (
                      <BlockView key={j} block={block} />
                    ))}
                  </section>
                ))}

                <p className={`border-t border-line pt-8 ${BODY}`}>
                  <strong className="font-semibold text-ink">Read this next:</strong>{" "}
                  <Link href={`/guides/${next.slug}`} className={LINK}>
                    {next.h1}
                  </Link>
                </p>

                <AppPanel {...guide.app} />

                <section id="questions" className="scroll-mt-24">
                  <h2 className={H2}>Common questions</h2>
                  <dl className="mt-4 border-b border-line">
                    {guide.faqs.map((f) => (
                      <div key={f.q} className="border-t border-line py-5">
                        <dt className="text-lg font-semibold text-ink">{f.q}</dt>
                        <dd className={`mt-2 ${BODY}`}>{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-ink">Sources</h2>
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
                  <p className="mt-6 rounded-2xl bg-white px-6 py-5 text-sm leading-relaxed text-ink-2">
                    This page is general information, not medical advice. It
                    cannot take your health, your dose or your blood results into
                    account. Always follow your own prescriber and the leaflet
                    that comes with your medicine, and contact them promptly
                    about any severe symptom or change in mood.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-3">
                    The photos are AI-generated illustrations. They do not show
                    real patients or real products.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </article>

        <KeepReading guides={related} />

      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
