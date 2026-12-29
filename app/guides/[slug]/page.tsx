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
  "text-balance text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-[28px]";
const BODY = "text-[17px] leading-[1.75] text-ink-2";
const ARTICLE_SIZES = "(min-width: 768px) 704px, 100vw";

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
      <div className="relative aspect-video overflow-hidden rounded-xl bg-ink/5">
        <Image
          src={`/guides/${block.photo}.jpg`}
          alt={block.alt}
          fill
          sizes={ARTICLE_SIZES}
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
          {/* A guide with a tool opens on the tool; its cover follows below. */}
          <header className="mx-auto max-w-3xl px-5 pt-6 sm:px-8 lg:pt-12">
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
            <h1
              className={`mt-4 text-balance font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[42px] ${
                Tool ? "text-[32px]" : "text-[34px]"
              }`}
            >
              {guide.h1}
            </h1>
            {Tool ? (
              <div className="mt-5 lg:mt-7">
                <Tool />
              </div>
            ) : (
              <>
                <p className="mt-4 text-lg leading-relaxed text-ink-2">{guide.summary}</p>
                {byline}
              </>
            )}
          </header>

          <div className="mx-auto max-w-3xl px-5 pb-12 pt-8 sm:px-8 lg:pb-16">
            <GuideCover
              photo={guide.cover.photo}
              alt={guide.cover.alt}
              text={guide.cover.text}
              sizes={ARTICLE_SIZES}
              preload={!Tool}
              className="rounded-xl"
            />
            {Tool && byline}

            <section
              aria-labelledby="takeaways"
              className="mt-8 rounded-xl border border-line bg-white px-5 py-5 sm:px-6"
            >
              <h2 id="takeaways" className="text-[17px] font-semibold text-ink">
                The short version
              </h2>
              <ul className={`mt-3 list-disc space-y-1.5 pl-5 marker:text-brand ${BODY}`}>
                {guide.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>

            <div className="mt-8">
              {guide.intro.map((text) => (
                <BlockView key={text} block={text} />
              ))}
            </div>

            <div className="mt-12 space-y-14">
              {guide.sections.map((s, i) => (
                <section key={s.h}>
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

              <section>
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
                <p className="mt-3 text-sm leading-relaxed text-ink-3">
                  The photos are AI-generated illustrations. They do not show
                  real patients or real products.
                </p>
              </section>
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
