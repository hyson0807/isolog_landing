import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import StoreBadges from "@/components/StoreBadges";
import KeepReading from "@/components/guides/KeepReading";
import { formatGuideDate, getGuide } from "@/content/guides";
import { SITE_URL } from "@/lib/constants";
import { OG_BASE } from "@/lib/seo";

/** What a hand-written article says about itself. Feeds the page, meta tags and schema. */
export type ArticleInfo = {
  /** With the leading slash. */
  path: string;
  title: string;
  description: string;
  h1: string;
  /** Last breadcrumb. */
  crumb: string;
  published: string;
  updated: string;
};

export const ARTICLE_P = "mt-4 leading-relaxed text-ink-2";
export const ARTICLE_A =
  "text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors duration-150 hover:decoration-brand-ink";
export const ARTICLE_UL =
  "mt-4 space-y-2 pl-5 list-disc leading-relaxed marker:text-ink-3 text-ink-2";

export function articleMetadata(a: ArticleInfo): Metadata {
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: a.path },
    openGraph: {
      ...OG_BASE,
      type: "article",
      url: `${SITE_URL}${a.path}`,
      title: a.title,
      description: a.description,
    },
  };
}

function structuredData(a: ArticleInfo) {
  const url = `${SITE_URL}${a.path}`;
  const organization = { "@id": `${SITE_URL}/#organization` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "IsoLog",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
      },
      {
        "@type": "Article",
        headline: a.title,
        description: a.description,
        image: `${SITE_URL}/og.png`,
        mainEntityOfPage: url,
        inLanguage: "en",
        datePublished: a.published,
        dateModified: a.updated,
        author: organization,
        publisher: organization,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: a.crumb, item: url },
        ],
      },
    ],
  };
}

export function ArticleSection({
  id,
  h,
  children,
}: {
  id?: string;
  h: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="mt-12 first:mt-0">
      <h2
        id={id}
        className="scroll-mt-20 text-2xl font-medium tracking-tight text-ink sm:text-3xl"
      >
        {h}
      </h2>
      {children}
    </Reveal>
  );
}

// Frame for hand-written pages about apps and communities, which do not fit the
// guide format (guides cite health sources only). The body is ArticleSections.
export default function ArticlePage({
  info,
  lede,
  next,
  cta,
  children,
}: {
  info: ArticleInfo;
  lede: ReactNode;
  /** Guide slugs for the "Keep reading" block. */
  next: string[];
  cta: { h: string; p: string };
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-line">
          <div className="mx-auto max-w-3xl px-5 pb-14 pt-12 sm:px-8 lg:pb-20 lg:pt-16">
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-ink-3">
              <Link href="/" className="transition hover:text-brand-dark">
                Home
              </Link>
              <span className="px-1.5" aria-hidden>
                /
              </span>
              <Link href="/guides" className="transition hover:text-brand-dark">
                Guides
              </Link>
              <span className="px-1.5" aria-hidden>
                /
              </span>
              <span className="text-ink-2">{info.crumb}</span>
            </nav>
            <h1 className="mt-5 text-balance text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
              {info.h1}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">{lede}</p>
            <p className="mt-6 text-sm text-ink-3">
              By the{" "}
              <Link href="/about" className={ARTICLE_A}>
                maker of IsoLog
              </Link>
              . Last updated{" "}
              <time dateTime={info.updated}>{formatGuideDate(info.updated)}</time>
            </p>
          </div>
        </section>

        <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-20">
          {children}
        </article>

        <KeepReading guides={next.map(getGuide).filter((g) => g !== undefined)} />

        <section className="mx-auto max-w-3xl border-t border-line px-5 py-16 text-center sm:px-8 lg:py-20">
          <Reveal className="flex flex-col items-center gap-6">
            <h2 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              {cta.h}
            </h2>
            <p className="max-w-xl leading-relaxed text-ink-2">{cta.p}</p>
            <StoreBadges className="justify-center" />
            <p className="text-sm text-ink-3">Free to download on iOS and Android</p>
          </Reveal>
        </section>

        <section className="border-t border-line">
          <p className="mx-auto max-w-3xl px-5 py-8 text-center text-sm leading-relaxed text-ink-3 sm:px-8">
            This page is general information only, not medical advice. Always
            consult your dermatologist about your treatment and dose.
          </p>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(info)) }}
      />
    </>
  );
}
